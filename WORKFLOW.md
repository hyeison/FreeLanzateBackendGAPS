# 🔄 Development Workflows Guide

Different workflows for different tasks. Pick the one that matches your work!

---

## 🎯 Your First Task (Today)

**Goal:** Get the project running locally

```
1️⃣  Clone repo
    ↓
2️⃣  npm install
    ↓ 
3️⃣  Create .env (copy from .env.example)
    ↓
4️⃣  npm run validate-env      [Check if env vars OK]
    ↓
5️⃣  npm run db:init           [Create database]
    ↓
6️⃣  npm run dev               [Start server]
    ↓
7️⃣  Visit http://localhost:8000
    ↓
✅  Server running!
```

**Time:** ~10 minutes

**Troubleshooting:** See [BEGINNERS_GUIDE.md Troubleshooting](BEGINNERS_GUIDE.md#-troubleshooting)

---

## 👨‍💻 Typical Development Day

```
Morning:
├── npm run dev              [Start development server]
├── Open editor & make changes
└── Changes auto-reload

Throughout Day:
├── npm run lint:fix         [Fix code style issues]
├── npm test                 [Run tests as you go]
└── npm run format           [Format code]

Before Committing:
├── npm run lint             [Final style check]
├── npm test                 [All tests passing?]
├── git status               [Review changes]
└── git commit -m "..."      [Commit with message]
```

---

## 🆕 Workflow: Build New Feature

### Stage 1: Plan
- [ ] Decide what data you need (models)
- [ ] Plan the API endpoints
- [ ] Sketch the database changes

### Stage 2: Code
```
Create Feature Branch:
git checkout -b feature/my-feature

Create/Update Models:
├── Edit models/MyModel.js
└── npm run db:migrate       [Apply changes]

Create/Update Controller:
└── Edit controllers/myController.js

Create/Update Routes:
└── Edit routes/index.js

Create Tests:
└── Create tests/MyTest.js
```

### Stage 3: Test Locally
```
npm test                     [All tests passing?]
├── If failing: Debug and fix
└── If passing: Continue

npm run lint:fix             [Fix any style issues]
npm run dev                  [Test manually]
```

### Stage 4: Commit & Push
```
git add .
git commit -m "feat: add my feature"
git push origin feature/my-feature

Then:
1. Create Pull Request on GitHub
2. GitHub Actions runs CI pipeline
3. Get code review
4. Merge when approved
```

---

## 🐛 Workflow: Debug an Issue

### Option A: Local Debugging

```
1. Reproduce the issue
   ├── npm run dev           [Start server]
   └── Test the broken feature

2. Find the problem
   ├── Check logs (terminal)
   ├── Add console.log to code
   ├── Run npm test for that area
   └── Check database data

3. Fix the code
   ├── Edit the file
   ├── Save (auto-reloads)
   └── Test manually

4. Write a test for it
   ├── Create test/BugTest.js
   ├── Test reproduces the bug
   ├── Run: npm test tests/BugTest.js
   └── Verify it passes with fix

5. Clean up & commit
   ├── npm run lint:fix
   ├── npm test              [All tests pass?]
   └── git commit -m "fix: issue description"
```

### Option B: Debugging with Tests

```
1. Write failing test
   ├── Create test that shows the bug
   └── npm test              [Test fails = ✅]

2. Fix the code
   ├── Edit the source file
   └── npm test              [Test passes]

3. Verify no other tests broke
   ├── npm test              [All tests pass?]
   └── Good to commit
```

---

## 🧪 Workflow: Run Tests

### Run All Tests
```bash
npm test
# Output shows:
# ✓ Passing tests
# ✗ Failing tests
# 📊 Summary
```

### Run Specific Test File
```bash
npx mocha tests/Posts/PostTest.js
npx mocha tests/Login/loginTest.js
npx mocha tests/SmokeTest.js
```

### Watch Mode (Auto-run on changes)
```bash
npm run test:watch           [If configured in package.json]
# Tests re-run when you save a file
```

### Debug a Failing Test
```
1. npx mocha tests/MyTest.js
2. Read the error message
3. Find the test in tests/MyTest.js
4. Understand what it tests
5. Fix the source code
6. Run test again
7. Repeat 2-6 until passing
```

---

## 🗄️ Workflow: Database Tasks

### Initialize Fresh Database
```bash
npm run db:init
# What it does:
# 1. Runs migrations (creates tables)
# 2. Runs seeders (adds sample data)
# 3. Ready for development
```

### Just Run Migrations
```bash
npm run db:migrate
# Applies any pending migrations
```

### Just Load Sample Data
```bash
npm run db:seed
# Adds sample data to existing tables
```

### Reset Database (start over)
```bash
npm run db:init
# CAUTION: Deletes all
# Then creates fresh database
```

### Create New Migration
```bash
# In terminal:
npx sequelize-cli migration:create --name migration-name

# Then:
# 1. Edit migrations/xxxxx-migration-name.js
# 2. Run: npm run db:migrate
```

---

## 🔄 Workflow: Code Review & Merge

### As Contributor (You Made Changes)

```
1. Feature branch created
   npm run lint:fix
   npm test
   ├── All passing? ✅
   └── Not passing? Fix first

2. Push & create PR
   git push origin feature/my-feature
   
   Then on GitHub:
   -> Click "Create Pull Request"
   -> Add description
   -> Submit PR

3. GitHub Actions runs
   ⏳ Tests running...
   ⏳ Linting running...
   
   Pass? ✅ → Ready for review
   Fail? ❌ → Fix and push again

4. Get code review
   📝 Reviewer leaves comments
   
   Need changes? 
   ├── Make edits
   ├── Commit & push
   └── Comments auto-resolve
   
   Looks good?
   → Reviewer approves

5. Merge to main
   ✅ Approve & merge
   
   Then:
   • Automatic deploy happens
   • PR is closed
   • Branch is deleted

6. Update local copy
   git checkout develop
   git pull origin develop
   git branch -d feature/my-feature
```

### As Reviewer (Someone Asks You to Review)

```
1. Notification: "New PR to review"
   
2. Open the PR on GitHub
   -> See files changed
   -> See description

3. Review code
   👍 Good code = Approve
   🤔 Questions = Comment
   ❌ Problems = Request changes

4. Final decision
   Approve ✅
   └-> Author can merge
   
   Changes needed ⏸️
   └-> Waiting for fixes
```

---

## ⚡ Workflow: Quick Bug Fix (5 minutes)

Perfect for simple fixes!

```
git checkout -b fix/quick-fix

vim path/to/file.js
# Make the fix (1-2 line change)

npm run lint:fix
npm test                    # Must pass
npm run dev                 # Manual test

git add .
git commit -m "fix: quick description"
git push origin fix/quick-fix

# Then create PR and merge
```

---

## 📦 Workflow: Add a Dependency

### Install a Package
```bash
npm install package-name
```

### Use It in Code
```javascript
const packageName = require('package-name');
```

### Commit Changes
```bash
git add package.json package-lock.json
git commit -m "chore: add package-name"
```

---

## 🚀 Workflow: Deploy to Production

### Automatic (Recommended)
```
1. All tests pass locally
2. PR is approved
3. Merge to main branch
4. GitHub Actions automatically:
   ├── Runs all tests
   ├── Checks code quality
   ├── Deploys to production
   └── Done! ✅
```

### Manual (If Needed)
```bash
npm run build               # [If you have build step]
npm start                   # [Start production server]

# Or with Docker:
docker-compose -f docker-compose.prod.yml up
```

---

## 📋 Workflow Decision Tree

**What are you doing?**

```
├─ Getting started?
│  └─→ "Your First Task" workflow
│
├─ Building a feature?
│  └─→ "Build New Feature" workflow
│
├─ Found a bug?
│  └─→ "Debug an Issue" workflow
│
├─ Running tests?
│  └─→ "Run Tests" workflow
│
├─ Database work?
│  └─→ "Database Tasks" workflow
│
├─ Code review?
│  └─→ "Code Review & Merge" workflow
│
├─ Quick fix?
│  └─→ "Quick Bug Fix" workflow
│
├─ Deploying?
│  └─→ "Deploy to Production" workflow
│
└─ Something else?
   └─→ Check BEGINNERS_GUIDE.md
```

---

## ✅ Checklists for Common Tasks

### Before Committing Code
- [ ] Ran `npm run lint:fix`
- [ ] Ran `npm test` (all passing)
- [ ] Tested manually in browser
- [ ] Updated relevant documentation
- [ ] Commit message is clear

### Before Pushing Branch
- [ ] All local tests passing
- [ ] Code follows style guide
- [ ] No debug statements left
- [ ] Database migrations created (if needed)
- [ ] Team knows what to expect

### Before Merging PR
- [ ] All GitHub Actions passed
- [ ] Code review approved
- [ ] Tests passing in CI
- [ ] No merge conflicts
- [ ] Documentation updated

### Before Deploying
- [ ] All tests passing
- [ ] PR merged to main
- [ ] GitHub Actions completed
- [ ] Verified in staging (if available)
- [ ] Backup made (if needed)

---

## 🎓 Pro Tips

**1. Keep tests running while you code**
```bash
# In one terminal:
npm run dev

# In another terminal:
npm test:watch
```

**2. Use git branches for everything**
```bash
# Never work on main directly
git checkout -b feature/my-work
```

**3. Commit frequently**
```bash
# Many small commits > one huge commit
git commit -m "small meaningful change"
```

**4. Read the error messages!**
```bash
When something fails:
1. Read the full error (not just first line)
2. Search that error message online
3. Check TROUBLESHOOTING.md
```

**5. Test before committing**
```bash
# Always:
npm run lint:fix
npm test
# Then commit
```

**6. Ask for help early**
```bash
Stuck? 
├── Check TROUBLESHOOTING.md
├── Ask the team
└── Don't spin your wheels
```

---

## 🔗 Related Documentation

- [BEGINNERS_GUIDE.md](BEGINNERS_GUIDE.md) - Learn the basics
- [CONTRIBUTING.md](CONTRIBUTING.md) - Dev contribution guide
- [QUICK_REFERENCE.md](QUICK_REFERENCE.md) - Command reference
- [TROUBLESHOOTING.md](.github/TROUBLESHOOTING.md) - Fix problems
- [DATABASE_SETUP.md](DATABASE_SETUP.md) - Database guide

---

**Pick your workflow above and get started! 🚀**

Version 1.0 | Last updated: 2024
