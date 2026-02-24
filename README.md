# 🚀 FreeLanzate Backend

**Backend** for the FreeLanzate freelance marketplace platform. Built with Node.js, Express, and Sequelize.

Part of the Software Engineering II course (Ingeniería de Software II), 2022-I.

## ✨ Features

- 👤 **User Management** - Registration, authentication, profiles
- 💼 **Freelancer Profiles** - Freelancer portfolios and ratings
- 📝 **Job Postings** - Create and browse freelance jobs
- ⭐ **Reviews & Ratings** - User feedback system
- 🛒 **Shopping Cart** - Order management system
- 💳 **Payment Integration** - PayPal integration
- 📧 **Email Notifications** - Nodemailer integration
- 🔐 **JWT Authentication** - Secure token-based auth
- 🧪 **Automated Testing** - Mocha + Chai test suite
- 🚀 **CI/CD Pipeline** - GitHub Actions automation

## 🛠️ Tech Stack

| Component | Technology |
|-----------|-----------|
| **Runtime** | Node.js 18.x |
| **Framework** | Express.js 4.x |
| **ORM** | Sequelize 6.x |
| **Databases** | MySQL (dev/prod), SQLite (test) |
| **Authentication** | JWT (njwt) |
| **Testing** | Mocha, Chai, chai-http |
| **Code Quality** | ESLint, Prettier |
| **CI/CD** | GitHub Actions |
| **Container** | Docker, Docker Compose |

## 🚀 Quick Start

### Prerequisites

- Node.js >= 16.0.0
- npm >= 8.0.0
- MySQL 8.0+ (for development)
- Docker & Docker Compose (optional, recommended)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd FreeLanzateBackendGAPS

# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Edit with your configuration
nano .env
```

### Development with Docker Compose (Recommended)

```bash
# Start MySQL + app
docker-compose up -d

# Initialize database (migrations + seeders)
npm run db:init

# Start development server
npm run dev

# Access the API at http://localhost:8000
```

### Development with Local MySQL

```bash
# Ensure MySQL is running locally
mysql -u root -p

# Initialize database
npm run db:init

# Start development server
npm run dev
```

### Running Tests

```bash
# Run all tests (uses in-memory SQLite)
npm test

# Run with coverage
npm run test:coverage

# Run specific test file
npx mocha tests/Login/loginTest.js
```

## 📁 Project Structure

```
FreeLanzateBackendGAPS/
├── app.js                 # Express app entry point
├── config/
│   └── config.json        # Database configuration
├── controllers/           # Route handlers
├── models/                # Sequelize models
├── routes/                # API routes
├── seeders/               # Database seeders
├── migrations/            # Database migrations
├── tests/                 # Test suite
├── .github/
│   └── workflows/
│       └── ci.yml         # GitHub Actions CI/CD
├── docker-compose.yml     # Docker Compose setup
├── Dockerfile             # Container image
└── package.json           # Dependencies & scripts
```

## 📚 Documentation

### Getting Started
- **[DATABASE_SETUP.md](DATABASE_SETUP.md)** - Database configuration and management
- **[CONTRIBUTING.md](CONTRIBUTING.md)** - Development workflow and contribution guide
- **[CI_CD_SETUP.md](CI_CD_SETUP.md)** - CI/CD pipeline documentation

### Reference
- **[.github/EPHEMERAL_DB.md](.github/EPHEMERAL_DB.md)** - In-memory SQLite testing
- **[.github/TROUBLESHOOTING.md](.github/TROUBLESHOOTING.md)** - Common issues and solutions

## 🧪 Testing Strategy

### Test Database
- **Type**: SQLite in-memory (`:memory:`)
- **Ephemeral**: Fresh database for each test run
- **Fast**: No external service or network I/O
- **Isolated**: Tests don't affect each other

Tests automatically use ephemeral SQLite. No configuration needed!

```bash
# Run tests
npm test

# Tests use in-memory SQLite automatically
```

## 📝 Available Scripts

```bash
# Development
npm run dev              # Start server with auto-reload
npm start              # Start production server

# Testing
npm test               # Run tests
npm run test:coverage  # Run with coverage report

# Code Quality
npm run lint           # Check code style
npm run lint:fix       # Auto-fix style issues
npm run format         # Format all files

# Database
npm run db:init        # Initialize database (dev)
npm run db:init:test   # Initialize database (test)
npm run db:migrate     # Run migrations
npm run db:seed        # Run seeders

# Validation
npm run validate-env   # Check environment variables

# Documentation
npm run doc            # Generate JSDoc documentation
```

## 🔐 Environment Variables

Required variables (copy from `.env.example`):

```bash
# Development
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=root
DB_NAME=freelanzate
PORT=8000

# Optional
JWT_SECRET=your_secret_key
PAYPAL_MODE=sandbox
EMAIL_USER=your_email@gmail.com
```

See `.env.example` for all available options.

## 🚀 Deployment

### Heroku
```bash
# Create Heroku app
heroku create your-app-name

# Set environment variables
heroku config:set NODE_ENV=production DB_HOST=... DB_USER=... DB_PASSWORD=...

# Deploy
git push heroku main
```

### Docker
```bash
# Build image
docker build -t freelanzate:latest .

# Run container
docker run -p 8000:8000 \
  -e DB_HOST=your-mysql-host \
  -e DB_USER=root \
  -e DB_PASSWORD=password \
  freelanzate:latest
```

## 📊 API Endpoints

### Authentication
- `POST /register` - User registration
- `POST /register/freelancer` - Freelancer registration
- `POST /login` - User login

### Users
- `GET /users` - List all users
- `GET /user/:id` - Get user by ID
- `POST /users/create` - Create user
- `POST /user/:id/update` - Update user
- `DELETE /user/:id/delete` - Delete user

### Posts (Jobs)
- `GET /post/getAll` - List all jobs
- `POST /post/create` - Create job posting
- `GET /post/:id/:cat/related` - Get related jobs
- `POST /post/:id/update` - Update job
- `DELETE /post/:id/delete` - Delete job

### Categories
- `GET /categories` - List all categories
- `GET /categories/:id` - Get jobs by category

### Orders & Shopping
- `GET /profile/:id/orders` - Get user orders
- Shopping cart and payment integration

See [docs/docs.md](docs/docs.md) for complete API documentation.

## 🐛 Troubleshooting

### Common Issues

**"Cannot find module 'sequelize'"**
```bash
npm install
```

**"Error: connect ECONNREFUSED"**
```bash
docker-compose up -d  # Start MySQL
```

**Tests failing**
```bash
npm run validate-env  # Check environment
npm test             # Run tests
```

See [.github/TROUBLESHOOTING.md](.github/TROUBLESHOOTING.md) for more help.

## 🤝 Contributing

We follow standard Git flow. See [CONTRIBUTING.md](CONTRIBUTING.md) for:
- Setting up development environment
- Code style guidelines
- Testing requirements
- Pull request process
- Deployment workflow

### Quick Contribution Steps

1. Create feature branch: `git checkout -b feature/amazing-feature`
2. Make changes and test: `npm test && npm run lint:fix`
3. Commit with descriptive message: `git commit -m "feat: add amazing feature"`
4. Push to branch: `git push origin feature/amazing-feature`
5. Create Pull Request on GitHub
6. Wait for CI/CD to pass ✅ and code review

## 📈 CI/CD Pipeline

Automated testing and deployment via GitHub Actions:

- ✅ **Test**: Run test suite on SQLite
- ✅ **Lint**: Check code quality with ESLint
- ✅ **Security**: Scan dependencies with Snyk
- ✅ **Deploy**: Auto-deploy to Heroku (main branch)

See [CI_CD_SETUP.md](CI_CD_SETUP.md) for details.

## 📄 License

UNLICENSED - Educational project

## 👥 Authors

- Software Engineering II Course Team
- Ingeniería de Software II, 2022-I

## 🔗 Related Resources

- [Sequelize ORM](https://sequelize.org/)
- [Express.js](https://expressjs.com/)
- [JWT Authentication](https://jwt.io/)
- [Mocha Testing](https://mochajs.org/)
- [Docker Documentation](https://docs.docker.com/)

---

**Made with ❤️ for the FreeLanzate community**

For questions or issues, please check the documentation or create an issue on GitHub.

