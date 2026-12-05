// circulation.js
// Loans, returns, shelving and overdue lookup (FR-15, FR-16, FR-17).

LMS.Circulation = {
  findMember: function (number) {
    number = String(number || '').trim();
    return LMS.Store.data.members.find(function (m) { return m.facultyNo === number || m.id === number.toUpperCase(); });
  },

  // FR-15: identity check + eligible copy -> loan with due date
  issue: function (user, memberNumber, copyNo, idChecked) {
    LMS.Auth.requireStaff(user);
    var Store = LMS.Store;
    var m = this.findMember(memberNumber);
    if (!m) throw LMS.AppError(404, 'Member not found.');
    if (!m.activated || !m.universityActive) throw LMS.AppError(409, 'This member account is not active.');
    if (LMS.Store.idCheckRequired() && !idChecked) throw LMS.AppError(400, 'The ID card must be checked for every loan.');

    var c = Store.copy(String(copyNo || '').trim().toUpperCase());
    if (!c) throw LMS.AppError(404, 'Copy not found.');

    var hold = null;
    if (c.status === 'RESERVED') {
      hold = Store.data.reservations.find(function (r) { return r.status === 'READY' && r.copyNo === c.copyNo; });
      if (!hold || hold.memberId !== m.id) throw LMS.AppError(409, 'This copy is on hold for another member.');
    } else if (c.status !== 'ON_SHELF') {
      throw LMS.AppError(409, 'This copy cannot be issued. Status: ' + c.status);
    }

    var current = Store.activeLoans().filter(function (l) { return l.memberId === m.id; });
    if (current.length >= LMS.RULES.maxLoans[m.type]) throw LMS.AppError(409, 'Loan limit reached (' + LMS.RULES.maxLoans[m.type] + ' books).');

    var today = Store.today();
    var loan = { id: Store.nextId('L'), copyNo: c.copyNo, memberId: m.id, issueDate: today,
      dueDate: LMS.Dates.addDays(today, LMS.RULES.loanDays[m.type]), returnDate: null, issuedBy: user.id };
    Store.data.loans.push(loan);
    c.status = 'ON_LOAN';
    if (hold) hold.status = 'COLLECTED';
    Store.log(user.id, 'Loan issued', c.copyNo + ' to ' + m.id + ', due ' + loan.dueDate);
    Store.save();
    return { loan: loan, member: m.name, title: Store.book(c.bookId).title };
  },

  // FR-16 + FR-20: if someone is waiting, the copy is held for them, otherwise it goes to shelving
  returnCopy: function (user, copyNo) {
    LMS.Auth.requireStaff(user);
    var Store = LMS.Store;
    var c = Store.copy(String(copyNo || '').trim().toUpperCase());
    if (!c) throw LMS.AppError(404, 'Copy not found.');
    var loan = Store.activeLoanOfCopy(c.copyNo);
    if (!loan) throw LMS.AppError(409, 'This copy is not on loan.');
    loan.returnDate = Store.today();
    var late = loan.dueDate < loan.returnDate;
    Store.log(user.id, 'Book returned', c.copyNo + ' from ' + loan.memberId + (late ? ' (late)' : ''));

    var hold = LMS.Reservations.holdForNext(c, user.id);
    if (!hold) c.status = 'BEING_SHELVED';
    Store.save();
    return { status: c.status, heldFor: hold ? hold.memberId : null, late: late, memberId: loan.memberId };
  },

  finishShelving: function (user, copyNo) {
    LMS.Auth.requireStaff(user);
    var c = LMS.Store.copy(copyNo);
    if (!c) throw LMS.AppError(404, 'Copy not found.');
    if (c.status !== 'BEING_SHELVED') throw LMS.AppError(409, 'This copy is not waiting for shelving.');
    var hold = LMS.Reservations.holdForNext(c, user.id);
    if (!hold) c.status = 'ON_SHELF';
    LMS.Store.log(user.id, 'Shelving finished', c.copyNo + ' is now ' + c.status);
    LMS.Store.save();
    return c.status;
  },

  shelvingList: function (user) {
    LMS.Auth.requireStaff(user);
    return LMS.Store.data.copies.filter(function (c) { return c.status === 'BEING_SHELVED'; })
      .map(function (c) { return { copy: c, title: LMS.Store.book(c.bookId).title }; });
  },

  // all active loans, optional filter by member number; overdueOnly for FR-17
  activeLoans: function (user, memberNumber, overdueOnly) {
    LMS.Auth.requireStaff(user);
    var Store = LMS.Store, today = Store.today();
    var num = String(memberNumber || '').trim();
    return Store.activeLoans().map(function (l) {
      var m = Store.member(l.memberId), c = Store.copy(l.copyNo), b = Store.book(c.bookId);
      return { loan: l, member: m, title: b.title, overdue: l.dueDate < today,
        daysLate: l.dueDate < today ? LMS.Dates.diffDays(l.dueDate, today) : 0 };
    }).filter(function (x) {
      return (!num || x.member.facultyNo === num || x.member.id === num.toUpperCase()) && (!overdueOnly || x.overdue);
    }).sort(function (a, b) { return a.loan.dueDate.localeCompare(b.loan.dueDate); });
  }
};
