# CI/CD Pipeline Setup Guide

This project is now configured with a complete CI/CD/CD pipeline using GitHub Actions.

## 📋 Files Created

### GitHub Actions
- `.github/workflows/ci.yml` - Main CI/CD pipeline configuration
- `.github/dependabot.yml` - Automated dependency updates

### Configuration
- `.nvmrc` - Node.js version specification (18.14.0)
- `.env.example` - Environment variables template
- `.eslintrc.json` - Code linting rules
- `.prettierrc` - Code formatting rules
- `config/config.json` - **UPDATED** to use environment variables

### Docker
- `Dockerfile` - Multi-stage production build
- `docker-compose.yml` - Local development environment
- `.dockerignore` - Files to exclude from Docker build

### Updated Files
- `package.json` - Added lint/format scripts and dev dependencies
- `.gitignore` - Comprehensive ignore patterns

---

## 🚀 Getting Started

### 1. **Install Dependencies**
```bash
npm install
```

### 2. **Configure Environment Variables**
```bash
# Copy the example file
cp .env.example .env

# Edit with your actual values
nano .env
```

### 3. **Setup GitHub Secrets** (for GitHub Actions)
Go to your GitHub repository → Settings → Secrets and Variables → Actions

Add these secrets:
- `HEROKU_API_KEY` - Heroku API token
- `HEROKU_APP_NAME` - Your Heroku app name
- `HEROKU_EMAIL` - Your Heroku email
- `SNYK_TOKEN` - (Optional) Snyk security scanner token

**Note:** CI/CD tests use ephemeral in-memory SQLite, so no database credentials needed for the pipeline!

---

## 🐳 Docker Setup (Local Development)

### Using Docker Compose
```bash
# Start services
docker-compose up -d

# Run migrations
docker-compose exec app npx sequelize-cli db:migrate

# Run seeders
docker-compose exec app npx sequelize-cli db:seed:all

# View logs
docker-compose logs -f app

# Stop services
docker-compose down
```

### Manual Docker Build
```bash
# Build image
docker build -t freelanzate:latest .

# Run container
docker run -p 8000:8000 \
  -e NODE_ENV=production \
  -e DB_HOST=<host> \
  -e DB_USER=<user> \
  -e DB_PASSWORD=<pass> \
  -e DB_NAME=<db> \
  freelanzate:latest
```

---

## 🧪 Testing & Database

### Ephemeral In-Memory Database
Tests use SQLite in-memory database (`:memory:`) for:
- ✅ **Fast execution** - No disk I/O, no external service needed
- ✅ **Isolated tests** - Fresh database for each test run
- ✅ **Zero setup** - No MySQL service required in CI/CD
- ✅ **Production unchanged** - MySQL still used for development/production

### Run Tests Locally
```bash
# Tests automatically use in-memory SQLite when NODE_ENV=test
NODE_ENV=test npm test

# With coverage
NODE_ENV=test npm run test:coverage
```

### Database Setup in CI/CD

Pipeline automatically:
1. Sets `NODE_ENV=test` 
2. Sequelize uses in-memory SQLite (from config)
3. Runs migrations (creates schema in memory)
4. Seeds data (if seeders exist)
5. Executes tests (isolated, ephemeral database)
6. Tears down (everything cleaned up)

No MySQL service = **Faster, simpler, zero external dependencies**

---

## 📊 CI/CD Pipeline Flow

### Triggers
- On `push` to `main` or `develop` branches
- On `pull_request` to `main` or `develop` branches

### Pipeline Stages

1. **Install & Setup**
   - Checks out code
   - Sets up Node.js (tests with 16.x and 18.x)
   - Installs dependencies with cache

2. **Code Quality**
   - Runs ESLint for code style
   - Static analysis checks

3. **Database & Testing** (Ephemeral In-Memory)
   - Creates SQLite in-memory database (`:memory:`)
   - Runs migrations on ephemeral DB
   - Seeds test data
   - Executes test suite
   - Database cleaned up automatically

4. **Security**
   - Snyk vulnerability scanning
   - Checks for high-severity issues

5. **Deployment** (only on main branch)
   - Automatically deploys to Heroku after tests pass
   - Uses production MySQL connection
   - Requires Heroku credentials in GitHub Secrets

---

## 📱 Local Development

### Using Nodemon for Auto-restart
```bash
npm run dev
```

### Database Management

Migrations:
```bash
npx sequelize-cli db:migrate
npx sequelize-cli db:migrate:undo
npx sequelize-cli db:migrate:undo:all
```

Seeders:
```bash
npx sequelize-cli db:seed:all
npx sequelize-cli db:seed:undo
```

---

## 🔒 Security Best Practices

✅ **Done:**
- Environment variables for all sensitive data
- `.env` file excluded from git
- Removed hardcoded credentials from config
- CI/CD runs security scans (Snyk)

✅ **Recommended:**
1. Enable branch protection on `main` branch
   - Require PR reviews before merge
   - Require status checks to pass

2. Regular dependency updates
   - Dependabot configured for weekly checks

3. Secret rotation
   - Rotate JWT_SECRET and API keys periodically

4. Monitor Snyk alerts
   - Fix high/critical vulnerabilities immediately

---

## 🐛 Troubleshooting

### Database Connection Issues in CI
- Ensure MySQL service is healthy before tests run
- Check GitHub Actions logs for connection errors
- Verify environment variables are set correctly

### Tests Failing Locally but Passing in CI
- Ensure local Node version matches `.nvmrc`
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check database is running and seeded

### Docker Build Failures
- Clear cache: `docker system prune -a`
- Rebuild: `docker-compose down && docker-compose up --build`

---

## 📚 Additional Resources

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Docker Documentation](https://docs.docker.com/)
- [ESLint Configuration](https://eslint.org/docs/rules/)
- [Sequelize Documentation](https://sequelize.org/)

---

## ✅ Next Steps

1. Rename `main` branch if needed (GitHub Actions configured for `main` and `develop`)
2. Add the required GitHub Secrets
3. Create first PR to trigger pipeline test
4. Monitor Actions tab for pipeline execution
5. Fix any failing tests before merging
