// staff.js
// Staff accounts: list, add, change password, remove.
// Only a logged-in staff member can manage staff accounts.

LMS.Staff = {
  list: function (user) {
    LMS.Auth.requireStaff(user);
    return LMS.Store.data.staff.map(function (s) { return { username: s.username, name: s.name, added: s.added || '' }; });
  },

  add: function (user, data) {
    LMS.Auth.requireStaff(user);
    var username = String(data.username || '').trim().toLowerCase();
    if (!username || !data.name || !data.password) throw LMS.AppError(400, 'Name, username and password are required.');
    if (!/^[a-z0-9._]{3,20}$/.test(username)) throw LMS.AppError(400, 'Username: 3-20 characters, only letters, numbers, dot or underscore.');
    if (String(data.password).length < 6) throw LMS.AppError(400, 'Password must have at least 6 characters.');
    var Store = LMS.Store;
    var taken = Store.data.staff.some(function (s) { return s.username === username; }) ||
      Store.data.members.some(function (m) { return m.facultyNo.toLowerCase() === username || m.id.toLowerCase() === username; });
    if (taken) throw LMS.AppError(409, 'This username is already used.');
    var s = { username: username, name: data.name.trim(), password: String(data.password), added: Store.today() };
    Store.data.staff.push(s);
    Store.log(user.id, 'Staff account added', username);
    Store.save();
    return { username: s.username, name: s.name };
  },

  changePassword: function (user, username, newPassword) {
    LMS.Auth.requireStaff(user);
    var s = LMS.Store.data.staff.find(function (x) { return x.username === username; });
    if (!s) throw LMS.AppError(404, 'Staff account not found.');
    if (String(newPassword || '').length < 6) throw LMS.AppError(400, 'Password must have at least 6 characters.');
    s.password = String(newPassword);
    LMS.Store.log(user.id, 'Staff password changed', username);
    LMS.Store.save();
  },

  remove: function (user, username) {
    LMS.Auth.requireStaff(user);
    var list = LMS.Store.data.staff;
    if (username === user.id) throw LMS.AppError(409, 'You cannot remove your own account.');
    if (list.length <= 1) throw LMS.AppError(409, 'At least one staff account must remain.');
    if (!list.some(function (s) { return s.username === username; })) throw LMS.AppError(404, 'Staff account not found.');
    LMS.Store.data.staff = list.filter(function (s) { return s.username !== username; });
    LMS.Store.log(user.id, 'Staff account removed', username);
    LMS.Store.save();
  }
};

// staff can set a new password for a member who forgot it
LMS.Members.resetPassword = function (user, memberId, newPassword) {
  LMS.Auth.requireStaff(user);
  var m = LMS.Store.member(memberId);
  if (!m) throw LMS.AppError(404, 'Member not found.');
  if (!m.activated) throw LMS.AppError(409, 'Activate the account first.');
  if (String(newPassword || '').length < 4) throw LMS.AppError(400, 'Password must have at least 4 characters.');
  m.password = String(newPassword);
  LMS.Store.log(user.id, 'Member password reset', m.id);
  LMS.Store.save();
};
