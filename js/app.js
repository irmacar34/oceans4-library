// app.js
// Starts the application, keeps the logged-in user, reads the page from the URL (#books, #member-M-002 ...)
// and connects forms and buttons to the modules.

var App = {
  user: null,
  message: null,
  state: {
    search: { field: 'title', text: '', results: null },
    bookFilter: '',
    memberFilter: '',
    loanFilter: { number: '', overdueOnly: false },
    importState: { type: 'books', text: '', result: null },
    editCopy: null,
    confirmDelete: null
  },

  staffMenu: [['dashboard', 'Dashboard', 'dashboard'], ['books', 'Books', 'book'], ['members', 'Members', 'users'], ['loans', 'Loans & Returns', 'swap'],
    ['reservations', 'Reservations', 'clock'], ['search', 'Catalogue Search', 'search'], ['import', 'Import', 'upload'], ['staff', 'Staff', 'shield'],
    ['activity', 'Activity', 'list'], ['settings', 'Settings', 'gear']],
  memberMenu: [['search', 'Search Books', 'search'], ['account', 'My Account', 'user']],
  guestMenu: [['search', 'Search Books', 'search'], ['login', 'Log In', 'login']],

  start: function () {
    LMS.Store.init();
    LMS.Reservations.checkExpiredHolds();
    try {
      var saved = JSON.parse(sessionStorage.getItem('oceans4_user'));
      if (saved) App.user = saved;
    } catch (e) { }
    window.addEventListener('hashchange', function () {
      // keep a message that was just created by the action that changed the page
      if (App.message && Date.now() - App.message.time > 800) App.message = null;
      App.render();
    });
    document.addEventListener('submit', App.onSubmit);
    document.addEventListener('click', App.onClick);
    App.render();
  },

  setUser: function (user) {
    App.user = user;
    try {
      if (user) sessionStorage.setItem('oceans4_user', JSON.stringify(user));
      else sessionStorage.removeItem('oceans4_user');
    } catch (e) { }
  },

  go: function (page) {
    if (location.hash === '#' + page) App.render();
    else location.hash = page;
  },

  show: function (type, text) { App.message = { type: type, text: text, time: Date.now() }; },

  currentPage: function () {
    var hash = location.hash.replace('#', '');
    if (!hash) hash = App.user ? (App.user.role === 'staff' ? 'dashboard' : 'search') : 'login';
    var m = hash.match(/^(book|member|reservation)-(.+)$/);
    return m ? { name: m[1], param: m[2] } : { name: hash, param: null };
  },

  render: function () {
    var page = App.currentPage();
    var u = App.user;
    var menu = u ? (u.role === 'staff' ? App.staffMenu : App.memberMenu) : App.guestMenu;

    var allowed = menu.map(function (x) { return x[0]; }).concat(['book', 'member', 'reservation', 'login']);
    var staffOnly = ['dashboard', 'books', 'members', 'member', 'loans', 'reservations', 'import', 'staff', 'activity', 'settings'];
    if (!LMS.UI.pages[page.name]) page = { name: u ? menu[0][0] : 'login' };

    document.getElementById('user-box').innerHTML = u
      ? LMS.UI.avatar(u.name, 'sm') + '<span class="who"><b>' + LMS.UI.h(u.name) + '</b><small>' + (u.role === 'staff' ? 'Library staff' : LMS.UI.h(u.id)) + '</small></span><button data-action="logout">Log out</button>'
      : '';
    document.getElementById('menu').innerHTML = menu.map(function (x) {
      var active = x[0] === page.name || (page.name === 'book' && x[0] === (u && u.role === 'staff' ? 'books' : 'search')) ||
        (page.name === 'member' && x[0] === 'members') || (page.name === 'reservation' && x[0] === 'account');
      return '<li><a href="#' + x[0] + '"' + (active ? ' class="active"' : '') + '>' + LMS.UI.icon(x[2], 16) + '<span>' + x[1] + '</span></a></li>';
    }).join('');

    var html;
    try {
      if (staffOnly.indexOf(page.name) !== -1 && (!u || u.role !== 'staff') && page.name !== 'member') {
        throw LMS.AppError(403, 'This page is only for library staff.');
      }
      if (page.name === 'account' && (!u || u.role !== 'member')) { location.hash = 'login'; return; }
      if (allowed.indexOf(page.name) === -1 && !(u && u.role === 'staff')) throw LMS.AppError(403, 'You do not have access to this page.');
      html = LMS.UI.pages[page.name](App, page.param);
    } catch (e) {
      html = '<div class="box"><h2>Not available</h2><p>' + LMS.UI.h(e.message) + '</p></div>';
    }
    document.getElementById('message').innerHTML = App.message
      ? '<div class="message ' + App.message.type + '">' + LMS.UI.h(App.message.text) + '</div>' : '';
    var pageEl = document.getElementById('page');
    pageEl.innerHTML = html;
    pageEl.classList.remove('fade'); void pageEl.offsetWidth; pageEl.classList.add('fade');
    document.querySelectorAll('#lang-switch button').forEach(function (b) { b.classList.toggle('on', b.dataset.lang === LMS.I18N.current()); });
    LMS.I18N.apply(document.body);
    document.documentElement.lang = LMS.I18N.current();
  },

  // run an action, show success or error message, then redraw
  run: function (fn, successText) {
    try {
      var result = fn();
      if (successText) App.show('success', typeof successText === 'function' ? successText(result) : successText);
    } catch (e) {
      App.show('error', e.message);
    }
    App.render();
    window.scrollTo(0, 0);
  },

  val: function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; },
  checked: function (id) { var el = document.getElementById(id); return !!(el && el.checked); },

  onSubmit: function (e) {
    var form = e.target, u = App.user, val = App.val;
    e.preventDefault();
    switch (form.id) {
      case 'login-form':
        try {
          App.setUser(LMS.Auth.login(val('login-user'), document.getElementById('login-pass').value));
          App.show('success', 'Welcome, ' + App.user.name + '.');
          App.go(App.user.role === 'staff' ? 'dashboard' : 'account');
        } catch (err) { App.show('error', err.message); App.render(); }
        break;

      case 'search-form':
        var s = App.state.search;
        s.field = val('search-field'); s.text = val('search-text');
        App.run(function () { s.results = LMS.Catalogue.search(s.field, s.text, u); });
        break;

      case 'add-book-form':
        App.run(function () {
          var b = LMS.Catalogue.addBook(u, { title: val('nb-title'), author: val('nb-author'), isbn: val('nb-isbn'),
            category: val('nb-category'), year: val('nb-year'), publisher: val('nb-publisher') });
          location.hash = 'book-' + b.id;
          return b;
        }, function (b) { return 'Book saved with ID ' + b.id + '. Now add its copies.'; });
        break;

      case 'edit-book-form':
        App.run(function () {
          return LMS.Catalogue.updateBook(u, form.dataset.id, { title: val('eb-title'), author: val('eb-author'), isbn: val('eb-isbn'),
            category: val('eb-category'), year: val('eb-year'), publisher: val('eb-publisher') });
        }, 'Book details saved.');
        break;

      case 'add-copy-form':
        App.run(function () {
          return LMS.Catalogue.addCopy(u, form.dataset.id, { floor: val('nc-floor'), section: val('nc-section'), shelf: val('nc-shelf'),
            location: val('nc-location'), copyNo: val('nc-copyno'), status: val('nc-status') });
        }, function (c) { return 'Copy ' + c.copyNo + ' added.'; });
        break;

      case 'copy-form':
        App.run(function () {
          var c = LMS.Catalogue.updateCopy(u, form.dataset.id, { status: val('cp-status'), floor: val('cp-floor'), section: val('cp-section'),
            shelf: val('cp-shelf'), location: val('cp-location') });
          App.state.editCopy = null;
          return c;
        }, function (c) { return 'Copy ' + c.copyNo + ' saved.'; });
        break;

      case 'book-filter-form':
        App.state.bookFilter = val('book-filter'); App.render();
        break;

      case 'member-filter-form':
        App.state.memberFilter = val('member-filter'); App.render();
        break;

      case 'find-member-form':
        App.run(function () {
          var m = LMS.Members.findByNumber(u, val('find-number'));
          if (!m) throw LMS.AppError(404, 'No member found with this number.');
          location.hash = 'member-' + m.id;
        });
        break;

      case 'add-member-form':
        App.run(function () {
          var m = LMS.Members.addMember(u, { name: val('nm-name'), type: val('nm-type'), facultyNo: val('nm-faculty'),
            nationalId: val('nm-national'), email: val('nm-email'), phone: val('nm-phone') });
          location.hash = 'member-' + m.id;
          return m;
        }, function (m) { return m.name + ' registered as ' + m.id + '. Activate the account after the ID check.'; });
        break;

      case 'edit-member-form':
        App.run(function () {
          return LMS.Members.updateMember(u, form.dataset.id, { name: val('em-name'), facultyNo: val('em-faculty'), nationalId: val('em-national'),
            email: val('em-email'), phone: val('em-phone'), universityActive: val('em-uni') === '1' });
        }, 'Member details saved.');
        break;

      case 'activate-form':
        App.run(function () {
          return LMS.Members.activate(u, form.dataset.id, App.checked('act-checked'), val('act-password'));
        }, function (m) { return 'Account activated. ' + m.name + ' can now log in with faculty number ' + m.facultyNo + '.'; });
        break;

      case 'issue-form':
        App.run(function () {
          return LMS.Circulation.issue(u, form.dataset.member || val('issue-member'), val('issue-copy'), App.checked('issue-checked'));
        }, function (r) { return '"' + r.title + '" issued to ' + r.member + '. Due date: ' + r.loan.dueDate + '.'; });
        break;

      case 'return-form':
        App.run(function () { return LMS.Circulation.returnCopy(u, val('return-copy')); }, App.returnText);
        break;

      case 'loan-filter-form':
        App.state.loanFilter = { number: val('lf-number'), overdueOnly: App.checked('lf-overdue') };
        App.render();
        break;

      case 'add-staff-form':
        App.run(function () {
          return LMS.Staff.add(u, { name: val('ns-name'), username: val('ns-username'), password: document.getElementById('ns-password').value });
        }, function (s) { return 'Staff account "' + s.username + '" created for ' + s.name + '.'; });
        break;

      case 'staff-password-form':
        App.run(function () {
          LMS.Staff.changePassword(u, val('sp-user'), document.getElementById('sp-password').value);
        }, 'Password changed.');
        break;

      case 'member-password-form':
        App.run(function () {
          LMS.Members.resetPassword(u, form.dataset.id, val('mp-password'));
        }, 'New password saved. Give it to the member.');
        break;

      case 'date-form':
        App.run(function () {
          LMS.Store.data.settings.dateOverride = val('set-date');
          LMS.Store.save();
          return LMS.Reservations.checkExpiredHolds();
        }, function (n) { return 'Date in use: ' + LMS.Store.today() + (n ? '. ' + n + ' reservation hold(s) expired.' : '.'); });
        break;
    }
  },

  returnText: function (r) {
    var t = 'Return recorded' + (r.late ? ' (returned late)' : '') + '. ';
    return t + (r.heldFor ? 'The copy is now on hold for ' + r.heldFor + ' (next in the reservation queue).' : 'The copy is waiting for shelving.');
  },

  onClick: function (e) {
    var btn = e.target.closest('[data-action]');
    if (!btn) return;
    var u = App.user, id = btn.dataset.id, st = App.state;
    switch (btn.dataset.action) {
      case 'lang':
        LMS.I18N.setLang(btn.dataset.lang); App.render(); break;
      case 'logout':
        App.setUser(null); App.show('info', 'You have logged out.'); App.go('login'); break;
      case 'quick-category':
        e.preventDefault();
        st.search.field = 'category'; st.search.text = btn.dataset.value;
        st.search.results = LMS.Catalogue.search('category', btn.dataset.value, u);
        App.render(); break;
      case 'reserve':
        App.run(function () { return LMS.Reservations.reserve(u, id); },
          function (r) { return 'Reservation ' + r.id + ' created. Your position in the queue: ' + r.position + '.'; }); break;
      case 'cancel-reservation':
        App.run(function () { LMS.Reservations.cancel(u, id); }, 'Reservation cancelled.'); break;
      case 'edit-copy':
        st.editCopy = id; App.render(); break;
      case 'cancel-edit-copy':
        st.editCopy = null; App.render(); break;
      case 'ask-delete':
        st.confirmDelete = id; App.render(); break;
      case 'cancel-delete':
        st.confirmDelete = null; App.render(); break;
      case 'delete-book':
        st.confirmDelete = null;
        App.run(function () { LMS.Catalogue.deleteBook(u, id); location.hash = 'books'; }, 'Book deleted.'); break;
      case 'return-copy':
        App.run(function () { return LMS.Circulation.returnCopy(u, id); }, App.returnText); break;
      case 'finish-shelving':
        App.run(function () { return LMS.Circulation.finishShelving(u, id); }, function (s) { return 'Copy ' + id + ' is now ' + s.replace('_', ' ').toLowerCase() + '.'; }); break;
      case 'load-sample':
        st.importState.type = App.val('imp-type');
        st.importState.text = App.sampleFiles[st.importState.type];
        st.importState.result = null;
        App.render(); break;
      case 'run-import':
        st.importState.type = App.val('imp-type');
        st.importState.text = document.getElementById('imp-text').value;
        App.run(function () { st.importState.result = LMS.Import.run(u, st.importState.type, st.importState.text); return st.importState.result; },
          function (r) { return r.imported + ' row(s) imported, ' + r.rejected.length + ' rejected.'; }); break;
      case 'toggle-id-check':
        App.run(function () {
          LMS.Store.data.settings.requireIdCheck = !LMS.Store.idCheckRequired();
          LMS.Store.log(u.id, 'Setting changed', 'ID check ' + (LMS.Store.idCheckRequired() ? 'on' : 'off'));
          LMS.Store.save();
        }, function () { return 'ID card check is now ' + (LMS.Store.idCheckRequired() ? 'ON.' : 'OFF.'); }); break;
      case 'remove-staff':
        App.run(function () { LMS.Staff.remove(u, id); }, 'Staff account removed.'); break;
      case 'reset-data':
        LMS.Store.reset(); App.setUser(null);
        App.show('success', 'Sample data has been restored. Please log in again.'); App.go('login'); break;
    }
  },

  // example files with a few wrong rows on purpose, to show the validation
  sampleFiles: {
    books: 'id,title,author,isbn,category,year,publisher\n' +
      'BK-901,Coral Reef Biology,N. Ortiz,978-1-4028-9010-1,Marine Science,2020,Oceanic Press\n' +
      'BK-902,Software Testing Basics,G. Laine,978-0-3216-9020-2,Computer Science,2021,Northgate\n' +
      'BK-902,Software Testing Basics,G. Laine,978-0-3216-9020-2,Computer Science,2021,Northgate\n' +
      'BK-903,,R. Unknown,978-0-3216-9030-3,Computer Science,2021,Northgate\n' +
      'BK-904,Medieval Cities,Q. Brown,12345,History,2015,Meridian',
    copies: 'copyNo,bookId,floor,section,shelf,location,status\n' +
      'C-9011,BK-101,2,B,15,02,ON_SHELF\n' +
      'C-9012,BK-305,3,A,5,03,ON_SHELF\n' +
      'C-9013,BK-999,1,A,1,01,ON_SHELF\n' +
      'C-101,BK-101,2,B,14,03,ON_SHELF\n' +
      'C-9014,BK-304,3,A,4,03,BORROWED',
    members: 'id,name,type,facultyNo,nationalId,email,phone,universityStatus\n' +
      'M-101,Ivan Georgiev,student,273500121,9911110011,ivan.georgiev@uni.example,+359 88 000 0121,active\n' +
      'A-101,Prof. Leyla Sahin,academic,AC-4410,7012120022,l.sahin@uni.example,+359 88 000 0210,active\n' +
      'M-102,Petya Ilieva,student,,9913130033,petya.ilieva@uni.example,,active\n' +
      'M-103,Copy Of Elif,student,273500101,9914140044,copy@uni.example,,active'
  }
};

App.start();
