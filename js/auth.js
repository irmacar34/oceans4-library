// auth.js
// Login and permission checks. Every protected function in the other modules
// receives the logged-in user and calls one of the require* functions first.
// The member id always comes from the session, never from a form or URL (NFR-05).

LMS.Auth = {
  login: function (username, password) {
    var Store = LMS.Store;
    username = String(username || '').trim();

    var staff = Store.data.staff.find(function (s) { return s.username === username.toLowerCase(); });
    if (staff) {
      if (staff.password !== password) throw LMS.AppError(401, 'Wrong username or password.');
      return { role: 'staff', id: staff.username, name: staff.name };
    }

    var m = Store.data.members.find(function (x) {
      return x.facultyNo.toUpperCase() === username.toUpperCase() || x.id === username.toUpperCase();
    });
    if (!m || !m.password || m.password !== password) {
      if (m && !m.activated) throw LMS.AppError(403, 'Your library account is not activated yet. Please visit the library desk with your ID card.');
      throw LMS.AppError(401, 'Wrong username or password.');
    }
    if (!m.universityActive) throw LMS.AppError(403, 'Your university status is inactive. Please contact the library.');
    if (!m.activated) throw LMS.AppError(403, 'Your library account is not activated yet.');
    return { role: 'member', id: m.id, name: m.name };
  },

  requireStaff: function (user) {
    if (!user || user.role !== 'staff') throw LMS.AppError(403, 'Only library staff can do this.');
  },

  requireMember: function (user) {
    if (!user || user.role !== 'member') throw LMS.AppError(401, 'Please log in as a library member.');
    var m = LMS.Store.member(user.id);
    if (!m || !m.activated || !m.universityActive) throw LMS.AppError(403, 'Your account is not active.');
    return m;
  }
};
