// catalogue.js
// Books, physical copies and search (FR-08 to FR-12, FR-23).

LMS.Catalogue = {
  normalize: function (s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
  },
  isbnDigits: function (s) { return String(s || '').replace(/[^0-9Xx]/g, ''); },

  // Summary of one book with copy counts, locations, estimated return and queue size.
  // Members only see the location of copies that are on the shelf.
  bookDetails: function (bookId, user) {
    var Store = LMS.Store;
    var book = Store.book(bookId);
    if (!book) throw LMS.AppError(404, 'Book not found.');
    var isStaff = user && user.role === 'staff';
    var copies = Store.copiesOf(bookId);
    var available = copies.filter(function (c) { return c.status === 'ON_SHELF'; });

    var dueDates = copies.map(function (c) { return Store.activeLoanOfCopy(c.copyNo); })
      .filter(Boolean).map(function (l) { return l.dueDate; }).sort();

    return {
      book: book,
      total: copies.length,
      available: available.length,
      estimatedReturn: available.length === 0 && dueDates.length ? dueDates[0] : null,
      queueLength: LMS.Reservations.waitingList(bookId).length,
      canReserve: available.length === 0 && copies.some(function (c) {
        return c.status === 'ON_LOAN' || c.status === 'RESERVED' || c.status === 'BEING_SHELVED';
      }),
      copies: copies.map(function (c) {
        var row = { copyNo: c.copyNo, status: c.status };
        if (isStaff || c.status === 'ON_SHELF') {
          row.floor = c.floor; row.section = c.section; row.shelf = c.shelf; row.location = c.location;
        }
        if (isStaff) {
          var l = Store.activeLoanOfCopy(c.copyNo);
          if (l) { row.borrower = l.memberId; row.dueDate = l.dueDate; }
        }
        return row;
      })
    };
  },

  search: function (field, query, user) {
    var self = this;
    var q = String(query || '').trim();
    if (!q) return [];
    var matchers = {
      title: function (b) { return self.normalize(b.title).indexOf(self.normalize(q)) !== -1; },
      author: function (b) { return self.normalize(b.author).indexOf(self.normalize(q)) !== -1; },
      isbn: function (b) { var d = self.isbnDigits(q); return d.length > 0 && self.isbnDigits(b.isbn).indexOf(d) !== -1; },
      category: function (b) { return self.normalize(b.category).indexOf(self.normalize(q)) !== -1; }
    };
    if (!matchers[field]) throw LMS.AppError(400, 'Unknown search field.');
    return LMS.Store.data.books.filter(matchers[field]).map(function (b) { return self.bookDetails(b.id, user); });
  },

  categories: function () {
    var list = LMS.Store.data.books.map(function (b) { return b.category; });
    return list.filter(function (c, i) { return list.indexOf(c) === i; }).sort();
  },

  // staff book list with simple counts
  listBooks: function (user, text) {
    LMS.Auth.requireStaff(user);
    var self = this, t = this.normalize(text);
    return LMS.Store.data.books.filter(function (b) {
      return !t || self.normalize(b.title + ' ' + b.author + ' ' + b.isbn + ' ' + b.category + ' ' + b.id).indexOf(t) !== -1;
    }).map(function (b) {
      var copies = LMS.Store.copiesOf(b.id);
      return { book: b, total: copies.length, available: copies.filter(function (c) { return c.status === 'ON_SHELF'; }).length };
    });
  },

  validateBook: function (data, ignoreId) {
    if (!data.title || !data.author || !data.category) throw LMS.AppError(400, 'Title, author and category are required.');
    var digits = this.isbnDigits(data.isbn);
    if (data.isbn && digits.length !== 10 && digits.length !== 13) throw LMS.AppError(400, 'ISBN must have 10 or 13 digits.');
    var self = this;
    if (data.isbn && LMS.Store.data.books.some(function (b) { return b.id !== ignoreId && self.isbnDigits(b.isbn) === digits; })) {
      throw LMS.AppError(409, 'Another book already has this ISBN.');
    }
    if (data.year && (isNaN(data.year) || data.year < 1400 || data.year > 2100)) throw LMS.AppError(400, 'Year is not valid.');
  },

  // FR-08
  addBook: function (user, data) {
    LMS.Auth.requireStaff(user);
    this.validateBook(data);
    var book = {
      id: LMS.Store.nextId('BK'), title: data.title.trim(), author: data.author.trim(), isbn: (data.isbn || '').trim(),
      category: data.category.trim(), year: data.year ? Number(data.year) : null, publisher: (data.publisher || '').trim()
    };
    LMS.Store.data.books.push(book);
    LMS.Store.log(user.id, 'Book added', book.id + ' ' + book.title);
    LMS.Store.save();
    return book;
  },

  updateBook: function (user, bookId, data) {
    LMS.Auth.requireStaff(user);
    var book = LMS.Store.book(bookId);
    if (!book) throw LMS.AppError(404, 'Book not found.');
    this.validateBook(data, bookId);
    book.title = data.title.trim(); book.author = data.author.trim(); book.isbn = (data.isbn || '').trim();
    book.category = data.category.trim(); book.year = data.year ? Number(data.year) : null; book.publisher = (data.publisher || '').trim();
    LMS.Store.log(user.id, 'Book edited', book.id);
    LMS.Store.save();
    return book;
  },

  deleteBook: function (user, bookId) {
    LMS.Auth.requireStaff(user);
    var Store = LMS.Store;
    if (!Store.book(bookId)) throw LMS.AppError(404, 'Book not found.');
    var busy = Store.copiesOf(bookId).some(function (c) { return c.status === 'ON_LOAN' || c.status === 'RESERVED'; });
    if (busy) throw LMS.AppError(409, 'This book has copies on loan or on hold, so it cannot be deleted.');
    if (LMS.Reservations.waitingList(bookId).length) throw LMS.AppError(409, 'This book has members waiting in the reservation queue.');
    var hasHistory = Store.data.loans.some(function (l) { var c = Store.copy(l.copyNo); return c && c.bookId === bookId; });
    if (hasHistory) throw LMS.AppError(409, 'This book has loan history. Mark its copies as WITHDRAWN instead of deleting.');
    Store.data.copies = Store.data.copies.filter(function (c) { return c.bookId !== bookId; });
    Store.data.books = Store.data.books.filter(function (b) { return b.id !== bookId; });
    Store.log(user.id, 'Book deleted', bookId);
    Store.save();
  },

  // FR-09
  addCopy: function (user, bookId, data) {
    LMS.Auth.requireStaff(user);
    var Store = LMS.Store;
    if (!Store.book(bookId)) throw LMS.AppError(404, 'Book not found.');
    var status = data.status || 'ON_SHELF';
    if (status !== 'ON_SHELF' && status !== 'BEING_SHELVED') throw LMS.AppError(400, 'A new copy must start as ON_SHELF or BEING_SHELVED.');
    if (!data.floor || !data.section || !data.shelf || !data.location) throw LMS.AppError(400, 'Floor, section, shelf and location number are required.');
    var copyNo = (data.copyNo || '').trim().toUpperCase() || Store.nextId('C');
    if (Store.copy(copyNo)) throw LMS.AppError(409, 'Copy number ' + copyNo + ' already exists.');
    var copy = { copyNo: copyNo, bookId: bookId, status: status, floor: String(data.floor), section: String(data.section).toUpperCase(), shelf: String(data.shelf), location: String(data.location) };
    Store.data.copies.push(copy);
    Store.log(user.id, 'Copy added', copyNo + ' for ' + bookId);
    Store.save();
    return copy;
  },

  // FR-23: change location or status. Loan and hold statuses only change through circulation.
  updateCopy: function (user, copyNo, data) {
    LMS.Auth.requireStaff(user);
    var c = LMS.Store.copy(String(copyNo).trim().toUpperCase());
    if (!c) throw LMS.AppError(404, 'Copy not found.');
    if (data.status && data.status !== c.status) {
      if (LMS.COPY_STATUSES.indexOf(data.status) === -1) throw LMS.AppError(400, 'Unknown status.');
      if (['ON_LOAN', 'RESERVED'].indexOf(data.status) !== -1 || ['ON_LOAN', 'RESERVED'].indexOf(c.status) !== -1) {
        throw LMS.AppError(409, 'ON_LOAN and RESERVED can only change through issue and return.');
      }
      c.status = data.status;
    }
    ['floor', 'section', 'shelf', 'location'].forEach(function (k) { if (data[k]) c[k] = String(data[k]); });
    LMS.Store.log(user.id, 'Copy updated', c.copyNo + ' ' + c.status + ' F' + c.floor + '/' + c.section + '/' + c.shelf + '/' + c.location);
    LMS.Store.save();
    return c;
  }
};
