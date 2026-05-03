const request = require('supertest');
const app = require('../../server');

module.exports = {
  async login(credentials) {
    const response = await request(app)
      .post('/auth/login')
      .send(credentials);
    return response.body.token;
  }
};