const StudentLessonService = require('../services/studentLessonService');

class StudentLessonController {
  static async addLessonToStudent(req, res) {
    try {
      if (req.user.role !== 'instructor') {
        return res.status(403).json({ error: 'Access denied' });
      }
      const { lessonId } = req.body;
      const studentLesson = StudentLessonService.addLessonToStudent(req.params.id, lessonId);
      res.status(201).json(studentLesson);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

module.exports = StudentLessonController;