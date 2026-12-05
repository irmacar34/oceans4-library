// reservations.js
// Reservation queue (FR-18 to FR-21). Requests are served first come, first served.
// "order" is a running number, so two requests can never have the same place.

LMS.Reservations = {
  waitingList: function (bookId) {
    return LMS.Store.data.reservations
      .filter(function (r) { return r.bookId === bookId && r.status === 'WAITING'; })
      .sort(function (a, b) { return a.order - b.order; });
  },

  position: function (r) {
    return this.waitingList(r.bookId).findIndex(function (x) { return x.id === r.id; }) + 1;
  },

  view: function (r) {
    var b = LMS.Store.book(r.bookId);
    return { id: r.id, bookId: r.bookId, title: b ? b.title : '', requested: r.requested, status: r.status,
      position: r.status === 'WAITING' ? this.position(r) : null, copyNo: r.copyNo, holdUntil: r.holdUntil };
  },

  forMember: function (memberId) {
    var self = this;
    return LMS.Store.data.reservations
      .filter(function (r) { return r.memberId === memberId && (r.status === 'WAITING' || r.status === 'READY'); })
      .map(function (r) { return self.view(r); });
  },

  // FR-18
  reserve: function (user, bookId) {
    var m = LMS.Auth.requireMember(user);
    var Store = LMS.Store;
    var book = Store.book(bookId);
    if (!book) throw LMS.AppError(404, 'Book not found.');
    var copies = Store.copiesOf(bookId);

    // check availability again at the moment of the request (Lab 5 US-04-AC-04)
    if (copies.some(function (c) { return c.status === 'ON_SHELF'; })) {
      throw LMS.AppError(409, 'A copy is available on the shelf now, so no reservation is needed.');
    }
    if (!copies.some(function (c) { return ['ON_LOAN', 'RESERVED', 'BEING_SHELVED'].indexOf(c.status) !== -1; })) {
      throw LMS.AppError(409, 'There is no copy of this book that can be reserved.');
    }
    if (Store.data.reservations.some(function (r) { return r.bookId === bookId && r.memberId === m.id && (r.status === 'WAITING' || r.status === 'READY'); })) {
      throw LMS.AppError(409, 'You already have a reservation for this book.');
    }
    if (Store.activeLoans().some(function (l) { return l.memberId === m.id && Store.copy(l.copyNo).bookId === bookId; })) {
      throw LMS.AppError(409, 'You already have this book on loan.');
    }
    Store.data.counters.order += 1;
    var r = { id: Store.nextId('RSV'), bookId: bookId, memberId: m.id, requested: Store.timestamp(),
      order: Store.data.counters.order, status: 'WAITING', copyNo: null, holdUntil: null };
    Store.data.reservations.push(r);
    Store.log(m.id, 'Reservation created', r.id + ' for ' + bookId);
    Store.save();
    return this.view(r);
  },

  // FR-14 for reservations: same message for "not yours" and "does not exist"
  open: function (user, reservationId) {
    var r = LMS.Store.data.reservations.find(function (x) { return x.id === String(reservationId).toUpperCase(); });
    if (user && user.role === 'staff') {
      if (!r) throw LMS.AppError(404, 'Reservation not found.');
      var v = this.view(r); v.memberId = r.memberId; return v;
    }
    var m = LMS.Auth.requireMember(user);
    if (!r || r.memberId !== m.id) {
      LMS.Store.log(m.id, 'Access denied', 'tried to open reservation ' + reservationId);
      throw LMS.AppError(404, 'Reservation not found or access denied.');
    }
    return this.view(r);
  },

  // FR-19
  cancel: function (user, reservationId) {
    var m = LMS.Auth.requireMember(user);
    var r = LMS.Store.data.reservations.find(function (x) { return x.id === reservationId; });
    if (!r || r.memberId !== m.id) throw LMS.AppError(404, 'Reservation not found or access denied.');
    if (r.status !== 'WAITING' && r.status !== 'READY') throw LMS.AppError(409, 'This reservation is not active.');
    var wasReady = r.status === 'READY';
    r.status = 'CANCELLED';
    LMS.Store.log(m.id, 'Reservation cancelled', r.id);
    if (wasReady) {
      var c = LMS.Store.copy(r.copyNo);
      if (!this.holdForNext(c, 'system')) c.status = 'BEING_SHELVED';
    }
    LMS.Store.save();
  },

  // FR-20: give a returned copy to the first member in the queue
  holdForNext: function (copy, byUser) {
    var next = this.waitingList(copy.bookId)[0];
    if (!next) return null;
    next.status = 'READY';
    next.copyNo = copy.copyNo;
    next.holdUntil = LMS.Dates.addDays(LMS.Store.today(), LMS.RULES.pickupDays);
    copy.status = 'RESERVED';
    LMS.Store.log(byUser, 'Copy held', copy.copyNo + ' for ' + next.memberId + ' until ' + next.holdUntil);
    return next;
  },

  // FR-21: holds not collected in time go to the next member. Runs when the app starts.
  checkExpiredHolds: function () {
    var Store = LMS.Store, today = Store.today(), self = this, count = 0;
    Store.data.reservations.filter(function (r) { return r.status === 'READY' && r.holdUntil < today; })
      .forEach(function (r) {
        r.status = 'EXPIRED';
        count++;
        Store.log('system', 'Hold expired', r.id + ' (' + r.memberId + ')');
        var c = Store.copy(r.copyNo);
        if (!self.holdForNext(c, 'system')) c.status = 'BEING_SHELVED';
      });
    if (count) Store.save();
    return count;
  },

  allActive: function (user) {
    LMS.Auth.requireStaff(user);
    var self = this;
    return LMS.Store.data.reservations
      .filter(function (r) { return r.status === 'WAITING' || r.status === 'READY'; })
      .sort(function (a, b) { return a.bookId.localeCompare(b.bookId) || a.order - b.order; })
      .map(function (r) { var v = self.view(r); v.member = LMS.Store.member(r.memberId); return v; });
  }
};
