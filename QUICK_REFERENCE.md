# 🚀 Developer Quick Reference Card

**Print this page or bookmark it!** Everything you need at a glance.

---

## ⚡ Most Used Commands

```bash
# Setup
npm install                          # Install dependencies
npm run db:init                      # Initialize database
npm run validate-env                 # Check environment variables

# Development
npm run dev                          # Start development server
npm test                             # Run all tests
npm run lint                         # Check code style
npm run lint:fix                     # Auto-fix code style issues
npm run format                       # Format code with Prettier

# Database
npm run db:migrate                   # Run migrations
npm run db:seed                      # Load seed data
npm run db:init                      # Full setup (migrate + seed)

# Docker
docker-compose up                    # Start MySQL service
docker-compose down                  # Stop services

# Production
npm start                            # Start production server
NODE_ENV=test npm test               # Run tests (uses SQLite)
```

---

## 📁 Project Structure in 30 Seconds

```
FreeLanzateBackendGAPS/
├── app.js                   → Express app entry point
├── package.json             → Dependencies & npm scripts
├── .env                     → Your local configuration
├── .env.example             → Configuration template
│
├── models/                  → Database schemas
├── controllers/             → Business logic
├── routes/                  → API endpoints
│
├── tests/                   → Test files
├── config/                  → Database config
├── seeders/                 → Initial data
├── migrations/              → Database changes
│
└── docs/
    └── docs.md              → API documentation
```

---

## 🔧 Common Tasks

### Start Development
```bash
npm install
npm run db:init
npm run dev
# Server running at http://localhost:8000
```

### Run Tests
```bash
npm test
# Uses in-memory SQLite (fast & isolated)
```

### Add a New Endpoint
1. **Create model**: `models/MyModel.js`
2. **Create controller**: `controllers/pathController.js`
3. **Add route**: Add to `routes/index.js`
4. **Write test**: `tests/MyTest.js`
5. **Test**: `npm test`

### Fix Code Style Issues
```bash
npm run lint:fix    # Auto-fix ESLint issues
npm run format      # Format with Prettier
```

### Reset Database
```bash
npm run db:init     # Clears and reinitializes
```

---

## 📊 Database Quick Reference

| Environment | Database | Storage | When |
|-----------|----------|---------|------|
| **development** | MySQL | Persistent disk | Local work |
| **test** | SQLite | Memory (`:memory:`) | Running tests |
| **production** | MySQL | Persistent disk | Deployed |

**Switching environments:**
```bash
NODE_ENV=test npm test              # Uses SQLite in-memory
NODE_ENV=development npm run dev    # Uses local MySQL
```

---

## 🧪 Testing

### Run All Tests
```bash
npm test
```

### Run Specific Test File
```bash
npx mocha tests/Posts/PostTest.js
npx mocha tests/Login/loginTest.js
npx mocha tests/SmokeTest.js
```

### Why In-Memory SQLite?
- ⚡ **Fast** - database in RAM
- 🔒 **Isolated** - fresh database each run
- 🚀 **No setup** - no MySQL service to manage
- 💰 **Free** - no external services

---

## 🔐 Environment Variables

### Minimal Setup (.env)
```
NODE_ENV=development
PORT=8000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=freelanzate_db
JWT_SECRET=your-secret-key
```

### Get Full Template
```bash
cp .env.example .env
# Edit .env with your values
npm run validate-env    # Check if all required vars set
```

---

## 🌳 Models (What Data We Store)

| Model | Purpose |
|-------|---------|
| `User` | System users & authentication |
| `Post` | Freelancer job postings |
| `PostCategory` | Post categories |
| `Freelancer` | Freelancer profiles |
| `Review` | User reviews |
| `OrderDetails` | Order information |
| `OrderItem` | Items in orders |
| `CartItem` | Shopping cart items |
| `ShoppingSession` | Shopping cart sessions |
| `Attachment` | Files attached to posts |

**Find model:** `models/ModelName.js`

---

## 🛣️ How a Request Flows

```
Request comes in
    ↓
routes/index.js → Match URL pattern
    ↓
controllers/pathController.js → Process request
    ↓
models/ → Query/update database
    ↓
Response sent back
```

**Example: GET /api/posts**
1. Route matches in `routes/index.js`
2. Calls `postController.getPosts()`
3. Queries `Post.findAll()` model
4. Returns JSON response

---

## 🐛 Debugging Tips

### See Database Queries
```javascript
// In your code
const resp = await Post.findAll({ raw: true });
console.log('Posts:', resp);
```

### Check If Variables Are Set
```bash
npm run validate-env    # Shows all env vars
```

### Look at Server Logs
```bash
npm run dev             # Logs all requests
```

### Reset Everything
```bash
npm run db:init         # Fresh database
npm run validate-env    # Check setup
npm run dev             # Start clean
```

---

## 📝 Git Workflow

```bash
# Create a branch
git checkout -b feature/my-feature

# Make changes
npm run lint:fix        # Fix style
git add .
git commit -m "feat: description"

# Push and create PR
git push origin feature/my-feature
# Then create PR on GitHub
```

**Before pushing:**
```bash
npm run lint            # Check style
npm test                # Run tests
npm run validate-env    # Check env vars
```

---

## 🆘 Quick Troubleshooting

| Issue | Solution |
|-------|----------|
| **Port already in use** | `lsof -i :8000` then kill process or change PORT |
| **DB connection error** | Check `.env` - does DB exist? |
| **Tests failing** | `npm run db:init` then `npm test` |
| **Missing dependencies** | `npm install` |
| **Env var error** | `npm run validate-env` - see what's missing |
| **Code style failing** | `npm run lint:fix` |

**Get help:**
See `.github/TROUBLESHOOTING.md` for detailed solutions.

---

## 📚 Learn More

| Topic | File |
|-------|------|
| **Getting started** | [BEGINNERS_GUIDE.md](BEGINNERS_GUIDE.md) |
| **Database setup** | [DATABASE_SETUP.md](DATABASE_SETUP.md) |
| **Contributing** | [CONTRIBUTING.md](CONTRIBUTING.md) |
| **Troubleshooting** | [.github/TROUBLESHOOTING.md](.github/TROUBLESHOOTING.md) |
| **API endpoints** | [docs/docs.md](docs/docs.md) |
| **All documentation** | [DOCUMENTATION.md](DOCUMENTATION.md) |

---

## 🎯 Success Checklist

- [ ] Ran `npm install`
- [ ] Created `.env` from `.env.example`
- [ ] Ran `npm run validate-env` (all green)
- [ ] Ran `npm run db:init` (database created)
- [ ] Ran `npm run dev` (server started)
- [ ] Visited `http://localhost:8000` (got response)
- [ ] Ran `npm test` (tests passed)

✨ **You're ready to code!**

---

**Made with ❤️ for faster development**

Last updated: 2024
