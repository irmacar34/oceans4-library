// import.js
// Bulk import of prepared CSV files exported from the old Excel records (FR-01 to FR-04).
// Valid rows are added, bad rows are reported back to staff and not created.

LMS.Import = {
  columns: {
    books: ['id', 'title', 'author', 'isbn', 'category', 'year', 'publisher'],
    copies: ['copyNo', 'bookId', 'floor', 'section', 'shelf', 'location', 'status'],
    members: ['id', 'name', 'type', 'facultyNo', 'nationalId', 'email', 'phone', 'universityStatus']
  },
  optional: ['year', 'publisher', 'phone'],

  parse: function (text) {
    return String(text || '').split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean)
      .map(function (l) { return l.split(/[,;]/).map(function (x) { return x.trim(); }); });
  },

  run: function (user, type, text) {
    LMS.Auth.requireStaff(user);
    var Store = LMS.Store, self = this;
    var cols = this.columns[type];
    if (!cols) throw LMS.AppError(400, 'Unknown import type.');
    var rows = this.parse(text);
    if (rows.length < 2) throw LMS.AppError(400, 'The file needs a header row and at least one data row.');

    var header = rows[0];
    var missingCols = cols.filter(function (c) { return self.optional.indexOf(c) === -1 && header.indexOf(c) === -1; });
    if (missingCols.length) throw LMS.AppError(400, 'Header is missing columns: ' + missingCols.join(', '));

    var imported = 0, rejected = [], seen = {};
    rows.slice(1).forEach(function (r, i) {
      var o = {};
      header.forEach(function (h, j) { o[h] = r[j] || ''; });
      var line = i + 2;
      var key = o[cols[0]];
      var reject = function (reason) { rejected.push({ line: line, key: key || '(empty)', reason: reason }); };

      var empty = cols.filter(function (c) { return self.optional.indexOf(c) === -1 && !o[c]; });
      if (empty.length) return reject('Missing value: ' + empty.join(', '));
      if (seen[key]) return reject('Duplicate row in this file');
      seen[key] = true;

      if (type === 'books') {
        var d = LMS.Catalogue.isbnDigits(o.isbn);
        if (Store.book(key)) return reject('Book ID already exists');
        if (d.length !== 10 && d.length !== 13) return reject('ISBN is not valid');
        if (Store.data.books.some(function (b) { return LMS.Catalogue.isbnDigits(b.isbn) === d; })) return reject('ISBN already exists');
        Store.data.books.push({ id: key, title: o.title, author: o.author, isbn: o.isbn, category: o.category,
          year: o.year ? Number(o.year) : null, publisher: o.publisher || '' });
      }
      if (type === 'copies') {
        if (Store.copy(key)) return reject('Copy number already exists');
        if (!Store.book(o.bookId)) return reject('Book ' + o.bookId + ' does not exist');
        if (['ON_SHELF', 'BEING_SHELVED', 'LOST', 'DAMAGED', 'WITHDRAWN'].indexOf(o.status) === -1) return reject('Status "' + o.status + '" is not allowed');
        Store.data.copies.push({ copyNo: key, bookId: o.bookId, status: o.status, floor: o.floor, section: o.section, shelf: o.shelf, location: o.location });
      }
      if (type === 'members') {
        if (Store.member(key)) return reject('Member ID already exists');
        if (Store.data.members.some(function (m) { return m.facultyNo === o.facultyNo; })) return reject('Faculty number already exists');
        if (Store.data.members.some(function (m) { return m.nationalId === o.nationalId; })) return reject('National ID already exists');
        if (o.type !== 'student' && o.type !== 'academic') return reject('Type must be student or academic');
        if (o.universityStatus !== 'active' && o.universityStatus !== 'inactive') return reject('University status must be active or inactive');
        Store.data.members.push({ id: key, name: o.name, type: o.type, facultyNo: o.facultyNo, nationalId: o.nationalId,
          email: o.email, phone: o.phone, universityActive: o.universityStatus === 'active', activated: false,
          password: '', registered: Store.today() });
      }
      imported++;
    });

    Store.log(user.id, 'Import (' + type + ')', imported + ' imported, ' + rejected.length + ' rejected');
    Store.save();
    return { imported: imported, rejected: rejected };
  }
};
