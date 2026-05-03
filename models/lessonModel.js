const { lessons } = require('./data');

class LessonModel {
  static create(lesson) {
    lesson.id = lessons.length + 1;
    lessons.push(lesson);
    return lesson;
  }

  static getAll() {
    return lessons;
  }

  static findById(id) {
    return lessons.find(lesson => lesson.id === id);
  }
}

module.exports = LessonModel;