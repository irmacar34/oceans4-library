// sampledata.js
// Fictitious sample records for the prototype (Lab 3 BR-08: no real personal data).
// Dates are created relative to "today" so there are always current and overdue loans.

LMS.createSampleData = function (today) {
  var D = LMS.Dates;
  var day = function (n) { return D.addDays(today, n); };

  var books = [
    ['BK-101', 'Ocean Systems', 'K. Marlow', '978-1-4028-1010-1', 'Marine Science', 2021, 'Oceanic Press'],
    ['BK-202', 'Deep Sea Ecology', 'R. Tanaka', '978-1-4028-2020-2', 'Marine Science', 2019, 'Oceanic Press'],
    ['BK-203', 'Coastal Geography', 'M. Ferreira', '978-1-4028-2030-3', 'Marine Science', 2018, 'Blue Line'],
    ['BK-303', 'Introduction to Software Engineering', 'L. Brandt', '978-0-3216-3030-3', 'Computer Science', 2022, 'Northgate'],
    ['BK-304', 'Database Systems Fundamentals', 'P. Okafor', '978-0-3216-3040-4', 'Computer Science', 2020, 'Northgate'],
    ['BK-305', 'Requirements Engineering in Practice', 'S. Ivers', '978-0-3216-3050-5', 'Computer Science', 2023, 'Northgate'],
    ['BK-306', 'Web Development with JavaScript', 'D. Moreno', '978-0-3216-3060-6', 'Computer Science', 2024, 'Codeworks'],
    ['BK-307', 'Computer Networks', 'H. Lindqvist', '978-0-3216-3070-7', 'Computer Science', 2019, 'Codeworks'],
    ['BK-308', 'Operating Systems Concepts', 'J. Rao', '978-0-3216-3080-8', 'Computer Science', 2021, 'Codeworks'],
    ['BK-406', 'Modern Bulgarian History', 'V. Dimitrova', '978-9-5440-4060-6', 'History', 2018, 'Balkan House'],
    ['BK-407', 'Ottoman Trade Routes', 'H. Yilmaz', '978-9-7551-4070-7', 'History', 2017, 'Balkan House'],
    ['BK-408', 'Europe in the 20th Century', 'A. Becker', '978-9-7551-4080-8', 'History', 2016, 'Meridian'],
    ['BK-508', 'Linear Algebra Essentials', 'T. Novak', '978-1-1185-5080-8', 'Mathematics', 2021, 'Axiom'],
    ['BK-509', 'Probability for Engineers', 'A. Haddad', '978-1-1185-5090-9', 'Mathematics', 2016, 'Axiom'],
    ['BK-510', 'Discrete Mathematics', 'C. Wright', '978-1-1185-5100-1', 'Mathematics', 2020, 'Axiom'],
    ['BK-610', 'Organic Chemistry Basics', 'C. Moreau', '978-0-1393-6100-1', 'Chemistry', 2020, 'Lab Books'],
    ['BK-611', 'General Physics I', 'E. Sato', '978-0-1393-6110-2', 'Physics', 2019, 'Lab Books'],
    ['BK-711', 'Academic Writing Guide', 'J. Ellis', '978-0-1940-7110-2', 'Languages', 2022, 'Campus Press'],
    ['BK-712', 'Turkish for Beginners', 'Z. Aydin', '978-0-1940-7120-3', 'Languages', 2019, 'Campus Press'],
    ['BK-713', 'Business English', 'R. Collins', '978-0-1940-7130-4', 'Languages', 2021, 'Campus Press'],
    ['BK-801', 'Principles of Economics', 'G. Petrova', '978-0-5210-8010-5', 'Economics', 2020, 'Meridian'],
    ['BK-802', 'Introduction to Marketing', 'N. Shah', '978-0-5210-8020-6', 'Economics', 2022, 'Meridian']
  ].map(function (b) {
    return { id: b[0], title: b[1], author: b[2], isbn: b[3], category: b[4], year: b[5], publisher: b[6] };
  });

  var copyRows = [
    ['C-101', 'BK-101', 'ON_SHELF', 2, 'B', 14, '03'], ['C-102', 'BK-101', 'ON_LOAN', 2, 'B', 14, '04'], ['C-103', 'BK-101', 'ON_SHELF', 2, 'B', 15, '01'],
    ['C-201', 'BK-202', 'ON_LOAN', 2, 'B', 16, '01'], ['C-202', 'BK-202', 'ON_LOAN', 2, 'B', 16, '02'],
    ['C-231', 'BK-203', 'ON_SHELF', 2, 'B', 17, '01'],
    ['C-301', 'BK-303', 'ON_SHELF', 3, 'A', 2, '01'], ['C-302', 'BK-303', 'ON_LOAN', 3, 'A', 2, '02'], ['C-303', 'BK-303', 'BEING_SHELVED', 3, 'A', 2, '03'],
    ['C-341', 'BK-304', 'ON_SHELF', 3, 'A', 4, '01'], ['C-342', 'BK-304', 'DAMAGED', 3, 'A', 4, '02'],
    ['C-351', 'BK-305', 'ON_SHELF', 3, 'A', 5, '01'], ['C-352', 'BK-305', 'ON_SHELF', 3, 'A', 5, '02'],
    ['C-361', 'BK-306', 'ON_LOAN', 3, 'A', 6, '01'], ['C-362', 'BK-306', 'ON_SHELF', 3, 'A', 6, '02'],
    ['C-371', 'BK-307', 'ON_SHELF', 3, 'A', 7, '01'], ['C-381', 'BK-308', 'ON_SHELF', 3, 'A', 8, '01'],
    ['C-461', 'BK-406', 'ON_SHELF', 1, 'D', 8, '02'], ['C-471', 'BK-407', 'LOST', 1, 'D', 9, '01'], ['C-472', 'BK-407', 'ON_SHELF', 1, 'D', 9, '02'],
    ['C-481', 'BK-408', 'ON_SHELF', 1, 'D', 10, '01'],
    ['C-581', 'BK-508', 'ON_SHELF', 4, 'C', 1, '05'], ['C-582', 'BK-508', 'ON_LOAN', 4, 'C', 1, '06'],
    ['C-591', 'BK-509', 'ON_SHELF', 4, 'C', 2, '01'], ['C-5101', 'BK-510', 'ON_SHELF', 4, 'C', 3, '01'],
    ['C-611', 'BK-610', 'ON_LOAN', 4, 'E', 6, '01'], ['C-612', 'BK-610', 'ON_SHELF', 4, 'E', 6, '02'],
    ['C-6111', 'BK-611', 'ON_SHELF', 4, 'E', 7, '01'],
    ['C-711', 'BK-711', 'ON_SHELF', 1, 'F', 3, '02'], ['C-721', 'BK-712', 'ON_SHELF', 1, 'F', 4, '01'], ['C-722', 'BK-712', 'WITHDRAWN', 1, 'F', 4, '02'],
    ['C-731', 'BK-713', 'ON_SHELF', 1, 'F', 5, '01'],
    ['C-801', 'BK-801', 'ON_SHELF', 1, 'G', 1, '01'], ['C-802', 'BK-801', 'ON_SHELF', 1, 'G', 1, '02'], ['C-811', 'BK-802', 'ON_SHELF', 1, 'G', 2, '01']
  ];
  var copies = copyRows.map(function (c) {
    return { copyNo: c[0], bookId: c[1], status: c[2], floor: String(c[3]), section: c[4], shelf: String(c[5]), location: c[6] };
  });

  var member = function (id, name, type, num, nat, email, phone, uni, act) {
    return { id: id, name: name, type: type, facultyNo: num, nationalId: nat, email: email, phone: phone,
      universityActive: uni, activated: act, password: '1234', registered: day(-60) };
  };
  var members = [
    member('M-001', 'Elif Demir', 'student', '273500101', '9901010011', 'elif.demir@uni.example', '+359 88 000 0101', true, true),
    member('M-002', 'Martin Petrov', 'student', '273500102', '9902020022', 'martin.petrov@uni.example', '+359 88 000 0102', true, true),
    member('M-003', 'Ayse Kaya', 'student', '273500103', '9903030033', 'ayse.kaya@uni.example', '+359 88 000 0103', true, true),
    member('M-004', 'Georgi Ivanov', 'student', '273500104', '9904040044', 'georgi.ivanov@uni.example', '+359 88 000 0104', true, false),
    member('M-005', 'Deniz Arslan', 'student', '273500105', '9905050055', 'deniz.arslan@uni.example', '+359 88 000 0105', false, false),
    member('M-006', 'Stefan Nikolov', 'student', '273500106', '9906060066', 'stefan.nikolov@uni.example', '+359 88 000 0106', true, true),
    member('M-007', 'Zeynep Celik', 'student', '273500107', '9907070077', 'zeynep.celik@uni.example', '+359 88 000 0107', true, true),
    member('M-008', 'Viktoria Hristova', 'student', '273500108', '9908080088', 'viktoria.h@uni.example', '+359 88 000 0108', true, true),
    member('A-001', 'Dr. Maria Stoyanova', 'academic', 'AC-4401', '7506060066', 'm.stoyanova@uni.example', '+359 88 000 0201', true, true),
    member('A-002', 'Assoc. Prof. Emre Yildiz', 'academic', 'AC-4402', '8003030099', 'e.yildiz@uni.example', '+359 88 000 0202', true, true)
  ];
  members[3].password = '';
  members[4].password = '';

  var loan = function (id, copyNo, memberId, issued, due, returned) {
    return { id: id, copyNo: copyNo, memberId: memberId, issueDate: issued, dueDate: due, returnDate: returned || null, issuedBy: 'staff' };
  };
  var loans = [
    loan('L-1', 'C-581', 'M-001', day(-45), day(-31), day(-33)),
    loan('L-2', 'C-711', 'M-003', day(-40), day(-26), day(-27)),
    loan('L-3', 'C-461', 'M-002', day(-35), day(-21), day(-18)),
    loan('L-4', 'C-102', 'A-001', day(-18), day(10)),
    loan('L-5', 'C-201', 'A-001', day(-26), day(2)),
    loan('L-6', 'C-202', 'M-007', day(-5), day(9)),
    loan('L-7', 'C-302', 'M-002', day(-19), day(-5)),
    loan('L-8', 'C-361', 'M-001', day(-3), day(11)),
    loan('L-9', 'C-582', 'M-008', day(-10), day(4)),
    loan('L-10', 'C-611', 'M-006', day(-30), day(-16))
  ];

  var reservations = [
    { id: 'RSV-001', bookId: 'BK-202', memberId: 'M-001', requested: day(-1) + ' 09:30', order: 1, status: 'WAITING', copyNo: null, holdUntil: null },
    { id: 'RSV-002', bookId: 'BK-202', memberId: 'M-002', requested: day(-1) + ' 11:15', order: 2, status: 'WAITING', copyNo: null, holdUntil: null }
  ];

  var data = {
    version: 2,
    settings: { dateOverride: '', requireIdCheck: true },
    counters: { 'BK': 900, 'C': 900, 'M': 8, 'A': 2, 'L': 10, 'RSV': 2, 'order': 2 },
    staff: [{ username: 'staff', password: 'admin123', name: 'Nadia Koleva', added: day(-60) }],
    books: books,
    copies: copies,
    members: members,
    loans: loans,
    reservations: reservations,
    activity: []
  };
  return LMS.mergeExtraData(data, today);
};
