// members.js
// Member records, verification and account pages (FR-05 to FR-07, FR-13, FR-14, FR-22).

LMS.Members = {
  publicInfo: function (m) {
    return { id: m.id, name: m.name, type: m.type, facultyNo: m.facultyNo, nationalId: m.nationalId,
      email: m.email, phone: m.phone, universityActive: m.universityActive, activated: m.activated, registered: m.registered };
  },

  list: function (user, text) {
    LMS.Auth.requireStaff(user);
    var t = String(text || '').toLowerCase().trim();
    var self = this;
    return LMS.Store.data.members.filter(function (m) {
      return !t || (m.name + ' ' + m.facultyNo + ' ' + m.nationalId + ' ' + m.id + ' ' + m.email).toLowerCase().indexOf(t) !== -1;
    }).map(function (m) {
      var info = self.publicInfo(m);
      info.loanCount = LMS.Store.activeLoans().filter(function (l) { return l.memberId === m.id; }).length;
      return info;
    });
  },

  // FR-05: find by faculty / institutional number or national ID
  findByNumber: function (user, number) {
    LMS.Auth.requireStaff(user);
    number = String(number || '').trim();
    var m = LMS.Store.data.members.find(function (x) {
      return x.facultyNo === number || x.nationalId === number || x.id === number.toUpperCase();
    });
    return m ? this.publicInfo(m) : null;
  },

  // Full record for one member: current loans, loan history and reservations.
  // Staff can open any member, a member can only open their own record (FR-13, FR-14).
  record: function (user, memberId) {
    var Store = LMS.Store;
    var m;
    if (user && user.role === 'staff') {
      m = Store.member(String(memberId).toUpperCase());
      if (!m) throw LMS.AppError(404, 'Member not found.');
    } else {
      var me = LMS.Auth.requireMember(user);
      if (memberId && String(memberId).toUpperCase() !== me.id) {
        Store.log(me.id, 'Access denied', 'tried to open member ' + memberId);
        throw LMS.AppError(404, 'Record not found or access denied.');
      }
      m = me;
    }
    var today = Store.today();
    var toRow = function (l) {
      var c = Store.copy(l.copyNo), b = c ? Store.book(c.bookId) : null;
      return { loanId: l.id, copyNo: l.copyNo, bookId: b ? b.id : '', title: b ? b.title : '(deleted)', issueDate: l.issueDate,
        dueDate: l.dueDate, returnDate: l.returnDate, overdue: !l.returnDate && l.dueDate < today,
        daysLate: !l.returnDate && l.dueDate < today ? LMS.Dates.diffDays(l.dueDate, today) : 0 };
    };
    var mine = Store.data.loans.filter(function (l) { return l.memberId === m.id; });
    return {
      member: this.publicInfo(m),
      currentLoans: mine.filter(function (l) { return !l.returnDate; }).map(toRow),
      history: mine.filter(function (l) { return l.returnDate; }).map(toRow).sort(function (a, b) { return b.returnDate.localeCompare(a.returnDate); }),
      reservations: LMS.Reservations.forMember(m.id),
      maxLoans: LMS.RULES.maxLoans[m.type],
      loanDays: LMS.RULES.loanDays[m.type]
    };
  },

  validate: function (data, ignoreId) {
    var list = LMS.Store.data.members;
    if (!data.name || !data.facultyNo || !data.nationalId || !data.email) throw LMS.AppError(400, 'Name, faculty number, national ID and email are required.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) throw LMS.AppError(400, 'Email address is not valid.');
    if (data.type !== 'student' && data.type !== 'academic') throw LMS.AppError(400, 'Member type must be student or academic.');
    if (list.some(function (m) { return m.id !== ignoreId && m.facultyNo === data.facultyNo.trim(); })) throw LMS.AppError(409, 'This faculty number is already registered.');
    if (list.some(function (m) { return m.id !== ignoreId && m.nationalId === data.nationalId.trim(); })) throw LMS.AppError(409, 'This national ID is already registered.');
  },

  // Register a single new university member (same fields as the import file).
  // The account still needs ID verification before it can be used.
  addMember: function (user, data) {
    LMS.Auth.requireStaff(user);
    this.validate(data);
    var prefix = data.type === 'academic' ? 'A' : 'M';
    var id = LMS.Store.nextId(prefix);
    if (prefix === 'M') id = 'M-' + id.split('-')[1].padStart(3, '0');
    else id = 'A-' + id.split('-')[1].padStart(3, '0');
    var m = { id: id, name: data.name.trim(), type: data.type, facultyNo: data.facultyNo.trim(), nationalId: data.nationalId.trim(),
      email: data.email.trim(), phone: (data.phone || '').trim(), universityActive: data.universityActive !== false,
      activated: false, password: '', registered: LMS.Store.today() };
    LMS.Store.data.members.push(m);
    LMS.Store.log(user.id, 'Member registered', m.id + ' ' + m.name);
    LMS.Store.save();
    return this.publicInfo(m);
  },

  // FR-22: approved update of member data
  updateMember: function (user, memberId, data) {
    LMS.Auth.requireStaff(user);
    var m = LMS.Store.member(memberId);
    if (!m) throw LMS.AppError(404, 'Member not found.');
    var merged = { name: data.name || m.name, type: m.type, facultyNo: data.facultyNo || m.facultyNo,
      nationalId: data.nationalId || m.nationalId, email: data.email || m.email };
    this.validate(merged, m.id);
    m.name = merged.name.trim(); m.facultyNo = merged.facultyNo.trim(); m.nationalId = merged.nationalId.trim();
    m.email = merged.email.trim(); m.phone = (data.phone != null ? data.phone : m.phone).trim();
    if (data.universityActive != null) m.universityActive = !!data.universityActive;
    LMS.Store.log(user.id, 'Member updated', m.id);
    LMS.Store.save();
    return this.publicInfo(m);
  },

  // FR-06 / FR-07: staff checked the ID card photo, system checks university status
  activate: function (user, memberId, idChecked, password) {
    LMS.Auth.requireStaff(user);
    var m = LMS.Store.member(memberId);
    if (!m) throw LMS.AppError(404, 'No member record found. The account cannot be activated.');
    if (!m.universityActive) throw LMS.AppError(409, 'University status is inactive. Activation refused.');
    if (m.activated) throw LMS.AppError(409, 'This account is already active.');
    if (LMS.Store.idCheckRequired() && !idChecked) throw LMS.AppError(400, 'Please confirm that the ID card photo was checked.');
    if (!password || String(password).length < 4) throw LMS.AppError(400, 'Set a first password with at least 4 characters.');
    m.activated = true;
    m.password = String(password);
    LMS.Store.log(user.id, 'Account activated', m.id);
    LMS.Store.save();
    return this.publicInfo(m);
  }
};
