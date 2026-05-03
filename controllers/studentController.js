const StudentService = require('../services/studentService');

class StudentController {
  static async getAllStudents(req, res) {
    try {
      if (req.user.role !== 'instructor') {
        return res.status(403).json({ error: 'Access denied' });
      }
      const students = StudentService.getAllStudents();
      res.json(students.map(s => ({ id: s.id, name: s.name, email: s.email })));
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getStudentById(req, res) {
    try {
      if (req.user.role !== 'instructor') {
        return res.status(403).json({ error: 'Access denied' });
      }
      const student = StudentService.getStudentById(req.params.id);
      res.json({ id: student.id, name: student.name, email: student.email });
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }
}

module.exports = StudentController;