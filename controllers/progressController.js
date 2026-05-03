const ProgressService = require('../services/progressService');

class ProgressController {
  static async getProgress(req, res) {
    try {
      const studentId = req.params.id;
      // Alunos só podem ver seu próprio progresso, instrutores qualquer
      if (req.user.role === 'student' && req.user.id != studentId) {
        return res.status(403).json({ error: 'Access denied' });
      }
      const progress = ProgressService.getProgress(studentId);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = ProgressController;