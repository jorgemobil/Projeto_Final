const { users } = require('./data');
const bcrypt = require('bcryptjs');

class UserModel {
  static create(user) {
    user.id = users.length + 1;
    user.password = bcrypt.hashSync(user.password, 10);
    users.push(user);
    return user;
  }

  static findByEmail(email) {
    return users.find(user => user.email === email);
  }

  static findById(id) {
    return users.find(user => user.id === id);
  }

  static getAllStudents() {
    return users.filter(user => user.role === 'student');
  }
}

module.exports = UserModel;