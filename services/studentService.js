const UserModel = require('../models/userModel');

class StudentService {
  static getAllStudents() {
    return UserModel.getAllStudents();
  }

  static getStudentById(id) {
    const student = UserModel.findById(id);
    if (!student || student.role !== 'student') {
      throw new Error('Student not found');
    }
    return student;
  }
}

module.exports = StudentService;