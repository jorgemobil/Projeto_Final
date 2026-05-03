const UserModel = require('../models/userModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

class AuthService {
  static register(userData) {
    const existingUser = UserModel.findByEmail(userData.email);
    if (existingUser) {
      throw new Error('User already exists');
    }
    return UserModel.create(userData);
  }

  static login(email, password) {
    const user = UserModel.findByEmail(email);
    if (!user || !bcrypt.compareSync(password, user.password)) {
      throw new Error('Invalid credentials');
    }
    const token = jwt.sign({ id: user.id, role: user.role }, 'secret_key', { expiresIn: '1h' });
    return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
  }
}

module.exports = AuthService;