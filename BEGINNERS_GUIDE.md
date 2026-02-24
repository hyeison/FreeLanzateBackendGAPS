# 🎓 Beginner's Guide to FreeLanzate Backend

Welcome! This guide is designed for developers new to the project. If you're just starting out, **read this first**, then move to the more specific documentation.

## 🚀 Quick Start (5 minutes)

### Prerequisites
- Node.js installed (check: `node --version`)
- Git installed (check: `git --version`)

### 1. Clone & Setup
```bash
# Clone the repository
git clone <your-repo-url>
cd FreeLanzateBackendGAPS

# Install dependencies (this takes 1-2 minutes)
npm install

# Copy environment file
cp .env.example .env
```

### 2. Run Tests
```bash
# This verifies everything is set up correctly
NODE_ENV=test npm test
```

**Expected output:** Should see "5 passing" in smoke tests ✅

### 3. Done!
You're ready to start developing!

---

## 📁 Project Structure Explained

```
FreeLanzateBackendGAPS/
│
├── 📄 app.js                    # Main Express app - entry point
├── 📄 package.json              # Dependencies and npm scripts
│
├── 📂 config/
│   └── config.json              # Database configuration (MySQL, SQLite, etc)
│
├── 📂 models/                   # Database models (What data looks like)
│   ├── user.js                  # User accounts
│   ├── post.js                  # Job postings
│   ├── freelancer.js            # Freelancer profiles
│   ├── review.js                # User reviews/ratings
│   └── ...other models
│
├── 📂 controllers/              # Business logic (What happens when routes are called)
│   ├── userController.js        # Handle user requests
│   ├── postController.js        # Handle job posting requests
│   ├── loginController.js       # Handle login
│   └── ...other controllers
│
├── 📂 routes/                   # API endpoints (URLs like /login, /posts)
│   └── index.js                 # Routes configuration
│
├── 📂 seeders/                  # Sample data for testing
│   └── *.js                     # Files that seed the database with data
│
├── 📂 migrations/               # Database schema changes
│   └── *.js                     # Files that create/modify database tables
│
├── 📂 tests/                    # Automated tests
│   ├── SmokeTest.js             # Basic checks that everything works
│   ├── Login/
│   ├── Posts/
│   └── Registration/
│
├── 📂 .github/
│   └── workflows/
│       └── ci.yml               # automated testing (GitHub Actions)
│
├── 📂 docs/                     # API documentation
│   └── docs.md                  # API endpoint reference
│
└── 📂 Documentation/
    ├── README.md                # Project overview
    ├── CONTRIBUTING.md          # How to contribute
    ├── DATABASE_SETUP.md        # Database guide
    ├── CI_CD_SETUP.md           # Pipeline documentation
    └── .env.example             # Environment variables template
```

---

## 🔄 How the App Works (Request Flow)

When someone makes a request like `POST /register`:

```
1. Request comes in
    ↓
2. Route handler found in routes/index.js
    ↓
3. Controller (registerController.js) receives it
    ↓
4. Controller talks to Model (User model)
    ↓
5. Model reads/writes to Database
    ↓
6. Response sent back
```

**Example:** Registration flow

```javascript
// routes/index.js - URL definition
router.post("/register", RegisterController.register);

// controllers/registerController.js - What it does
exports.register = async (req, res) => {
  // Get data from request: username, email, password
  // Create user in database
  // Send back response
}

// models/user.js - What data looks like
const User = sequelize.define('User', {
  username: DataTypes.STRING,
  email: DataTypes.STRING,
  password: DataTypes.STRING,
  ...
})
```

---

## 💻 Common Developer Tasks

### Task 1: Start the Dev Server

```bash
npm run dev
# Opens http://localhost:8000
```

The server automatically reloads when you change files!

### Task 2: Run Tests

```bash
# Run all tests
NODE_ENV=test npm test

# Run specific test
NODE_ENV=test npx mocha tests/SmokeTest.js

# Run with coverage report
NODE_ENV=test npm run test:coverage
```

### Task 3: Check Code Quality

```bash
# Find style issues
npm run lint

# Auto-fix issues
npm run lint:fix

# Format code
npm run format
```

### Task 4: Work with Database

```bash
# Create a new migration (schema change)
npx sequelize-cli migration:generate --name add-new-field

# Run migrations
npm run db:migrate

# Create a new seeder (test data)
npx sequelize-cli seed:generate --name test-users

# Load test data
npm run db:seed
```

### Task 5: Add a New API Endpoint

1. **Create a controller** (`controllers/exampleController.js`)
   ```javascript
   exports.getExample = async (req, res) => {
     // Your logic here
     res.status(200).json({ message: 'Success' });
   };
   ```

2. **Add a route** (in `routes/index.js`)
   ```javascript
   router.get('/example', ExampleController.getExample);
   ```

3. **Test it**
   ```bash
   curl http://localhost:8000/example
   ```

### Task 6: Write a Test

1. Create `tests/Example/exampleTest.js`
   ```javascript
   const chai = require('chai');
   const chaiHttp = require('chai-http');
   const app = require('../../app');
   
   chai.use(chaiHttp);
   
   describe('Example API', () => {
     it('should return example data', (done) => {
       chai.request(app)
         .get('/example')
         .end((err, res) => {
           chai.expect(res).to.have.status(200);
           done();
         });
     });
   });
   ```

2. Run it
   ```bash
   NODE_ENV=test npm test
   ```

---

## 🗄️ Database Explained

### What is a Database?
A database is like a spreadsheet in the cloud. It stores all the app's data.

### In This Project

**Development/Production:** MySQL (cloud database)
- Real data storage
- Persistent (data survives app restart)
- Used with local development and production

**Testing:** SQLite In-Memory (`:memory:`)
- Temporary database that exists only while tests run
- Fast and isolated
- Fresh database for each test run
- No setup required!

### Models (Database Tables)

Think of models as table schemas:

```javascript
// Example: User model = Users table
const User = sequelize.define('User', {
  id: DataTypes.INTEGER,           // Column: id
  username: DataTypes.STRING,       // Column: username
  email: DataTypes.STRING,          // Column: email
  password: DataTypes.STRING,       // Column: password
});
```

---

## 🧪 Testing Explained

### Types of Tests

1. **Smoke Tests** (`tests/SmokeTest.js`)
   - Quick checks that basic stuff works
   - Run first to verify setup

2. **Integration Tests** (`tests/Login/`, `tests/Posts/`, etc)
   - Test actual API endpoints
   - Verify business logic

### Running Tests

```bash
# Run all tests
NODE_ENV=test npm test

# Run smoke tests only
NODE_ENV=test npx mocha tests/SmokeTest.js

# Run with detailed output
NODE_ENV=test npm test -- --reporter spec
```

### Why Tests Matter
- Catch bugs before production
- Safe to refactor code
- Document how things should work
- Prevent breaking existing functionality

---

## 🚀 Deployment Pipeline (CI/CD)

### What is CI/CD?
- **CI** (Continuous Integration): Automatically test code when you push
- **CD** (Continuous Deployment): Automatically deploy when tests pass

### In This Project
```
You push code → GitHub Actions runs tests → If passing → Deploy to Heroku
```

This happens automatically! No manual commands needed.

### See Status
- Go to GitHub → Your repo → "Actions" tab
- Green ✅ = All tests passed
- Red ❌ = Something broke

---

## 📚 Documentation Reference

### For Different Situations

| Situation | Read This |
|-----------|----------|
| **Brand new, not sure where to start** | This file (Beginner's Guide) |
| **Want to understand the tech stack** | [README.md](README.md) |
| **Setting up local development** | [DATABASE_SETUP.md](DATABASE_SETUP.md) |
| **Contributing code** | [CONTRIBUTING.md](CONTRIBUTING.md) |
| **How tests work** | [.github/EPHEMERAL_DB.md](.github/EPHEMERAL_DB.md) |
| **Something is broken** | [.github/TROUBLESHOOTING.md](.github/TROUBLESHOOTING.md) |
| **Understanding the pipeline** | [CI_CD_SETUP.md](CI_CD_SETUP.md) |
| **API endpoints** | [docs/docs.md](docs/docs.md) |

---

## 🎯 Learning Path

### Week 1: Get Comfortable
- [ ] Read this Beginner's Guide
- [ ] Set up local development (`.env` file, `npm install`)
- [ ] Run smoke tests successfully
- [ ] Explore the folder structure
- [ ] Try `npm run dev` and visit http://localhost:8000

### Week 2: Understand Code
- [ ] Read [README.md](README.md)
- [ ] Look at a model (e.g., `models/user.js`)
- [ ] Look at a controller (e.g., `controllers/userController.js`)
- [ ] Look at a route (in `routes/index.js`)
- [ ] Trace the flow: route → controller → model

### Week 3: Make Changes
- [ ] Create a simple endpoint
- [ ] Write a test for it
- [ ] Run tests and verify everything works
- [ ] Push to a feature branch
- [ ] Create a pull request

### Week 4+: Deep Dives
- [ ] Learn about [Database Setup](DATABASE_SETUP.md)
- [ ] Create migrations and seeders
- [ ] Understand the [CI/CD Pipeline](CI_CD_SETUP.md)
- [ ] Read [CONTRIBUTING.md](CONTRIBUTING.md)
- [ ] Contribute features!

---

## ❓ Common Beginner Questions

### Q: What's the difference between npm and npx?
**A:** 
- `npm` = Node Package Manager (installs packages)
- `npx` = Runs packages without installing globally

### Q: What's NODE_ENV=test?
**A:** An environment variable that tells the app "we're testing". The app then:
- Uses in-memory SQLite instead of MySQL
- Doesn't seed real data
- Provides test-specific configs

### Q: Why do tests use `chai` and `mocha`?
**A:** 
- `mocha` = Test runner (organizes and runs tests)
- `chai` = Assertion library (checks if results are correct)
- `chai-http` = Makes HTTP requests in tests

### Q: What's a migration?
**A:** A file that describes database changes:
```javascript
// Example: "Add email_verified column to Users table"
module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.addColumn('Users', 'email_verified', Sequelize.BOOLEAN);
  },
  down: (queryInterface, Sequelize) => {
    return queryInterface.removeColumn('Users', 'email_verified');
  }
};
```

### Q: What's a seeder?
**A:** A file that populates test data:
```javascript
// Creates fake users for testing
module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('Users', [
      { username: 'testuser', email: 'test@example.com' }
    ]);
  }
};
```

### Q: Why in-memory SQLite for tests?
**A:** 
- Fast (no disk I/O)
- Isolated (fresh database each test)
- Ephemeral (cleaned up automatically)
- No setup required
- Tests don't interfere with each other

### Q: How do I know if my changes broke something?
**A:** Run tests!
```bash
NODE_ENV=test npm test
```

If all tests pass ✅, you're good. If any fail ❌, there's a problem.

---

## 🆘 When You Get Stuck

1. **Check [TROUBLESHOOTING.md](.github/TROUBLESHOOTING.md)**
   - Most common issues are documented there

2. **Run the smoke test**
   ```bash
   NODE_ENV=test npx mocha tests/SmokeTest.js
   ```
   - If it fails, basic setup is wrong

3. **Check the error message carefully**
   - It usually tells you exactly what's wrong

4. **Google the error**
   - Most Node.js/Express errors have Stack Overflow answers

5. **Ask your team**
   - Someone has probably solved it before

---

## 💡 Pro Tips for Beginners

1. **Always run tests after changes**
   ```bash
   NODE_ENV=test npm test
   ```

2. **Use `npm run lint:fix` to fix style issues**
   ```bash
   npm run lint:fix
   ```

3. **Check the `.env` file if you get "cannot find variable" errors**
   ```bash
   cat .env
   ```

4. **Use `console.log()` for debugging**
   ```javascript
   console.log('Current user:', user);
   ```

5. **Restart the server if caching seems odd**
   ```bash
   # Press Ctrl+C to stop, then:
   npm run dev
   ```

6. **Don't commit `.env` file**
   - It's in `.gitignore` for security
   - Use `.env.example` as template

7. **Create feature branches for your work**
   ```bash
   git checkout -b feature/my-new-feature
   ```

---

## 📖 Glossary of Terms

| Term | Meaning |
|------|---------|
| **API** | Interface that lets other code use this app |
| **Controller** | Handles requests and logic |
| **Model** | Represents database table/data structure |
| **Route** | URL endpoint (like `/login`, `/posts`) |
| **Middleware** | Code that runs on every request |
| **Database** | Stores all the app's data |
| **Migration** | Changes to database schema |
| **Seeder** | Populates database with test data |
| **ORM** | Tool that maps code to database (Sequelize) |
| **CI/CD** | Automated testing and deployment |
| **npm** | Node package manager (install dependencies) |
| **Ephemeral** | Temporary, exists temporarily |
| **In-memory** | Stored in RAM, not on disk |

---

## 🎉 You're Ready!

Now that you understand the basics:

1. **Set up locally** - Follow DATABASE_SETUP.md
2. **Read the code** - Start with models
3. **Run tests** - See everything working
4. **Make changes** - Try modifying something small
5. **Ask questions** - No question is too small!

Welcome to the FreeLanzate team! 🚀

---

**Next Steps:**
- Go to [DATABASE_SETUP.md](DATABASE_SETUP.md) if you haven't set up local development yet
- Read [CONTRIBUTING.md](CONTRIBUTING.md) to understand the workflow
- Check out [API documentation](docs/docs.md) to see what endpoints exist

Happy coding! 💻
