module.exports = {
  validInstructor: {
    name: 'John Instructor',
    email: 'john@example.com',
    password: 'password123',
    role: 'instructor'
  },
  validStudent: {
    name: 'Jane Student',
    email: 'jane@example.com',
    password: 'password123',
    role: 'student'
  },
  invalidRole: {
    name: 'Invalid User',
    email: 'invalid@example.com',
    password: 'password123',
    role: 'admin'
  },
  missingFields: {
    name: 'Missing Fields',
    email: 'missing@example.com'
  },
  existingUser: {
    name: 'Existing User',
    email: 'john@example.com',
    password: 'password123',
    role: 'instructor'
  }
};