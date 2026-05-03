const LessonService = require('../services/lessonService');

class LessonController {
  static async createLesson(req, res) {
    try {
      if (req.user.role !== 'instructor') {
        return res.status(403).json({ error: 'Access denied' });
      }
      const { title, description } = req.body;
      const lesson = LessonService.createLesson({ title, description });
      res.status(201).json(lesson);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getAllLessons(req, res) {
    try {
      if (req.user.role !== 'instructor') {
        return res.status(403).json({ error: 'Access denied' });
      }
      const lessons = LessonService.getAllLessons();
      res.json(lessons);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = LessonController;