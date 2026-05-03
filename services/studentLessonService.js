const StudentLessonModel = require('../models/studentLessonModel');
const UserModel = require('../models/userModel');
const LessonModel = require('../models/lessonModel');

class StudentLessonService {
  static addLessonToStudent(studentId, lessonId) {
    const student = UserModel.findById(studentId);
    if (!student || student.role !== 'student') {
      throw new Error('Student not found');
    }
    const lesson = LessonModel.findById(lessonId);
    if (!lesson) {
      throw new Error('Lesson not found');
    }
    const existing = StudentLessonModel.findByStudentAndLesson(studentId, lessonId);
    if (existing) {
      throw new Error('Lesson already taken by student');
    }
    return StudentLessonModel.create({ studentId, lessonId, dateTaken: new Date() });
  }
}

module.exports = StudentLessonService;