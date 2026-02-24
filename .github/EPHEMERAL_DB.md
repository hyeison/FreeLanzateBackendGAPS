# Ephemeral In-Memory SQLite Testing

## 🎯 Overview

Your project now uses **SQLite in-memory database** (`:memory:`) for all testing, similar to H2 in Spring Boot. This provides fast, isolated, ephemeral test databases.

## ✨ Benefits

| Aspect | In-Memory SQLite | External MySQL |
|--------|------------------|-----------------|
| **Setup** | ⚡ Zero setup - no service needed | ⏳ Start MySQL service, health checks |
| **Speed** | ⚡ In-memory = instant | 🐢 Network I/O overhead |
| **Isolation** | ✅ Fresh DB per test run | ❌ Shared state, cleanup issues |
| **CI/CD** | ✅ No service in workflow | ⚠️ Complex service setup |
| **Cleanup** | ✅ Automatic on test end | ❌ Manual cleanup required |
| **Cost** | ✅ Free | 💰 Cloud database overhead |

## 📦 Configuration

### What was added:
- `sqlite3` package in `package.json`
- Test environment config in `config/config.json`:
  ```json
  "test": {
    "dialect": "sqlite",
    "storage": ":memory:",
    "logging": false
  }
  ```

### Environment-specific databases:
- **Development**: MySQL (local or remote)
- **Test**: SQLite in-memory (ephemeral)
- **Production**: MySQL (Heroku)

## 🧪 Running Tests

### Locally
```bash
npm test
```

The test environment automatically uses in-memory SQLite. No MySQL needed!

### With Coverage
```bash
npm run test:coverage
```

### Specific Test File
```bash
npx mocha tests/Login/loginTest.js
```

## 🔄 How It Works

1. **Test starts** → `NODE_ENV=test` is set
2. **Sequelize connects** → Uses `:memory:` SQLite (from config)
3. **Migrations run** → Schema created in memory (ephemeral)
4. **Seeders run** → Test data loaded
5. **Tests execute** → Using isolated, ephemeral database
6. **Test ends** → In-memory database destroyed, all data cleaned

**Each test run = Fresh, isolated database = Predictable results**

## 🚀 In CI/CD Pipeline

The GitHub Actions workflow now:
1. Installs dependencies (includes `sqlite3`)
2. Runs linter
3. Runs migrations (instantly on in-memory DB)
4. Runs seeders (instantly on in-memory DB)
5. Executes tests (fast, isolated)
6. **No MySQL service, health checks, or waiting**

Result: **Faster CI/CD, simpler configuration, zero external dependencies**

## 💡 Writing Tests

Tests work exactly the same way as before:

```javascript
chai.request(app)
  .post('/users/create')
  .send({ email: 'test@example.com', password: 'pass123' })
  .end((err, res) => {
    expect(res).to.have.status(201);
    done();
  });
```

The database is automatically in-memory SQLite - no changes needed!

## 🔍 Verify It's Working

```bash
# Run tests - should be very fast (~2-3 seconds total)
npm test

# Check test output - you'll see it using SQLite
# (no MySQL connection messages)
```

## 🔧 Local Development Setup

For local development, you still use MySQL:

**Option 1: Docker Compose (Recommended)**
```bash
docker-compose up -d
docker-compose exec app npx sequelize-cli db:migrate
npm run dev
```

**Option 2: Local MySQL**
```bash
# Ensure MySQL running locally
npx sequelize-cli db:migrate
npm run dev
```

**Tests still use in-memory SQLite automatically** ✅

## 🆘 Troubleshooting

**"TypeError: sqlite is not defined"**
- Check `sqlite3` is in package.json ✓
- Run `npm install` to install dependencies

**Test database state persists between test files**
- This shouldn't happen (in-memory is ephemeral)
- Check that `NODE_ENV=test` is set
- Verify `config/config.json` test dialect is `sqlite`

**Error running migrations: "database disk image is malformed"**
- This happens with file-based SQLite
- Verify `"storage": ":memory:"` in config (memory, not file)

**Tests pass locally but fail in CI/CD**
- Check Node version matches `.nvmrc` (18.14.0)
- Verify `sqlite3` package is installed in CI
- Check test environment variable is set

## 📚 More Info

- [SQLite Documentation](https://www.sqlite.org/)
- [Sequelize SQLite Support](https://sequelize.org/docs/v6/other-topics/dialect-specific-features/)
- [Spring Boot H2 Database](https://www.baeldung.com/spring-boot-h2-database) (similar concept)

## 🎓 Understanding `:memory:`

The `:memory:` storage in SQLite means:
- Database lives **in RAM only** (not disk)
- **Extremely fast** - no I/O overhead
- **Ephemeral** - gone when process ends
- **Perfect for testing** - fresh DB per test
- **Garbage collected** - automatic cleanup

This is exactly like Spring Boot's H2 in-memory database!

---

**Summary:** Your tests now run fast, isolated, and ephemeral using SQLite in-memory. Development still uses MySQL. Perfect setup for modern testing! 🚀
