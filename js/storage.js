// storage.js
// Data access layer. All records are kept in one object and saved to localStorage.
// Other modules never touch localStorage directly, they use Store.

var LMS = window.LMS || {};
window.LMS = LMS;

LMS.RULES = {
  loanDays: { student: 14, academic: 28 },   // proposed rule (Lab 3 OD-01)
  maxLoans: { student: 5, academic: 10 },     // proposed rule (Lab 3 OD-01)
  pickupDays: 3                               // proposed rule (Lab 3 OD-02)
};

LMS.COPY_STATUSES = ['ON_SHELF', 'ON_LOAN', 'RESERVED', 'BEING_SHELVED', 'LOST', 'DAMAGED', 'WITHDRAWN'];

// small error type so the UI can show a clean message
LMS.AppError = function (code, message) {
  var e = new Error(message);
  e.code = code;
  return e;
};

LMS.Dates = {
  pad: function (n) { return String(n).padStart(2, '0'); },
  format: function (d) {
    return d.getFullYear() + '-' + this.pad(d.getMonth() + 1) + '-' + this.pad(d.getDate());
  },
  addDays: function (dateStr, days) {
    var p = dateStr.split('-').map(Number);
    var d = new Date(p[0], p[1] - 1, p[2] + days);
    return this.format(d);
  },
  diffDays: function (from, to) {
    var a = from.split('-').map(Number), b = to.split('-').map(Number);
    return Math.round((new Date(b[0], b[1] - 1, b[2]) - new Date(a[0], a[1] - 1, a[2])) / 86400000);
  },
  nowTime: function () {
    var d = new Date();
    return this.pad(d.getHours()) + ':' + this.pad(d.getMinutes());
  }
};

LMS.Store = {
  KEY: 'oceans4_library_v2',
  data: null,
  persist: true,

  init: function (options) {
    options = options || {};
    this.persist = options.persist !== false;
    if (options.data) { this.data = options.data; return; }
    if (this.persist) {
      try {
        var saved = JSON.parse(localStorage.getItem(this.KEY));
        if (saved && saved.books) {
          this.data = saved;
          // data saved by an older version: add the new sample records, keep everything else
          if (!saved.version || saved.version < 3) { LMS.mergeExtraData(this.data, LMS.Dates.format(new Date())); this.save(); }
          return;
        }
      } catch (e) { /* storage not available, use sample data */ }
    }
    this.data = LMS.createSampleData(LMS.Dates.format(new Date()));
    this.save();
  },

  save: function () {
    if (!this.persist) return;
    try { localStorage.setItem(this.KEY, JSON.stringify(this.data)); } catch (e) { }
  },

  reset: function () {
    this.data = LMS.createSampleData(LMS.Dates.format(new Date()));
    this.save();
  },

  // "today" can be changed in Settings so overdue and pickup rules can be tested
  // ID card check before activation and loans (Lab 3 BR-04/BR-05). Can be turned off in Settings.
  idCheckRequired: function () {
    return this.data.settings.requireIdCheck !== false;
  },

  today: function () {
    return this.data.settings.dateOverride || LMS.Dates.format(new Date());
  },

  timestamp: function () {
    return this.today() + ' ' + LMS.Dates.nowTime();
  },

  nextId: function (prefix) {
    var counters = this.data.counters, d = this.data, id;
    var width = prefix === 'RSV' ? 3 : 0;
    var taken = function (x) {
      return d.books.some(function (b) { return b.id === x; }) || d.copies.some(function (c) { return c.copyNo === x; }) ||
        d.members.some(function (m) { return m.id === x; }) || d.loans.some(function (l) { return l.id === x; }) ||
        d.reservations.some(function (r) { return r.id === x; });
    };
    do {
      counters[prefix] = (counters[prefix] || 0) + 1;
      id = prefix + '-' + String(counters[prefix]).padStart(width, '0');
    } while (taken(id));
    return id;
  },

  log: function (user, action, details) {
    this.data.activity.unshift({ time: this.timestamp(), user: user, action: action, details: details });
    if (this.data.activity.length > 200) this.data.activity.pop();
  },

  // simple lookups used by every module
  book: function (id) { return this.data.books.find(function (b) { return b.id === id; }); },
  copy: function (no) { return this.data.copies.find(function (c) { return c.copyNo === no; }); },
  member: function (id) { return this.data.members.find(function (m) { return m.id === id; }); },
  copiesOf: function (bookId) { return this.data.copies.filter(function (c) { return c.bookId === bookId; }); },
  activeLoans: function () { return this.data.loans.filter(function (l) { return !l.returnDate; }); },
  activeLoanOfCopy: function (no) {
    return this.data.loans.find(function (l) { return l.copyNo === no && !l.returnDate; });
  }
};
