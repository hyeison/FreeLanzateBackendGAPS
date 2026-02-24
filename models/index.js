
const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const basename = path.basename(__filename);
const env = process.env.NODE_ENV || 'development';
const config = require(__dirname + '/../config/config.json')[env];
const db = {};

let sequelize;

try {
  // Handle different database configurations based on dialect
  if (config.dialect === 'sqlite') {
    // SQLite in-memory for testing
    sequelize = new Sequelize({
      dialect: 'sqlite',
      storage: config.storage, // ':memory:' for tests
      logging: config.logging || false
    });
  } else if (config.use_env_variable) {
    // MySQL using connection string
    sequelize = new Sequelize(process.env[config.use_env_variable], config);
  } else {
    // MySQL using individual credentials
    sequelize = new Sequelize(
      config.database || process.env.DB_NAME || 'freelanzate',
      config.username || process.env.DB_USER || 'root',
      config.password || process.env.DB_PASSWORD || 'root',
      config
    );
  }

  // Load all models
  fs
    .readdirSync(__dirname)
    .filter(file => {
      return (file.indexOf('.') !== 0) && (file !== basename) && (file.slice(-3) === '.js');
    })
    .forEach(file => {
      const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
      db[model.name] = model;
    });

  // Associate models
  Object.keys(db).forEach(modelName => {
    if (db[modelName].associate) {
      db[modelName].associate(db);
    }
  });

  db.sequelize = sequelize;
  db.Sequelize = Sequelize;

} catch (error) {
  console.error('Failed to initialize database:', error.message);
  console.error('Make sure environment variables are set correctly.');
  console.error(`Current NODE_ENV: ${env}`);
  process.exit(1);
}

module.exports = db;
