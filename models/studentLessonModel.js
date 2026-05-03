const { studentLessons } = require('./data');

class StudentLessonModel {
  static create(studentLesson) {
    studentLesson.id = studentLessons.length + 1;
    studentLessons.push(studentLesson);
    return studentLesson;
  }

  static getByStudentId(studentId) {
    return studentLessons.filter(sl => sl.studentId === studentId);
  }

  static findByStudentAndLesson(studentId, lessonId) {
    return studentLessons.find(sl => sl.studentId === studentId && sl.lessonId === lessonId);
  }
}

module.exports = StudentLessonModel;