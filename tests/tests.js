// tests.js
// Automated checks for the Lab 5 test cases (TC-01 to TC-07) and other requirements.
// Each test starts from fresh sample data with a fixed date, so results do not depend
// on what was clicked in the app. Open tests/tests.html in a browser to run them.

LMS.Tests = (function () {
  var BASE_DATE = '2026-11-10';
  var results = [];

  function fresh() {
    var data = LMS.createSampleData(BASE_DATE);
    data.settings.dateOverride = BASE_DATE;
    LMS.Store.init({ persist: false, data: data });
  }
  function staff() { return LMS.Auth.login('staff', 'admin123'); }
  function member(num) { return LMS.Auth.login(num, '1234'); }
  function errorOf(fn) { try { fn(); return null; } catch (e) { return e; } }

  function test(id, name, covers, fn) {
    fresh();
    var ok = false, note = '';
    try {
      var r = fn();
      ok = r === true || (r && r.ok === true);
      note = (r && r.note) || '';
    } catch (e) { note = 'Error: ' + e.message; }
    results.push({ id: id, name: name, covers: covers, ok: ok, note: note });
  }

  function runAll() {
    results = [];
    var Cat = LMS.Catalogue, Res = LMS.Reservations, Circ = LMS.Circulation, Mem = LMS.Members;

    test('TC-01', 'Exact title search', 'FR-10, US-01-AC-01', function () {
      var r = Cat.search('title', 'Ocean Systems');
      return { ok: r.length === 1 && r[0].book.id === 'BK-101', note: r.length + ' result(s)' };
    });
    test('TC-02', 'Search with no match', 'FR-10, US-01-AC-02', function () {
      var r = Cat.search('title', 'No Such Title 2048');
      return { ok: r.length === 0, note: r.length + ' result(s)' };
    });
    test('TC-03', 'Copy count, status and location', 'FR-11, US-02', function () {
      var d = Cat.bookDetails('BK-101');
      var c101 = d.copies.find(function (c) { return c.copyNo === 'C-101'; });
      var c102 = d.copies.find(function (c) { return c.copyNo === 'C-102'; });
      return { ok: d.total === 3 && d.available === 2 && c101.shelf === '14' && c101.location === '03' && c102.status === 'ON_LOAN' && !c102.shelf,
        note: 'total ' + d.total + ', available ' + d.available };
    });
    test('TC-04', 'Unavailable book shows estimate and queue', 'FR-12, US-03', function () {
      var d = Cat.bookDetails('BK-202');
      return { ok: d.available === 0 && d.estimatedReturn === '2026-11-12' && d.queueLength === 2 && d.canReserve,
        note: 'estimate ' + d.estimatedReturn + ', queue ' + d.queueLength };
    });
    test('TC-05', 'Reservation joins the end of the queue', 'FR-18, US-04-AC-01/02', function () {
      var u = member('273500103');
      var r = Res.reserve(u, 'BK-202');
      var mine = Mem.record(u).reservations[0];
      return { ok: r.position === 3 && mine.position === 3, note: r.id + ' position ' + r.position };
    });
    test('TC-06', 'Member cannot open another member\'s reservation', 'FR-13, FR-14, NFR-05', function () {
      var u = member('273500103');
      var own = Res.reserve(u, 'BK-202');
      var e1 = errorOf(function () { Res.open(u, 'RSV-001'); });
      var e2 = errorOf(function () { Res.open(u, 'RSV-999'); });
      var e3 = errorOf(function () { Mem.record(u, 'M-001'); });
      var again = Res.open(u, own.id);
      return { ok: e1 && e2 && e3 && e1.message === e2.message && again.id === own.id, note: 'denied: "' + (e1 && e1.message) + '"' };
    });
    test('TC-07', 'Copy available at request time blocks reservation', 'FR-18, US-04-AC-04', function () {
      LMS.Store.copy('C-101').status = 'ON_LOAN';
      LMS.Store.copy('C-103').status = 'ON_LOAN';
      var before = Cat.bookDetails('BK-101').available;
      LMS.Store.copy('C-101').status = 'ON_SHELF';
      var e = errorOf(function () { Res.reserve(member('273500103'), 'BK-101'); });
      return { ok: before === 0 && e && e.code === 409 && Res.waitingList('BK-101').length === 0, note: 'queue stays 0' };
    });
    test('T-08', 'Import reports bad rows', 'FR-01, FR-04', function () {
      var r = LMS.Import.run(staff(), 'books', 'id,title,author,isbn,category,year,publisher\n' +
        'BK-950,Coral Reefs,N. Ortiz,978-1-1111-1111-1,Marine Science,2020,X\n' +
        'BK-950,Same ID,N. Ortiz,978-1-1111-1111-2,Marine Science,2020,X\n' +
        'BK-951,,No Title,978-1-1111-1111-3,History,2020,X\n' +
        'BK-952,Bad ISBN,Q. Q,123,History,2020,X');
      return { ok: r.imported === 1 && r.rejected.length === 3, note: r.imported + ' imported, ' + r.rejected.length + ' rejected' };
    });
    test('T-09', 'Find member by faculty number', 'FR-05', function () {
      var m = Mem.findByNumber(staff(), '273500104');
      return { ok: m && m.id === 'M-004' && Mem.findByNumber(staff(), '000') === null };
    });
    test('T-10', 'Activation after ID check', 'FR-06', function () {
      Mem.activate(staff(), 'M-004', true, 'georgi1');
      return LMS.Auth.login('273500104', 'georgi1').id === 'M-004';
    });
    test('T-11', 'Activation refused for inactive university status', 'FR-07', function () {
      var e = errorOf(function () { Mem.activate(staff(), 'M-005', true, 'abcd'); });
      return { ok: e && e.code === 409, note: e && e.message };
    });
    test('T-12', 'Add book and copy', 'FR-08, FR-09', function () {
      var b = Cat.addBook(staff(), { title: 'Marine Robotics', author: 'E. Park', isbn: '978-1-2345-6789-7', category: 'Marine Science', year: 2024 });
      var c = Cat.addCopy(staff(), b.id, { floor: 2, section: 'B', shelf: 18, location: '01' });
      return { ok: Cat.bookDetails(b.id).available === 1 && !!c.copyNo, note: b.id + ', ' + c.copyNo };
    });
    test('T-13', 'Loan needs ID check and sets due date', 'FR-15', function () {
      var e = errorOf(function () { Circ.issue(staff(), '273500103', 'C-301', false); });
      var r = Circ.issue(staff(), '273500103', 'C-301', true);
      return { ok: e && r.loan.dueDate === '2026-11-24' && LMS.Store.copy('C-301').status === 'ON_LOAN', note: 'due ' + r.loan.dueDate };
    });
    test('T-14', 'Return without queue goes to shelving', 'FR-16', function () {
      var r = Circ.returnCopy(staff(), 'C-102');
      var s = Circ.finishShelving(staff(), 'C-102');
      return r.status === 'BEING_SHELVED' && s === 'ON_SHELF';
    });
    test('T-15', 'Overdue loans by faculty number', 'FR-17', function () {
      var r = Circ.activeLoans(staff(), '273500102', true);
      return { ok: r.length === 1 && r[0].loan.copyNo === 'C-302' && r[0].daysLate === 5, note: r.length + ' overdue' };
    });
    test('T-16', 'Cancel moves the others up', 'FR-19', function () {
      Res.cancel(member('273500101'), 'RSV-001');
      return Mem.record(member('273500102')).reservations[0].position === 1;
    });
    test('T-17', 'Returned copy is held for first in queue', 'FR-20', function () {
      var r = Circ.returnCopy(staff(), 'C-201');
      var e = errorOf(function () { Circ.issue(staff(), '273500102', 'C-201', true); });
      return { ok: r.heldFor === 'M-001' && Cat.bookDetails('BK-202').available === 0 && e && e.code === 409, note: 'held for ' + r.heldFor };
    });
    test('T-18', 'Hold expires and passes to next member', 'FR-21', function () {
      Circ.returnCopy(staff(), 'C-201');
      LMS.Store.data.settings.dateOverride = '2026-11-14';
      var n = Res.checkExpiredHolds();
      var r2 = LMS.Store.data.reservations.find(function (r) { return r.id === 'RSV-002'; });
      return { ok: n === 1 && r2.status === 'READY' && r2.copyNo === 'C-201', note: n + ' expired' };
    });
    test('T-19', 'Staff can see a student\'s loans with dates', 'FR-13, FR-17', function () {
      var rec = Mem.record(staff(), 'M-002');
      return { ok: rec.currentLoans.length === 1 && rec.currentLoans[0].issueDate === '2026-10-22' && rec.history.length === 1,
        note: rec.currentLoans.length + ' current, ' + rec.history.length + ' returned' };
    });
    test('T-20', 'Member cannot use staff functions', 'NFR-06', function () {
      var u = member('273500101');
      var calls = [
        function () { Circ.issue(u, '273500101', 'C-301', true); },
        function () { Mem.activate(u, 'M-004', true, 'x'); },
        function () { LMS.Import.run(u, 'books', 'a\nb'); },
        function () { Mem.list(u); },
        function () { Cat.addBook(u, { title: 'x', author: 'y', category: 'z' }); }
      ];
      var denied = calls.map(errorOf).filter(function (e) { return e && e.code === 403; }).length;
      return { ok: denied === calls.length, note: denied + '/' + calls.length + ' denied' };
    });
    test('T-21', 'Staff can add another staff account', 'Staff management', function () {
      LMS.Staff.add(staff(), { name: 'Ivo Marinov', username: 'ivo.m', password: 'library1' });
      var e = errorOf(function () { LMS.Staff.add(staff(), { name: 'X', username: 'ivo.m', password: 'library1' }); });
      return { ok: LMS.Auth.login('ivo.m', 'library1').role === 'staff' && e && e.code === 409 };
    });
    test('T-22', 'Member cannot manage staff accounts', 'NFR-06', function () {
      var e = errorOf(function () { LMS.Staff.add(member('273500101'), { name: 'X', username: 'hacker', password: 'secret12' }); });
      return { ok: e && e.code === 403 };
    });
    test('T-23', 'ID check can be turned off in Settings', 'Settings', function () {
      LMS.Store.data.settings.requireIdCheck = false;
      var r = Circ.issue(staff(), '273500103', 'C-301', false);
      Mem.activate(staff(), 'M-004', false, 'georgi1');
      return { ok: !!r.loan && LMS.Store.member('M-004').activated };
    });
    return results;
  }

  return { runAll: runAll };
})();
