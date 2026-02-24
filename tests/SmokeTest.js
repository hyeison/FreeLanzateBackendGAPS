/**
 * Smoke Test - Verifies basic app functionality
 * Tests that the app starts correctly with in-memory SQLite for testing
 */

const chai = require('chai');
const chaiHttp = require('chai-http');
const expect = chai.expect;
const app = require('../app');
const db = require('../models');

chai.use(chaiHttp);

describe('🔥 Smoke Tests - Basic Setup', () => {
  // Ensure database is synced before tests
  before(async function() {
    console.log('\n📍 Syncing database (in-memory SQLite)...');
    try {
      await db.sequelize.sync();
      console.log('✅ Database synced\n');
    } catch (error) {
      console.error('❌ Failed to sync database:', error.message);
      throw error;
    }
  });

  it('should have a database connection', (done) => {
    expect(db.sequelize).to.exist;
    expect(db.sequelize.options.dialect).to.equal('sqlite');
    done();
  });

  it('should have in-memory SQLite storage', (done) => {
    expect(db.sequelize.options.storage).to.equal(':memory:');
    done();
  });

  it('should load models', (done) => {
    expect(db.sequelize.models).to.exist;
    expect(Object.keys(db.sequelize.models).length).to.be.greaterThan(0);
    console.log('   📊 Models loaded:', Object.keys(db.sequelize.models).join(', '));
    done();
  });

  it('should have Express app', (done) => {
    expect(app).to.exist;
    expect(app.get).to.be.a('function');
    done();
  });

  it('should respond to GET /', (done) => {
    require('chai').request(app)
      .get('/')
      .end((err, res) => {
        expect(res).to.have.status(200);
        expect(res.body).to.have.property('message');
        console.log('   ✅ Response:', res.body.message);
        done();
      });
  });
});
