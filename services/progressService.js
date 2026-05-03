const LessonModel = require('../models/lessonModel');
const StudentLessonModel = require('../models/studentLessonModel');

class ProgressService {
  static getProgress(studentId) {
    const allLessons = LessonModel.getAll();
    const takenLessons = StudentLessonModel.getByStudentId(studentId);
    const takenLessonIds = takenLessons.map(tl => tl.lessonId);
    const progress = allLessons.map(lesson => ({
      ...lesson,
      taken: takenLessonIds.includes(lesson.id),
    }));
    return progress;
  }
}

module.exports = ProgressService;