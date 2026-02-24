require('dotenv').config();

const express = require('express');
const logger = require('morgan');
const bodyParser = require('body-parser');
const db = require('./models/index')
const cors = require('cors')
const control = require('./controllers/userController')
var shell = require("shelljs");

async function updateDatabase() {
     await db.sequelize.sync({ force: true });
     //Recalcula tanto los carritos como las reviews anadidas por seeders desde el principio


}
var argumentsArr = process.argv

async function update() {
     await updateDatabase();
     shell.exec("npx sequelize-cli db:seed:all");
     console.log("Models updated");
     process.exit()
}
if (argumentsArr[2] == "updateDatabase") {
     update();
}

const http = require('http');
const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use('/images', express.static(__dirname + '/images'));

app.use(express.urlencoded({ extended: true }))

require("./routes")(app);

app.get('/', (req, res) => res.status(200).send({
     message: 'Bienvenido a Freelanzate',
}));
const port = parseInt(process.env.PORT, 10) || 8000;
app.set('port', port);

// Only start server if this file is run directly (not imported by tests)
if (require.main === module) {
  const server = http.createServer(app);
  server.listen(port, () => {
    console.log(`✅ Server running on port ${port}`);
  });
}

app.use(logger('dev'));
module.exports = app;