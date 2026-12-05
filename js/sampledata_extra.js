// sampledata_extra.js
// More fictitious records so the library feels realistic: 78 more books (100 in total),
// about 120 more copies, 190 more members (200 in total), loans, history and a few reservations.
// A fixed random seed is used, so the data is the same on every computer.

LMS.extraSampleData = function (today) {
  var D = LMS.Dates;
  var day = function (n) { return D.addDays(today, n); };
  var seed = 20261205;
  function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
  function pick(list) { return list[Math.floor(rnd() * list.length)]; }
  function between(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }

  var catalogue = {
    'Marine Science': ['Tides and Ocean Currents', 'Marine Biology Today', 'Fisheries and Aquaculture', 'Climate and the Oceans', 'Underwater Archaeology', 'Plankton: Small Life, Big Role'],
    'Computer Science': ['Algorithms Step by Step', 'Data Structures in Java', 'Python for Beginners', 'Software Testing in Practice', 'Human-Computer Interaction', 'Artificial Intelligence Basics', 'Computer Security Essentials', 'Mobile App Development', 'Cloud Computing Explained', 'Modeling with UML'],
    'History': ['The Roman Empire', 'Byzantium: A Short History', 'The Balkans 1800–1914', 'World War I: Causes and Effects', 'The Silk Road', 'Medieval Europe', 'The Cold War Years'],
    'Mathematics': ['Calculus I', 'Calculus II', 'Statistics for Social Sciences', 'Numerical Methods', 'Graph Theory Introduction', 'Mathematical Logic', 'Applied Linear Models'],
    'Chemistry': ['Inorganic Chemistry', 'Analytical Chemistry Lab Manual', 'Physical Chemistry Basics', 'Biochemistry Essentials'],
    'Physics': ['General Physics II', 'Electricity and Magnetism', 'Modern Physics', 'Thermodynamics Made Simple', 'Optics and Waves'],
    'Languages': ['Bulgarian for Foreigners', 'German A1–A2 Course', 'Spanish Grammar Workbook', 'French for Travelers', 'English Pronunciation Practice', 'Academic Vocabulary Builder'],
    'Economics': ['Microeconomics', 'Macroeconomics', 'Accounting Basics', 'Business Statistics', 'International Trade', 'Entrepreneurship Handbook'],
    'Biology': ['Cell Biology', 'Genetics: An Introduction', 'Human Anatomy Atlas', 'Ecology and Environment', 'Microbiology Basics', 'Evolution Explained'],
    'Literature': ['Modern Short Stories', 'Introduction to Poetry', 'The European Novel of the 19th Century', 'Bulgarian Literature Anthology', 'Turkish Literature: A Survey', 'Shakespeare for Students', 'Creative Writing Workshop', 'Literary Theory Basics'],
    'Psychology': ['Introduction to Psychology', 'Developmental Psychology', 'Social Psychology', 'Research Methods in Psychology', 'Cognitive Psychology'],
    'Engineering': ['Engineering Drawing', 'Electrical Circuits', 'Mechanics of Materials', 'Control Systems Basics', 'Project Management for Engineers'],
    'Law': ['Introduction to Law', 'European Union Law', 'Contract Law Basics']
  };
  var place = { 'Marine Science': [2, 'B'], 'Computer Science': [3, 'A'], 'History': [1, 'D'], 'Mathematics': [4, 'C'], 'Chemistry': [4, 'E'],
    'Physics': [4, 'E'], 'Languages': [1, 'F'], 'Economics': [1, 'G'], 'Biology': [2, 'C'], 'Literature': [1, 'H'], 'Psychology': [2, 'D'],
    'Engineering': [3, 'B'], 'Law': [1, 'J'] };
  var publishers = ['Campus Press', 'Northgate', 'Meridian', 'Axiom', 'Lab Books', 'Blue Line', 'Balkan House', 'Codeworks', 'Oceanic Press', 'Riverside Academic'];
  var initials = 'ABCDEGHIJKLMNPRSTVZ'.split('');
  var surnames = ['Petrova', 'Ivanov', 'Yildiz', 'Demir', 'Novak', 'Kowalski', 'Moreau', 'Fischer', 'Rossi', 'Haddad', 'Lindqvist', 'Okafor', 'Sato', 'Brandt',
    'Georgiev', 'Kaya', 'Celik', 'Dimitrov', 'Stoyanov', 'Arslan', 'Popescu', 'Horvat', 'Weber', 'Costa', 'Nielsen', 'Marin', 'Vasileva', 'Aydin'];

  var books = [], copies = [], shelfCount = {};
  var bookNo = 1001, copyNo = 1001;
  Object.keys(catalogue).forEach(function (cat) {
    catalogue[cat].forEach(function (title) {
      var id = 'BK-' + bookNo;
      var isbn = '978-' + between(1, 9) + '-' + between(1000, 9999) + '-' + String(bookNo).padStart(4, '0') + '-' + between(0, 9);
      books.push({ id: id, title: title, author: pick(initials) + '. ' + pick(surnames), isbn: isbn, category: cat,
        year: between(2008, 2024), publisher: pick(publishers) });
      var n = rnd() < 0.45 ? 1 : (rnd() < 0.75 ? 2 : 3);
      for (var i = 0; i < n; i++) {
        shelfCount[cat] = (shelfCount[cat] || 0) + 1;
        var k = shelfCount[cat];
        var status = rnd() < 0.05 ? pick(['DAMAGED', 'LOST', 'BEING_SHELVED']) : 'ON_SHELF';
        copies.push({ copyNo: 'C-' + copyNo, bookId: id, status: status, floor: String(place[cat][0]), section: place[cat][1],
          shelf: String(20 + Math.floor(k / 6)), location: String(k % 6 + 1).padStart(2, '0') });
        copyNo++;
      }
      bookNo++;
    });
  });

  var first = ['Aleksandar', 'Maria', 'Elena', 'Ivan', 'Georgi', 'Nikolay', 'Petya', 'Yana', 'Dimitar', 'Kalina', 'Viktor', 'Teodora', 'Boris', 'Simona',
    'Emre', 'Zeynep', 'Mert', 'Selin', 'Burak', 'Ece', 'Can', 'Elif', 'Deniz', 'Ayse', 'Lukas', 'Sofia', 'Mateo', 'Anna', 'Jonas', 'Clara', 'Andrei', 'Ioana'];
  var last = ['Ivanova', 'Petrov', 'Georgieva', 'Dimitrov', 'Nikolova', 'Kolev', 'Stoyanova', 'Hristov', 'Todorova', 'Angelov', 'Yilmaz', 'Sahin',
    'Ozturk', 'Koc', 'Aksoy', 'Polat', 'Erdem', 'Muller', 'Schmidt', 'Garcia', 'Lopez', 'Popa', 'Ionescu', 'Novakova', 'Marinova', 'Vasilev'];
  var members = [], used = {};
  for (var s = 0; s < 190; s++) {
    var academic = s >= 180;
    var name;
    do { name = (academic ? pick(['Dr. ', 'Prof. ', 'Assoc. Prof. ']) : '') + pick(first) + ' ' + pick(last); } while (used[name]);
    used[name] = true;
    var num = academic ? 'AC-' + (4500 + s - 179) : String(273500300 + s);
    var id = academic ? 'A-' + (301 + s - 180) : 'M-' + (301 + s);
    var mail = name.replace(/^(Dr\.|Prof\.|Assoc\. Prof\.) /, '').toLowerCase().replace(/ /g, '.') + (academic ? '' : s) + '@uni.example';
    var active = rnd() > 0.04;
    members.push({ id: id, name: name, type: academic ? 'academic' : 'student', facultyNo: num,
      nationalId: String(9800000000 + s * 7919), email: mail, phone: '+359 88 1' + String(s).padStart(2, '0') + ' ' + between(1000, 9999),
      universityActive: active, activated: active && rnd() > 0.08, password: '1234', registered: day(-between(20, 400)) });
  }
  members.forEach(function (m) { if (!m.activated) m.password = ''; });

  // loans: some current (a few overdue) and some already returned
  var loans = [], loanNo = 101;
  var borrowers = members.filter(function (m) { return m.activated; });
  var shelfCopies = copies.filter(function (c) { return c.status === 'ON_SHELF'; });
  for (var h = 0; h < 70; h++) {   // history
    var c = pick(shelfCopies), m = pick(borrowers), start = -between(25, 200), len = m.type === 'academic' ? 28 : 14;
    var late = rnd() < 0.15 ? between(1, 6) : -between(0, 6);
    loans.push({ id: 'L-' + loanNo++, copyNo: c.copyNo, memberId: m.id, issueDate: day(start), dueDate: day(start + len),
      returnDate: day(start + len + late), issuedBy: 'staff' });
  }
  var lent = {};
  for (var a = 0; a < 45; a++) {   // current loans
    var copy = pick(shelfCopies);
    if (lent[copy.copyNo]) continue;
    lent[copy.copyNo] = true;
    var who = pick(borrowers), length = who.type === 'academic' ? 28 : 14;
    var issued = -between(1, length + (rnd() < 0.2 ? 12 : 0));
    copy.status = 'ON_LOAN';
    loans.push({ id: 'L-' + loanNo++, copyNo: copy.copyNo, memberId: who.id, issueDate: day(issued), dueDate: day(issued + length),
      returnDate: null, issuedBy: 'staff' });
  }

  // reservations on books where no copy is on the shelf
  var reservations = [], rsvNo = 101, order = 100;
  books.forEach(function (b) {
    var cs = copies.filter(function (c) { return c.bookId === b.id; });
    if (cs.some(function (c) { return c.status === 'ON_SHELF'; })) return;
    var onLoan = cs.filter(function (c) { return c.status === 'ON_LOAN'; });
    if (!onLoan.length || reservations.length >= 6) return;
    var holders = loans.filter(function (l) { return !l.returnDate && onLoan.some(function (c) { return c.copyNo === l.copyNo; }); })
      .map(function (l) { return l.memberId; });
    var waiting = between(1, 2);
    for (var w = 0; w < waiting; w++) {
      var r = pick(borrowers);
      if (holders.indexOf(r.id) !== -1 || reservations.some(function (x) { return x.bookId === b.id && x.memberId === r.id; })) continue;
      reservations.push({ id: 'RSV-' + rsvNo++, bookId: b.id, memberId: r.id, requested: day(-between(1, 6)) + ' ' + between(9, 17) + ':' + pick(['05', '20', '35', '50']),
        order: order++, status: 'WAITING', copyNo: null, holdUntil: null });
    }
  });
  reservations.sort(function (x, y) { return x.requested.localeCompare(y.requested); });
  reservations.forEach(function (r, i) { r.order = 100 + i; });

  return { books: books, copies: copies, members: members, loans: loans, reservations: reservations };
};

// Novels in English, Turkish and Bulgarian (real titles and authors, fictitious ISBNs and copies)
LMS.novelSampleData = function (today) {
  var day = function (n) { return LMS.Dates.addDays(today, n); };
  var list = [
    ['Kürk Mantolu Madonna', 'Sabahattin Ali', 1943, 'Turkish'], ['Kuyucaklı Yusuf', 'Sabahattin Ali', 1937, 'Turkish'],
    ['İnce Memed', 'Yaşar Kemal', 1955, 'Turkish'], ['Saatleri Ayarlama Enstitüsü', 'Ahmet Hamdi Tanpınar', 1961, 'Turkish'],
    ['Huzur', 'Ahmet Hamdi Tanpınar', 1949, 'Turkish'], ['Çalıkuşu', 'Reşat Nuri Güntekin', 1922, 'Turkish'],
    ['Aşk-ı Memnu', 'Halit Ziya Uşaklıgil', 1900, 'Turkish'], ['Sinekli Bakkal', 'Halide Edib Adıvar', 1936, 'Turkish'],
    ['Yaban', 'Yakup Kadri Karaosmanoğlu', 1932, 'Turkish'], ['Tutunamayanlar', 'Oğuz Atay', 1972, 'Turkish'],
    ['Benim Adım Kırmızı', 'Orhan Pamuk', 1998, 'Turkish'], ['Masumiyet Müzesi', 'Orhan Pamuk', 2008, 'Turkish'],
    ['Pride and Prejudice', 'Jane Austen', 1813, 'English'], ['Crime and Punishment', 'Fyodor Dostoevsky', 1866, 'English'],
    ['Nineteen Eighty-Four', 'George Orwell', 1949, 'English'], ['Jane Eyre', 'Charlotte Brontë', 1847, 'English'],
    ['The Great Gatsby', 'F. Scott Fitzgerald', 1925, 'English'], ['Anna Karenina', 'Leo Tolstoy', 1878, 'English'],
    ['Под игото', 'Иван Вазов', 1894, 'Bulgarian'], ['Тютюн', 'Димитър Димов', 1951, 'Bulgarian']
  ];
  var books = [], copies = [], n = 1;
  list.forEach(function (x, i) {
    var id = 'BK-' + (1201 + i);
    books.push({ id: id, title: x[0], author: x[1], isbn: '978-6-0500-' + String(1201 + i) + '-' + (i % 10), category: 'Novels',
      year: x[2], publisher: x[3] === 'Turkish' ? 'Kitap Evi' : (x[3] === 'Bulgarian' ? 'Balkan House' : 'Classic Books'), language: x[3] });
    var count = i % 3 === 0 ? 2 : (i % 5 === 0 ? 3 : 1);
    for (var k = 0; k < count; k++) {
      copies.push({ copyNo: 'C-' + (1301 + copies.length), bookId: id, status: 'ON_SHELF', floor: '1', section: 'K',
        shelf: String(1 + Math.floor(n / 6)), location: String(n % 6 + 1).padStart(2, '0') });
      n++;
    }
  });
  // a few novels are on loan right now
  var loans = [];
  var readers = LMS.extraSampleData(today).members.filter(function (m) { return m.activated && m.type === 'student'; });
  [['C-1301', readers[3].id, -4], ['C-1305', readers[12].id, -9], ['C-1311', readers[25].id, -16], ['C-1320', readers[40].id, -2]].forEach(function (x, i) {
    var c = copies.find(function (cc) { return cc.copyNo === x[0]; });
    if (!c) return;
    c.status = 'ON_LOAN';
    loans.push({ id: 'L-' + (301 + i), copyNo: x[0], memberId: x[1], issueDate: day(x[2]), dueDate: day(x[2] + 14), returnDate: null, issuedBy: 'staff' });
  });
  return { books: books, copies: copies, members: [], loans: loans, reservations: [] };
};

// Adds the extra records to existing data (used for new data and to update older saved data).
// Records whose ID, number or ISBN already exists are skipped, so nothing the user added is lost.
LMS.mergeExtraData = function (data, today) {
  mergeSet(data, LMS.extraSampleData(today));
  mergeSet(data, LMS.novelSampleData(today));
  data.version = 4;
  return data;
};

function mergeSet(data, extra) {
  var has = function (list, key, value) { return list.some(function (x) { return String(x[key]).toUpperCase() === String(value).toUpperCase(); }); };
  var digits = function (s) { return String(s || '').replace(/[^0-9Xx]/g, ''); };
  var skippedBooks = {}, skippedCopies = {}, skippedMembers = {};
  extra.books.forEach(function (b) {
    if (has(data.books, 'id', b.id) || data.books.some(function (x) { return digits(x.isbn) === digits(b.isbn); })) skippedBooks[b.id] = true;
    else data.books.push(b);
  });
  extra.copies.forEach(function (c) {
    if (skippedBooks[c.bookId] || has(data.copies, 'copyNo', c.copyNo)) skippedCopies[c.copyNo] = true;
    else data.copies.push(c);
  });
  extra.members.forEach(function (m) {
    if (has(data.members, 'id', m.id) || has(data.members, 'facultyNo', m.facultyNo) || has(data.members, 'nationalId', m.nationalId)) skippedMembers[m.id] = true;
    else data.members.push(m);
  });
  extra.loans.forEach(function (l) {
    if (skippedCopies[l.copyNo]) return;
    if (skippedMembers[l.memberId] || has(data.loans, 'id', l.id)) {
      // the copy was added but its loan can't be: put the copy back on the shelf
      var c = data.copies.find(function (x) { return x.copyNo === l.copyNo; });
      if (c && !l.returnDate) c.status = 'ON_SHELF';
      return;
    }
    data.loans.push(l);
  });
  var order = data.counters.order || 0;
  extra.reservations.forEach(function (r) {
    if (skippedBooks[r.bookId] || skippedMembers[r.memberId] || has(data.reservations, 'id', r.id)) return;
    order += 1; r.order = order;
    data.reservations.push(r);
  });
  data.counters.order = order;
}
