# CONTRIBUTING.md

## Getting Started

### Prerequisites
- Node.js 18.x (check `.nvmrc`)
- npm 8.x or higher
- MySQL 8.0 or higher
- Docker & Docker Compose (optional, for local MySQL)

### Setup
```bash
# Clone the repository
git clone <repo-url>
cd FreeLanzateBackendGAPS

# Use correct Node version
nvm use

# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Edit with your local database details
nano .env
```

### Running Locally

**Option 1: Local MySQL**
```bash
# Ensure MySQL is running locally
# Update DB_HOST, DB_USER, DB_PASSWORD in .env

# Run migrations
npx sequelize-cli db:migrate

# Run seeders
npx sequelize-cli db:seed:all

# Start development server
npm run dev
```

**Option 2: Docker Compose (Recommended)**
```bash
# Start MySQL and app
docker-compose up

# In another terminal, run migrations
docker-compose exec app npx sequelize-cli db:migrate
docker-compose exec app npx sequelize-cli db:seed:all
```

### Code Quality

Before committing, ensure:
```bash
# Check code style
npm run lint

# Auto-fix style issues
npm run lint:fix

# Format code
npm run format

# Run tests
npm test

# Or use the pre-commit hook
cp scripts/pre-commit.hook .git/hooks/pre-commit
chmod +x .git/hooks/pre-commit
```

## Development Workflow

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b bugfix/issue-description
   ```

2. **Make your changes**
   - Write tests for new functionality
   - Update documentation if needed
   - Follow ESLint rules

3. **Test locally**
   ```bash
   npm test
   npm run lint:fix
   ```

4. **Commit with clear messages**
   ```bash
   git commit -m "feat: add user authentication"
   # Types: feat, fix, docs, style, refactor, test, chore
   ```

5. **Push to GitHub**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create Pull Request**
   - Use PR template
   - Describe what and why you changed
   - Link related issues

## Code Style

We use ESLint and Prettier. Configuration in:
- `.eslintrc.json` - Linting rules
- `.prettierrc` - Formatting rules

Key principles:
- 4-space indentation
- Single quotes for strings
- Semicolons required
- No trailing commas
- Clear variable names

## Testing

### Writing Tests

Tests go in `/tests` directory, organized by feature:

```javascript
// Example test file: tests/Users/userTest.js
let chai = require('chai');
let chaiHttp = require('chai-http');
const expect = require('chai').expect;

chai.use(chaiHttp);

describe('User Creation', () => {
    it('Should create a new user', (done) => {
        chai.request(app)
            .post('/users/create')
            .send({
                email: 'test@example.com',
                password: 'password123'
            })
            .end(function (err, res) {
                expect(res).to.have.status(201);
                done();
            });
    });
});
```

### Running Tests
```bash
# Run all tests (uses ephemeral in-memory SQLite)
npm test

# Run specific test file
npx mocha tests/Users/userTest.js

# Run with coverage
npm run test:coverage
```

**Database for Tests:** Tests automatically use SQLite in-memory database (`:memory:`) for ephemeral, isolated testing. No external database needed - each test run gets a fresh database that's automatically cleaned up.

## Database Changes

### Creating Migrations
```bash
npx sequelize-cli migration:generate --name migration-name
```

Edit the generated file in `/migrations/`

Apply migration:
```bash
npx sequelize-cli db:migrate
```

### Creating Seeders
```bash
npx sequelize-cli seed:generate --name seeder-name
```

Edit the generated file in `/seeders/`

Run seeders:
```bash
npx sequelize-cli db:seed:all
```

## Commit Message Format

Follow Conventional Commits:
```
<type>(<scope>): <subject>

<body>

<footer>
```

Types:
- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only
- `style`: Changes that don't affect code meaning (formatting)
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `test`: Adding or updating tests
- `chore`: Build process, dependencies, tooling

Example:
```
feat(auth): add JWT token refresh endpoint

Allows users to refresh expired tokens without re-logging in.
Tokens expire after 24 hours.

Fixes #123
```

## API Documentation

API docs are generated with JSDoc:
```bash
npm run doc
```

When writing API endpoints, include JSDoc comments:
```javascript
/**
 * Create a new user
 * @route POST /users/create
 * @param {Object} req - Express request object
 * @param {string} req.body.email - User email
 * @param {string} req.body.password - User password
 * @returns {Object} Created user object
 * @throws {Error} Validation error
 */
router.post('/users/create', UserController.create);
```

## Troubleshooting

### Port Already in Use
```bash
# Find process using port 8000
lsof -i :8000

# Kill process
kill -9 <PID>
```

### Database Connection Issues
```bash
# Check MySQL is running
mysql -u root -p

# Check .env variables match your setup
cat .env | grep DB_

# Reset database
npx sequelize-cli db:drop
npx sequelize-cli db:create
npx sequelize-cli db:migrate
```

### Node Modules Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Getting Help

- **Code Questions**: Create an issue with the `question` label
- **Bug Reports**: Use the bug report template
- **Feature Requests**: Create an issue with the `enhancement` label
- **Slack/Discord**: Reach out to the team

## Review Process

All PRs require:
- ✅ Passing CI/CD pipeline (GitHub Actions)
- ✅ At least 1 code review approval
- ✅ ESLint passing
- ✅ Tests passing
- ✅ No security vulnerabilities (Snyk)

## Deployment

Merging to `main` automatically:
1. Runs full CI/CD pipeline
2. Deploys to Heroku if all checks pass
3. Runs production database migrations

Ensure all tests pass before merging to `main`!

---

Thank you for contributing! 🎉
