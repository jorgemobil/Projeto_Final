const AuthService = require('../services/authService');

class AuthController {
  static async register(req, res) {
    try {
      const { name, email, password, role } = req.body;
      if (!['instructor', 'student'].includes(role)) {
        return res.status(400).json({ error: 'Invalid role' });
      }
      const user = AuthService.register({ name, email, password, role });
      res.status(201).json({ message: 'User registered successfully', user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  static async login(req, res) {
    try {
      const { email, password } = req.body;
      const result = AuthService.login(email, password);
      res.json(result);
    } catch (error) {
      res.status(401).json({ error: error.message });
    }
  }
}

module.exports = AuthController;