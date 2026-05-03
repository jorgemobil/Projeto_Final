const LessonModel = require('../models/lessonModel');

class LessonService {
  static createLesson(lessonData) {
    return LessonModel.create(lessonData);
  }

  static getAllLessons() {
    return LessonModel.getAll();
  }
}

module.exports = LessonService;