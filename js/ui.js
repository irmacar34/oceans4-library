// ui.js
// HTML for every page. Each function returns a string; app.js puts it on the page
// and handles the buttons and forms. All values from the data are escaped with h().

LMS.UI = (function () {
  function h(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function status(s) { return '<span class="status st-' + h(s) + '">' + h(String(s).replace('_', ' ').toLowerCase()) + '</span>'; }
  function place(c) { return c.shelf ? 'Floor ' + h(c.floor) + ', Section ' + h(c.section) + ', Shelf ' + h(c.shelf) + ', No. ' + h(c.location) : ''; }
  function field(id, label, value, type, extra) {
    return '<div><label for="' + id + '">' + label + '</label><input id="' + id + '" type="' + (type || 'text') + '" value="' + h(value) + '" ' + (extra || '') + '></div>';
  }
  function table(headers, rows, empty) {
    if (!rows.length) return '<p class="muted">' + (empty || 'No records.') + '</p>';
    return '<div class="table-wrap"><table><thead><tr>' + headers.map(function (x) { return '<th>' + x + '</th>'; }).join('') +
      '</tr></thead><tbody>' + rows.join('') + '</tbody></table></div>';
  }
  function memberLink(m) { return '<a class="person" href="#member-' + h(m.id) + '">' + avatar(m.name, 'sm') + h(m.name) + '</a>'; }

  // small line icons (24x24) used in the menu, cards and buttons
  var ICONS = {
    dashboard: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
    book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5A2.5 2.5 0 0 1 6.5 19H20v3H6.5"/>',
    copies: '<path d="M8 3h12v15H8z"/><path d="M4 7v14h12"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14.5c2.4 0 4 1.5 4.6 4.5"/>',
    swap: '<path d="M4 8h13l-3.5-3.5"/><path d="M20 16H7l3.5 3.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    upload: '<path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M4 16v4h16v-4"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    alert: '<path d="M12 3 2 21h20z"/><path d="M12 10v5M12 18v.5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.2-7 8-7s7 2.5 8 7"/>',
    login: '<path d="M10 17l5-5-5-5"/><path d="M15 12H3"/><path d="M14 3h6v18h-6"/>'
  };
  function icon(name, size) {
    return '<svg class="icon" width="' + (size || 18) + '" height="' + (size || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  // each category gets its own colour, used for book covers and labels
  var CATEGORY_COLORS = { 'Marine Science': '#3E7CA6', 'Computer Science': '#8A3B58', 'History': '#A0663E', 'Mathematics': '#5E5BA8',
    'Chemistry': '#3F8A6E', 'Physics': '#2F6E96', 'Languages': '#C0607E', 'Economics': '#8C7533', 'Biology': '#4C8C4A',
    'Literature': '#9A4B8C', 'Psychology': '#B35A5A', 'Engineering': '#55606E', 'Law': '#6D2E46', 'Novels': '#B0456C' };
  function catColor(cat) {
    if (CATEGORY_COLORS[cat]) return CATEGORY_COLORS[cat];
    var n = 0; String(cat).split('').forEach(function (ch) { n = (n * 31 + ch.charCodeAt(0)) % 360; });
    return 'hsl(' + n + ',35%,42%)';
  }
  function catChip(cat) { return '<span class="cat" style="--c:' + catColor(cat) + '">' + h(cat) + '</span>'; }
  function cover(book, size) {
    return '<div class="cover ' + (size || '') + '" style="--c:' + catColor(book.category) + '"><span class="cover-cat">' + h(book.category) +
      '</span><span class="cover-title">' + h(book.title) + '</span><span class="cover-author">' + h(book.author) + '</span></div>';
  }
  function avatar(name, size) {
    var parts = String(name).replace(/^(Dr\.|Prof\.|Assoc\. Prof\.)\s*/, '').split(' ');
    var ini = (parts[0] || '').charAt(0) + (parts.length > 1 ? parts[parts.length - 1].charAt(0) : '');
    var hue = 0; String(name).split('').forEach(function (ch) { hue = (hue * 17 + ch.charCodeAt(0)) % 50; });
    return '<span class="avatar ' + (size || '') + '" style="background:hsl(' + (320 + hue) + ',45%,' + (size === 'lg' ? 42 : 48) + '%)">' + h(ini.toUpperCase()) + '</span>';
  }
  function availability(d) {
    if (d.available > 0) return '<span class="avail ok">' + d.available + ' of ' + d.total + ' available</span>';
    return '<span class="avail no">None available</span>';
  }

  var pages = {};

  // ---------------- login ----------------
  pages.login = function () {
    var S = LMS.Store.data;
    return '<div class="login-wrap"><div class="login-art">' +
      '<div class="art-shelf">' + ['#F2C6D3', '#D98BA6', '#FBE6EC', '#B85C7E', '#F7D9E3', '#E3A9BC', '#C97A97', '#FBEAF0'].map(function (c, i) {
        return '<span style="background:' + c + ';height:' + [120, 150, 105, 160, 130, 145, 115, 140][i] + 'px"></span>'; }).join('') + '</div>' +
      '<h2>Welcome to OCEANS 4 Library</h2><p>Find books, see where they are on the shelf and follow your loans in one place.</p>' +
      '<div class="art-stats"><div><b>' + S.books.length + '</b><span>books</span></div><div><b>' + S.copies.length + '</b><span>copies</span></div><div><b>' + S.members.length + '</b><span>members</span></div></div></div>' +
      '<div class="login-page"><div class="box"><h1>' + icon('login', 22) + ' Log in</h1>' +
      '<form id="login-form">' +
      '<p>' + field('login-user', 'Faculty number or staff username', '', 'text', 'autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false"') + '</p>' +
      '<p>' + field('login-pass', 'Password', '', 'password', 'autocomplete="current-password"') + '</p>' +
      '<button type="submit">Log in</button> <a href="#search" style="margin-left:10px">Search the catalogue without logging in</a></form></div>' +
      '<div class="box demo-accounts"><h2>Demo accounts</h2><table>' +
      '<tr><td><b>staff</b> / admin123</td><td>Library staff</td></tr>' +
      '<tr><td><b>273500101</b> / 1234</td><td>Elif Demir, student</td></tr>' +
      '<tr><td><b>273500102</b> / 1234</td><td>Martin Petrov, student (overdue book)</td></tr>' +
      '<tr><td><b>273500103</b> / 1234</td><td>Ayse Kaya, student</td></tr>' +
      '<tr><td><b>AC-4401</b> / 1234</td><td>Dr. Maria Stoyanova, academic</td></tr>' +
      '<tr><td><b>273500104</b></td><td>Georgi Ivanov, not activated yet</td></tr>' +
      '</table><p class="muted">All people in this system are fictitious.</p></div></div></div>';
  };

  // ---------------- catalogue search (everyone) ----------------
  pages.search = function (app) {
    var s = app.state.search;
    var html = '<div class="hero"><div class="hero-text"><h1>Find your next book</h1><p>Search ' + LMS.Store.data.books.length +
      ' titles by title, author, ISBN or category and see exactly where each copy is.</p></div>' +
      '<div class="hero-books">' + ['#F2C6D3', '#FFFFFF', '#E3A9BC', '#FBE6EC', '#D98BA6'].map(function (c, i) {
        return '<span style="background:' + c + ';height:' + [90, 120, 100, 130, 95][i] + 'px"></span>'; }).join('') + '</div></div>' +
      '<div class="box search-box"><form id="search-form" class="form-row">' +
      '<div><label for="search-field">Search by</label><select id="search-field">' +
      ['title', 'author', 'isbn', 'category'].map(function (f) {
        return '<option value="' + f + '"' + (s.field === f ? ' selected' : '') + '>' + (f === 'isbn' ? 'ISBN' : f.charAt(0).toUpperCase() + f.slice(1)) + '</option>';
      }).join('') + '</select></div>' +
      '<div style="grid-column: span 2">' + field('search-text', 'Search text', s.text, 'text', 'placeholder="e.g. Ocean Systems"') + '</div>' +
      '<div><button type="submit">' + icon('search', 16) + ' Search</button></div></form>' +
      '<div class="cat-list">' + LMS.Catalogue.categories().map(function (c) {
        return '<a href="#search" class="cat" style="--c:' + catColor(c) + '" data-action="quick-category" data-value="' + h(c) + '">' + h(c) + '</a>';
      }).join('') + '</div></div>';

    if (s.results) {
      html += '<div class="box"><h2>' + s.results.length + ' result(s)</h2>';
      if (!s.results.length) html += '<p>No books match your search. Try another word or search field.</p>';
      html += '<div class="book-grid">';
      s.results.forEach(function (d) {
        html += '<a class="book-card" href="#book-' + h(d.book.id) + '">' + cover(d.book) + '<div class="book-info"><h3>' + h(d.book.title) + '</h3>' +
          '<p class="muted">' + h(d.book.author) + ' &middot; ' + h(d.book.year || '') + '</p>' + availability(d) +
          (d.book.language && d.book.language !== 'English' ? ' <span class="avail lang-tag">' + h(d.book.language) + '</span>' : '') +
          (d.available === 0 && d.estimatedReturn ? '<p class="muted">Expected back around ' + h(d.estimatedReturn) + ' (estimate)</p>' : '') +
          (d.queueLength ? '<p class="muted">' + d.queueLength + ' in reservation queue</p>' : '') + '</div></a>';
      });
      html += '</div></div>';
    }
    return html;
  };

  // ---------------- book page (member view and staff view) ----------------
  pages.book = function (app, bookId) {
    var d = LMS.Catalogue.bookDetails(bookId, app.user);
    var b = d.book, isStaff = app.user && app.user.role === 'staff';
    var html = '<p><a href="' + (isStaff ? '#books' : '#search') + '">&larr; Back</a></p>' +
      '<div class="box book-head">' + cover(b, 'lg') + '<div class="book-main">' + catChip(b.category) + '<h1>' + h(b.title) + '</h1>' +
      '<p class="byline">by ' + h(b.author) + '</p>' +
      '<div class="facts"><div><span>ISBN</span><b>' + h(b.isbn || '-') + '</b></div><div><span>Year</span><b>' + h(b.year || '-') + '</b></div>' +
      '<div><span>Publisher</span><b>' + h(b.publisher || '-') + '</b></div><div><span>Language</span><b>' + h(b.language || 'English') + '</b></div>' +
      '<div><span>Book ID</span><b>' + h(b.id) + '</b></div></div>' +
      '<div class="facts"><div><span>Copies</span><b>' + d.total + '</b></div><div><span>Available now</span><b>' + d.available + '</b></div><div><span>Reservation queue</span><b>' + d.queueLength + '</b></div></div>';
    if (d.available === 0) {
      html += '<div class="note">' + (d.estimatedReturn
        ? 'No copy is on the shelf. Earliest expected return: <b>' + h(d.estimatedReturn) + '</b>. This is only an estimate; late returns and the queue can change it.'
        : 'No copy is on the shelf and there is no known return date yet.') + '</div>';
      if (d.canReserve && app.user && app.user.role === 'member') html += '<button data-action="reserve" data-id="' + h(b.id) + '">Reserve this book</button>';
      else if (d.canReserve && !app.user) html += '<p class="muted"><a href="#login">Log in</a> to reserve this book.</p>';
    }
    html += '</div></div>';

    var rows = d.copies.map(function (c) {
      return '<tr><td>' + h(c.copyNo) + '</td><td>' + status(c.status) + '</td><td>' + (place(c) || '<span class="muted">-</span>') + '</td>' +
        (isStaff ? '<td>' + (c.borrower ? '<a href="#member-' + h(c.borrower) + '">' + h(c.borrower) + '</a>' : '') + '</td><td>' + h(c.dueDate || '') + '</td>' +
          '<td><button class="small secondary" data-action="edit-copy" data-id="' + h(c.copyNo) + '">Change</button></td>' : '') + '</tr>';
    });
    html += '<div class="box"><h2>Copies</h2>' + table(isStaff ? ['Copy no.', 'Status', 'Location', 'Borrower', 'Due date', ''] : ['Copy no.', 'Status', 'Location'], rows, 'This book has no copies yet.') + '</div>';

    if (isStaff) html += staffBookForms(app, d);
    return html;
  };

  function staffBookForms(app, d) {
    var b = d.book, html = '';
    var edit = app.state.editCopy && LMS.Store.copy(app.state.editCopy);
    if (edit && edit.bookId === b.id) {
      html += '<div class="box"><h2>Change copy ' + h(edit.copyNo) + '</h2><form id="copy-form" data-id="' + h(edit.copyNo) + '"><div class="form-row">' +
        '<div><label for="cp-status">Status</label><select id="cp-status">' + LMS.COPY_STATUSES.map(function (s) {
          return '<option' + (s === edit.status ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select></div>' +
        field('cp-floor', 'Floor', edit.floor) + field('cp-section', 'Section', edit.section) + field('cp-shelf', 'Shelf', edit.shelf) + field('cp-location', 'Location no.', edit.location) +
        '</div><button type="submit">Save copy</button> <button type="button" class="secondary" data-action="cancel-edit-copy">Cancel</button>' +
        '<p class="muted">ON_LOAN and RESERVED are set automatically by loans, returns and reservations.</p></form></div>';
    }
    html += '<div class="columns"><div class="box"><h2>Add a copy</h2><form id="add-copy-form" data-id="' + h(b.id) + '"><div class="form-row">' +
      field('nc-floor', 'Floor', '') + field('nc-section', 'Section', '') + field('nc-shelf', 'Shelf', '') + field('nc-location', 'Location no.', '') + '</div>' +
      '<div class="form-row">' + field('nc-copyno', 'Copy number (empty = automatic)', '') +
      '<div><label for="nc-status">Status</label><select id="nc-status"><option>ON_SHELF</option><option>BEING_SHELVED</option></select></div></div>' +
      '<button type="submit">Add copy</button></form></div>' +
      '<div class="box"><h2>Edit book details</h2><form id="edit-book-form" data-id="' + h(b.id) + '">' +
      '<div class="form-row">' + field('eb-title', 'Title', b.title) + field('eb-author', 'Author', b.author) + '</div>' +
      '<div class="form-row">' + field('eb-isbn', 'ISBN', b.isbn) + field('eb-category', 'Category', b.category) + '</div>' +
      '<div class="form-row">' + field('eb-year', 'Year', b.year || '') + field('eb-publisher', 'Publisher', b.publisher || '') + '</div>' +
      '<button type="submit">Save changes</button> ' +
      (app.state.confirmDelete === b.id
        ? '<button type="button" class="danger" data-action="delete-book" data-id="' + h(b.id) + '">Yes, delete this book</button> <button type="button" class="secondary" data-action="cancel-delete">Cancel</button>'
        : '<button type="button" class="secondary" data-action="ask-delete" data-id="' + h(b.id) + '">Delete book</button>') +
      '</form></div></div>';
    return html;
  }

  // ---------------- member: my account ----------------
  pages.account = function (app) {
    var r = LMS.Members.record(app.user);
    var loanRows = r.currentLoans.map(function (l) {
      return '<tr><td><a href="#book-' + h(l.bookId) + '">' + h(l.title) + '</a></td><td>' + h(l.copyNo) + '</td><td>' + h(l.issueDate) + '</td><td>' + h(l.dueDate) +
        (l.overdue ? ' ' + status('OVERDUE') + ' <span class="muted">' + l.daysLate + ' days</span>' : '') + '</td></tr>';
    });
    var resRows = r.reservations.map(function (x) {
      return '<tr><td><a href="#reservation-' + h(x.id) + '">' + h(x.id) + '</a></td><td>' + h(x.title) + '</td><td>' + h(x.requested) + '</td><td>' +
        (x.status === 'READY' ? status('READY') + ' Copy ' + h(x.copyNo) + ' is waiting for you until ' + h(x.holdUntil) : 'Position ' + x.position + ' in queue') +
        '</td><td><button class="small secondary" data-action="cancel-reservation" data-id="' + h(x.id) + '">Cancel</button></td></tr>';
    });
    var histRows = r.history.map(function (l) {
      return '<tr><td>' + h(l.title) + '</td><td>' + h(l.issueDate) + '</td><td>' + h(l.dueDate) + '</td><td>' + h(l.returnDate) + '</td></tr>';
    });
    var overdueCount = r.currentLoans.filter(function (l) { return l.overdue; }).length;
    return '<div class="banner">' + avatar(r.member.name, 'lg') + '<div><h1>Hello, ' + h(r.member.name.split(' ')[0]) + '!</h1>' +
      '<p>' + h(r.member.type) + ' &middot; ' + h(r.member.facultyNo) + ' &middot; ' + h(r.member.email) + '</p></div></div>' +
      '<div class="stats">' + statCard('book', r.currentLoans.length + ' / ' + r.maxLoans, 'Books I have now') +
      statCard('alert', overdueCount, 'Overdue', overdueCount ? 'warn' : '') + statCard('clock', r.reservations.length, 'Reservations') +
      statCard('list', r.history.length, 'Books returned') + '</div>' +
      '<p class="muted" style="margin-bottom:14px">You can borrow up to ' + r.maxLoans + ' books for ' + r.loanDays + ' days.</p>' +
      '<div class="box"><h2>Books I have now</h2>' + table(['Title', 'Copy', 'Borrowed on', 'Due date'], loanRows, 'You have no books on loan.') + '</div>' +
      '<div class="box"><h2>My reservations</h2>' + table(['ID', 'Book', 'Requested', 'Status', ''], resRows, 'You have no active reservations.') + '</div>' +
      '<div class="box"><h2>Loan history</h2>' + table(['Title', 'Borrowed', 'Due', 'Returned'], histRows, 'No returned books yet.') + '</div>';
  };

  pages.reservation = function (app, id) {
    var r = LMS.Reservations.open(app.user, id);
    return '<p><a href="#account">&larr; My account</a></p><h1>Reservation ' + h(r.id) + '</h1><div class="box">' +
      '<p><b>Book:</b> <a href="#book-' + h(r.bookId) + '">' + h(r.title) + '</a><br><b>Requested:</b> ' + h(r.requested) + '<br><b>Status:</b> ' + status(r.status) +
      (r.status === 'WAITING' ? '<br><b>Your position in the queue:</b> ' + r.position : '') +
      (r.status === 'READY' ? '<br><b>Pick up copy ' + h(r.copyNo) + ' before:</b> ' + h(r.holdUntil) : '') + '</p></div>';
  };

  // ---------------- staff: dashboard ----------------
  pages.dashboard = function (app) {
    var S = LMS.Store, u = app.user;
    var loans = LMS.Circulation.activeLoans(u);
    var overdue = loans.filter(function (x) { return x.overdue; });
    var res = LMS.Reservations.allActive(u);
    var rows = overdue.slice(0, 6).map(function (x) {
      return '<tr><td>' + memberLink(x.member) + '</td><td>' + h(x.member.facultyNo) + '</td><td>' + h(x.title) + '</td><td>' + h(x.loan.dueDate) + '</td><td class="num">' + x.daysLate + '</td></tr>';
    });
    var act = S.data.activity.slice(0, 8).map(function (a) {
      return '<tr><td>' + h(a.time) + '</td><td>' + h(a.user) + '</td><td>' + h(a.action) + '</td><td>' + h(a.details) + '</td></tr>';
    });
    // copies per category for the small bar chart
    var perCat = {};
    S.data.copies.forEach(function (c) { var b = S.book(c.bookId); if (b) perCat[b.category] = (perCat[b.category] || 0) + 1; });
    var cats = Object.keys(perCat).sort(function (a, b) { return perCat[b] - perCat[a]; });
    var maxCat = perCat[cats[0]] || 1;
    var bars = cats.map(function (c) {
      return '<div class="bar-row"><span class="bar-label">' + h(c) + '</span><span class="bar"><span style="width:' + Math.round(perCat[c] / maxCat * 100) + '%;background:' + catColor(c) + '"></span></span><span class="bar-num">' + perCat[c] + '</span></div>';
    }).join('');
    var onShelf = S.data.copies.filter(function (c) { return c.status === 'ON_SHELF'; }).length;
    var hour = new Date().getHours();
    return '<div class="banner"><div><h1>Good ' + (hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening') + ', ' + h(u.name.split(' ')[0]) + '</h1>' +
      '<p>Today is ' + h(S.today()) + (S.data.settings.dateOverride ? ' (test date set in Settings)' : '') + ' &middot; ' + onShelf + ' copies are on the shelf right now.</p></div>' +
      '<div class="banner-actions"><a class="button light" href="#loans">' + icon('swap', 16) + ' Issue or return</a><a class="button light" href="#members">' + icon('users', 16) + ' Find a member</a></div></div>' +
      '<div class="stats">' +
      statCard('book', S.data.books.length, 'Books (titles)') + statCard('copies', S.data.copies.length, 'Physical copies') +
      statCard('users', S.data.members.length, 'Members') + statCard('swap', loans.length, 'Books on loan') +
      statCard('alert', overdue.length, 'Overdue', 'warn') + statCard('clock', res.length, 'Active reservations') + '</div>' +
      '<div class="columns"><div class="box"><h2>' + icon('alert') + ' Overdue books</h2>' + table(['Member', 'Book', 'Due', 'Days late'], overdue.slice(0, 6).map(function (x) {
        return '<tr><td>' + memberLink(x.member) + '</td><td>' + h(x.title) + '</td><td class="date">' + h(x.loan.dueDate) + '</td><td class="num"><span class="status st-OVERDUE">' + x.daysLate + '</span></td></tr>';
      }), 'No overdue books.') + (overdue.length > 6 ? '<p style="margin-top:10px"><a href="#loans">See all ' + overdue.length + '</a></p>' : '') + '</div>' +
      '<div class="box"><h2>' + icon('copies') + ' Copies by category</h2>' + bars + '</div></div>' +
      '<div class="box"><h2>Recent activity</h2>' + table(['Time', 'User', 'Action', 'Details'], act, 'Nothing has happened yet.') + '</div>';
  };

  function statCard(ic, value, label, extra) {
    return '<div class="stat ' + (extra || '') + '"><span class="stat-icon">' + icon(ic, 22) + '</span><div><div class="value">' + value + '</div><div class="label">' + label + '</div></div></div>';
  }

  // ---------------- staff: books ----------------
  pages.books = function (app) {
    var list = LMS.Catalogue.listBooks(app.user, app.state.bookFilter);
    var rows = list.map(function (x) {
      return '<tr><td><span class="mini-cover" style="--c:' + catColor(x.book.category) + '"></span></td><td>' + h(x.book.id) + '</td><td><a href="#book-' + h(x.book.id) + '">' + h(x.book.title) + '</a></td><td>' + h(x.book.author) + '</td><td>' + catChip(x.book.category) +
        '</td><td class="num">' + x.total + '</td><td class="num">' + (x.available ? x.available : '<span class="muted">0</span>') + '</td></tr>';
    });
    return '<h1>Books</h1><div class="box"><h2>Add a new book</h2><form id="add-book-form">' +
      '<div class="form-row">' + field('nb-title', 'Title *', '') + field('nb-author', 'Author *', '') + field('nb-isbn', 'ISBN', '') + '</div>' +
      '<div class="form-row">' + field('nb-category', 'Category *', '', 'text', 'list="category-list"') + field('nb-year', 'Year', '') + field('nb-publisher', 'Publisher', '') + '</div>' +
      '<datalist id="category-list">' + LMS.Catalogue.categories().map(function (c) { return '<option value="' + h(c) + '">'; }).join('') + '</datalist>' +
      '<button type="submit">Add book</button> <span class="muted">After saving, add the physical copies on the book page.</span></form></div>' +
      '<div class="box"><form id="book-filter-form" class="form-row"><div style="grid-column: span 3">' + field('book-filter', 'Filter list', app.state.bookFilter || '', 'text', 'placeholder="title, author, ISBN, category or ID"') + '</div>' +
      '<div><button type="submit">Filter</button></div></form>' +
      '<p class="muted" style="margin-bottom:8px">' + list.length + ' book(s)</p>' + table(['', 'ID', 'Title', 'Author', 'Category', 'Copies', 'Available'], rows, 'No books found.') + '</div>';
  };

  // ---------------- staff: members ----------------
  pages.members = function (app) {
    var list = LMS.Members.list(app.user, app.state.memberFilter);
    var rows = list.map(function (m) {
      return '<tr><td>' + h(m.id) + '</td><td>' + memberLink(m) + '</td><td>' + h(m.type) + '</td><td>' + h(m.facultyNo) + '</td><td>' +
        (m.activated ? 'Active' : (m.universityActive ? '<span class="muted">Not activated</span>' : '<span class="status st-LOST">university inactive</span>')) +
        '</td><td class="num">' + m.loanCount + '</td></tr>';
    });
    return '<h1>Members</h1><div class="box"><h2>Find a member</h2><form id="find-member-form" class="form-row">' +
      '<div style="grid-column: span 2">' + field('find-number', 'Faculty / institutional number or national ID', '', 'text', 'placeholder="e.g. 273500102"') + '</div>' +
      '<div><button type="submit">Open member</button></div></form></div>' +
      '<div class="box"><h2>Register a new member</h2><form id="add-member-form">' +
      '<div class="form-row">' + field('nm-name', 'Full name *', '') +
      '<div><label for="nm-type">Type</label><select id="nm-type"><option value="student">Student</option><option value="academic">Academic staff</option></select></div>' +
      field('nm-faculty', 'Faculty / institutional no. *', '') + '</div>' +
      '<div class="form-row">' + field('nm-national', 'National ID *', '') + field('nm-email', 'Email *', '', 'email') + field('nm-phone', 'Phone', '') + '</div>' +
      '<button type="submit">Register member</button> <span class="muted">The account must be activated after the ID card check.</span></form></div>' +
      '<div class="box"><form id="member-filter-form" class="form-row"><div style="grid-column: span 3">' + field('member-filter', 'Filter list', app.state.memberFilter || '', 'text', 'placeholder="name, number or email"') + '</div>' +
      '<div><button type="submit">Filter</button></div></form>' +
      '<p class="muted" style="margin-bottom:8px">' + list.length + ' member(s)</p>' + table(['ID', 'Name', 'Type', 'Faculty no.', 'Library account', 'Books now'], rows, 'No members found.') + '</div>';
  };

  pages.member = function (app, memberId) {
    var r = LMS.Members.record(app.user, memberId);
    if (app.user.role !== 'staff') return pages.account(app);
    var m = r.member;
    var loanRows = r.currentLoans.map(function (l) {
      return '<tr><td><a href="#book-' + h(l.bookId) + '">' + h(l.title) + '</a></td><td>' + h(l.copyNo) + '</td><td>' + h(l.issueDate) + '</td><td>' + h(l.dueDate) + '</td><td>' +
        (l.overdue ? status('OVERDUE') + ' ' + l.daysLate + ' days' : 'On time') + '</td><td><button class="small secondary" data-action="return-copy" data-id="' + h(l.copyNo) + '">Return</button></td></tr>';
    });
    var histRows = r.history.map(function (l) {
      return '<tr><td>' + h(l.title) + '</td><td>' + h(l.copyNo) + '</td><td>' + h(l.issueDate) + '</td><td>' + h(l.dueDate) + '</td><td>' + h(l.returnDate) +
        (l.returnDate > l.dueDate ? ' <span class="muted">(late)</span>' : '') + '</td></tr>';
    });
    var resRows = r.reservations.map(function (x) {
      return '<tr><td>' + h(x.id) + '</td><td>' + h(x.title) + '</td><td>' + h(x.requested) + '</td><td>' +
        (x.status === 'READY' ? status('READY') + ' copy ' + h(x.copyNo) + ' until ' + h(x.holdUntil) : 'Position ' + x.position) + '</td></tr>';
    });

    var html = '<p><a href="#members">&larr; All members</a></p>' +
      '<div class="banner">' + avatar(m.name, 'lg') + '<div><h1>' + h(m.name) + '</h1><p>' + h(m.type) + ' &middot; ' + h(m.facultyNo) + ' &middot; ' +
      (m.activated ? 'library account active' : 'library account not activated') + '</p></div>' +
      '<div class="banner-stats"><div><b>' + r.currentLoans.length + '</b><span>on loan</span></div><div><b>' + r.currentLoans.filter(function (l) { return l.overdue; }).length +
      '</b><span>overdue</span></div><div><b>' + r.history.length + '</b><span>returned</span></div></div></div>' +
      '<div class="columns"><div class="box"><h2>Member details</h2><p>' +
      '<b>Member ID:</b> ' + h(m.id) + '<br><b>Type:</b> ' + h(m.type) + '<br><b>Faculty / institutional no.:</b> ' + h(m.facultyNo) +
      '<br><b>National ID:</b> ' + h(m.nationalId) + '<br><b>Email:</b> ' + h(m.email) + '<br><b>Phone:</b> ' + h(m.phone) +
      '<br><b>University status:</b> ' + (m.universityActive ? 'active' : '<b style="color:#B42318">inactive</b>') +
      '<br><b>Library account:</b> ' + (m.activated ? 'activated' : 'not activated') + '<br><b>Registered:</b> ' + h(m.registered) +
      '<br><b>Loan rule:</b> up to ' + r.maxLoans + ' books, ' + r.loanDays + ' days</p></div>';

    if (!m.activated) {
      html += '<div class="box"><h2>Activate library account</h2><form id="activate-form" data-id="' + h(m.id) + '">' +
        (LMS.Store.idCheckRequired() ? '<p>Compare the photo on the official ID card with the person and check the faculty number on the student document.</p>' +
        '<label class="checkbox"><input type="checkbox" id="act-checked"> ID card photo and faculty number checked</label>' : '') +
        '<p>' + field('act-password', 'First password for the member', '') + '</p><button type="submit">Activate account</button></form></div>';
    } else {
      html += '<div class="box"><h2>Issue a book to this member</h2><form id="issue-form" data-member="' + h(m.facultyNo) + '">' +
        '<p>' + field('issue-copy', 'Copy number', '', 'text', 'placeholder="e.g. C-301"') + '</p>' +
        (LMS.Store.idCheckRequired() ? '<label class="checkbox"><input type="checkbox" id="issue-checked"> Official ID card checked</label>' : '') +
        '<button type="submit">Issue loan</button></form></div>';
    }
    html += '</div>' +
      '<div class="box"><h2>Books on loan now (' + r.currentLoans.length + ')</h2>' + table(['Book', 'Copy', 'Borrowed on', 'Due date', 'Status', ''], loanRows, 'No books on loan.') + '</div>' +
      '<div class="box"><h2>Reservations</h2>' + table(['ID', 'Book', 'Requested', 'Status'], resRows, 'No active reservations.') + '</div>' +
      '<div class="box"><h2>Loan history</h2>' + table(['Book', 'Copy', 'Borrowed', 'Due', 'Returned'], histRows, 'No returned books.') + '</div>' +
      '<div class="box"><h2>Edit member details</h2><form id="edit-member-form" data-id="' + h(m.id) + '">' +
      '<div class="form-row">' + field('em-name', 'Full name', m.name) + field('em-faculty', 'Faculty / institutional no.', m.facultyNo) + field('em-national', 'National ID', m.nationalId) + '</div>' +
      '<div class="form-row">' + field('em-email', 'Email', m.email, 'email') + field('em-phone', 'Phone', m.phone) +
      '<div><label for="em-uni">University status</label><select id="em-uni"><option value="1"' + (m.universityActive ? ' selected' : '') + '>Active</option><option value="0"' + (!m.universityActive ? ' selected' : '') + '>Inactive</option></select></div></div>' +
      '<button type="submit">Save changes</button></form></div>' +
      (m.activated ? '<div class="box"><h2>Reset password</h2><form id="member-password-form" data-id="' + h(m.id) + '" class="form-row">' +
        '<div>' + field('mp-password', 'New password for the member', '') + '</div><div><button type="submit">Save new password</button></div></form></div>' : '');
    return html;
  };

  // ---------------- staff: loans and returns ----------------
  pages.loans = function (app) {
    var f = app.state.loanFilter;
    var loans = LMS.Circulation.activeLoans(app.user, f.number, f.overdueOnly);
    var rows = loans.map(function (x) {
      return '<tr><td>' + memberLink(x.member) + '</td><td>' + h(x.member.facultyNo) + '</td><td>' + h(x.title) + '</td><td>' + h(x.loan.copyNo) + '</td><td>' + h(x.loan.issueDate) +
        '</td><td>' + h(x.loan.dueDate) + '</td><td>' + (x.overdue ? status('OVERDUE') + ' ' + x.daysLate + ' d' : '') + '</td><td>' +
        (x.overdue ? h(x.member.email) + '<br>' + h(x.member.phone) : '') + '</td></tr>';
    });
    var shelving = LMS.Circulation.shelvingList(app.user).map(function (x) {
      return '<tr><td>' + h(x.copy.copyNo) + '</td><td>' + h(x.title) + '</td><td>' + place(x.copy) + '</td><td><button class="small" data-action="finish-shelving" data-id="' + h(x.copy.copyNo) + '">Shelved</button></td></tr>';
    });
    return '<h1>Loans and returns</h1><div class="columns">' +
      '<div class="box"><h2>Issue a loan</h2><form id="issue-form">' +
      '<div class="form-row">' + field('issue-member', 'Faculty / institutional no.', '') + field('issue-copy', 'Copy number', '') + '</div>' +
      (LMS.Store.idCheckRequired() ? '<label class="checkbox"><input type="checkbox" id="issue-checked"> Official ID card checked</label>' : '') + '<button type="submit">Issue loan</button></form></div>' +
      '<div class="box"><h2>Return a book</h2><form id="return-form"><p>' + field('return-copy', 'Copy number', '') + '</p><button type="submit">Record return</button></form>' +
      '<p class="muted">If someone is waiting for this book, the copy is held for them automatically.</p></div></div>' +
      '<div class="box"><h2>Waiting for shelving</h2>' + table(['Copy', 'Book', 'Location', ''], shelving, 'No books waiting for shelving.') + '</div>' +
      '<div class="box"><h2>Books on loan</h2><form id="loan-filter-form" class="form-row">' +
      '<div>' + field('lf-number', 'Faculty / institutional no.', f.number || '') + '</div>' +
      '<div><label class="checkbox"><input type="checkbox" id="lf-overdue"' + (f.overdueOnly ? ' checked' : '') + '> Only overdue</label></div>' +
      '<div><button type="submit">Show</button></div></form>' +
      table(['Member', 'Faculty no.', 'Book', 'Copy', 'Borrowed', 'Due', 'Overdue', 'Contact'], rows, 'No loans match.') +
      '<p class="muted">Contact details are shown for overdue loans so staff can contact the member by phone or email.</p></div>';
  };

  // ---------------- staff: reservations ----------------
  pages.reservations = function (app) {
    var rows = LMS.Reservations.allActive(app.user).map(function (r) {
      return '<tr><td>' + h(r.id) + '</td><td><a href="#book-' + h(r.bookId) + '">' + h(r.title) + '</a></td><td>' + memberLink(r.member) + '</td><td>' + h(r.requested) + '</td><td>' +
        (r.status === 'READY' ? status('READY') + ' copy ' + h(r.copyNo) + ', until ' + h(r.holdUntil) : status('WAITING') + ' position ' + r.position) + '</td></tr>';
    });
    return '<h1>Reservations</h1><div class="box"><p class="muted">First come, first served. A returned copy is held for ' + LMS.RULES.pickupDays +
      ' days; if it is not collected, it goes to the next member.</p>' + table(['ID', 'Book', 'Member', 'Requested', 'Status'], rows, 'No active reservations.') + '</div>';
  };

  // ---------------- staff: import ----------------
  pages['import'] = function (app) {
    var s = app.state.importState, html = '<h1>Import records</h1><div class="box">' +
      '<p>Paste the CSV content exported from the existing Excel files. Rows with missing, duplicate or wrong data are not added; they are listed below for checking.</p>' +
      '<div class="form-row"><div><label for="imp-type">Type of file</label><select id="imp-type">' + ['books', 'copies', 'members'].map(function (t) {
        return '<option' + (s.type === t ? ' selected' : '') + '>' + t + '</option>'; }).join('') + '</select></div>' +
      '<div><button type="button" class="secondary" data-action="load-sample">Load example file</button></div></div>' +
      '<p class="muted">Columns: ' + h(LMS.Import.columns[s.type || 'books'].join(', ')) + '</p>' +
      '<p><label for="imp-text">CSV content</label><textarea id="imp-text">' + h(s.text || '') + '</textarea></p>' +
      '<button data-action="run-import">Import</button></div>';
    if (s.result) {
      var rows = s.result.rejected.map(function (r) { return '<tr><td>' + r.line + '</td><td>' + h(r.key) + '</td><td>' + h(r.reason) + '</td></tr>'; });
      html += '<div class="box"><h2>Result: ' + s.result.imported + ' imported, ' + s.result.rejected.length + ' rejected</h2>' + table(['Line', 'Key', 'Reason'], rows, 'All rows were imported.') + '</div>';
    }
    return html;
  };

  // ---------------- staff: activity and settings ----------------
  pages.activity = function () {
    var rows = LMS.Store.data.activity.map(function (a) {
      return '<tr><td style="white-space:nowrap">' + h(a.time) + '</td><td>' + h(a.user) + '</td><td>' + h(a.action) + '</td><td>' + h(a.details) + '</td></tr>';
    });
    return '<h1>Activity log</h1><div class="box">' + table(['Time', 'User', 'Action', 'Details'], rows, 'No activity yet.') + '</div>';
  };

  pages.staff = function (app) {
    var list = LMS.Staff.list(app.user);
    var rows = list.map(function (s) {
      return '<tr><td>' + h(s.username) + '</td><td>' + h(s.name) + '</td><td>' + h(s.added) + '</td><td>' +
        (s.username === app.user.id ? '<span class="muted">you</span>' : '<button class="small secondary" data-action="remove-staff" data-id="' + h(s.username) + '">Remove</button>') + '</td></tr>';
    });
    return '<h1>Staff accounts</h1><div class="box">' + table(['Username', 'Name', 'Added', ''], rows) + '</div>' +
      '<div class="columns"><div class="box"><h2>Add a staff member</h2><form id="add-staff-form">' +
      '<p>' + field('ns-name', 'Full name', '') + '</p><p>' + field('ns-username', 'Username', '', 'text', 'autocomplete="off"') + '</p>' +
      '<p>' + field('ns-password', 'Password (at least 6 characters)', '', 'password', 'autocomplete="new-password"') + '</p>' +
      '<button type="submit">Add staff member</button></form></div>' +
      '<div class="box"><h2>Change a password</h2><form id="staff-password-form">' +
      '<p><label for="sp-user">Account</label><select id="sp-user">' + list.map(function (s) {
        return '<option value="' + h(s.username) + '"' + (s.username === app.user.id ? ' selected' : '') + '>' + h(s.username) + ' (' + h(s.name) + ')</option>'; }).join('') + '</select></p>' +
      '<p>' + field('sp-password', 'New password', '', 'password', 'autocomplete="new-password"') + '</p>' +
      '<button type="submit">Change password</button></form></div></div>';
  };

  pages.settings = function () {
    var S = LMS.Store;
    var idOn = S.idCheckRequired();
    return '<h1>Settings</h1><div class="box"><h2>ID card check</h2>' +
      '<p>When this is on, staff must tick that the ID card was checked before activating an account and before every loan (Lab 3 BR-04, BR-05).</p>' +
      '<p>Status: <b>' + (idOn ? 'ON' : 'OFF') + '</b></p>' +
      '<button class="' + (idOn ? 'secondary' : '') + '" data-action="toggle-id-check">' + (idOn ? 'Turn ID check off' : 'Turn ID check on') + '</button></div>' +
      '<div class="box"><h2>Test date</h2>' +
      '<p>For testing, the system can use another date instead of today. This is useful to check overdue books and expired reservation holds.</p>' +
      '<form id="date-form" class="form-row"><div>' + field('set-date', 'Use this date (empty = real date)', S.data.settings.dateOverride, 'date') + '</div>' +
      '<div><button type="submit">Save date</button></div></form><p class="muted">Date in use: ' + h(S.today()) + '</p></div>' +
      '<div class="box"><h2>Sample data</h2><p>Delete all changes and load the original sample data again.</p>' +
      '<button class="danger" data-action="reset-data">Reset sample data</button></div>' +
      '<div class="box"><h2>Automated tests</h2><p>The test page runs the Lab 5 test cases (TC-01 to TC-07) and checks for the other requirements on a separate copy of the data.</p>' +
      '<a class="button secondary" href="tests/tests.html">Open test page</a></div>';
  };

  return { pages: pages, h: h, icon: icon, avatar: avatar };
})();
