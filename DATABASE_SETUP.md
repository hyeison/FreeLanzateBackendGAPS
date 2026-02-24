# Database Setup & Configuration Guide

## 🎯 Overview

FreeLanzate uses different databases for different environments:

| Environment | Database | Purpose |
|-------------|----------|---------|
| **Development** | MySQL | Local development with persistent data |
| **Testing** | SQLite (`:memory:`) | Fast, isolated, ephemeral tests |
| **Production** | MySQL | Cloud database with persistence |

## 🚀 Quick Start

### 1. Copy Environment Variables
```bash
cp .env.example .env
```

### 2. Configure for Your Environment

**Development (Local MySQL):**
```bash
# .env file (default)
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=root
DB_NAME=freelanzate
```

### 3. Initialize Database

```bash
# Initialize with migrations and seeders
npm run db:init

# Or run separately:
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
```

### 4. Validate Configuration
```bash
npm run validate-env
```

### 5. Start Development Server
```bash
npm run dev
```

## 🔄 Database Environments

### Development Environment

**Requirements:**
- MySQL 8.0+ running locally
- `.env` configured with local credentials

**Setup:**
```bash
# 1. Ensure MySQL is running
mysql -u root -p

# 2. Set environment
export NODE_ENV=development

# 3. Initialize database
npm run db:init

# 4. Start server
npm run dev
```

**Database will:**
- Use persistent storage in `freelanzate` database
- Load seed data for development
- Allow manual schema updates

### Test Environment

**No setup required!**

**Test database is:**
- ✅ SQLite in-memory (`:memory:`)
- ✅ Ephemeral (fresh for each test run)
- ✅ Isolated (no external service)
- ✅ Fast (no network I/O)

**Run tests anytime:**
```bash
npm test
```

**What happens:**
1. Sequelize creates in-memory SQLite database
2. Migrations run automatically
3. Seeders load test data
4. Tests execute
5. Database cleaned up automatically

### Production Environment

**Requirements:**
- Remote MySQL database (Heroku, AWS RDS, etc.)
- All credentials in environment variables
- `NODE_ENV=production`

**Configuration:**
```bash
# Set all required environment variables
export NODE_ENV=production
export DB_HOST=your-production-host.com
export DB_USER=prod_user
export DB_PASSWORD=secure_password
export DB_NAME=freelanzate_prod
export JWT_SECRET=your-secret-key
```

## 📝 Database Management

### Migrations

**Create a new migration:**
```bash
npx sequelize-cli migration:generate --name migration-name
```

**Run migrations:**
```bash
npm run db:migrate
```

**Undo last migration:**
```bash
npx sequelize-cli db:migrate:undo
```

**Undo all migrations:**
```bash
npx sequelize-cli db:migrate:undo:all
```

### Seeders

**Create a new seeder:**
```bash
npx sequelize-cli seed:generate --name seeder-name
```

**Run all seeders:**
```bash
npx sequelize-cli db:seed:all
```

**Undo specific seeder:**
```bash
npx sequelize-cli db:seed:undo --seed seeder-name.js
```

**Undo all seeders:**
```bash
npx sequelize-cli db:seed:undo:all
```

## 🐳 Docker Compose (Recommended for Development)

### Start Services

```bash
# Start MySQL + app in background
docker-compose up -d

# Run migrations
docker-compose exec app npm run db:init

# View logs
docker-compose logs -f app
```

### Access MySQL

```bash
# Connect to MySQL in container
docker-compose exec mysql mysql -u freelanzate_user -p freelanzate

# Password: freelanzate_pass
```

### Stop Services

```bash
docker-compose down

# With volume cleanup
docker-compose down -v
```

## ✅ Validation & Health Checks

### Validate Environment

```bash
npm run validate-env
```

This verifies:
- ✅ All required variables are set
- ✅ Environment-specific configuration
- ⚠️ Optional variables status

### Test Database Connection

```bash
# Will attempt to connect
npm test
```

If migrations/seeders fail, you'll see errors before tests run.

## 🆘 Troubleshooting

### "Error: connect ECONNREFUSED"

**Problem:** MySQL isn't running or credentials are wrong

**Solutions:**
```bash
# Check MySQL is running
mysql -u root -p

# Or use Docker Compose
docker-compose up -d

# Verify .env credentials match your MySQL setup
cat .env
```

### "Error: SequelizeAccessDeniedError"

**Problem:** Database credentials are incorrect

**Solutions:**
```bash
# Check MySQL user exists and has permissions
mysql -u root -p

# Create user if needed:
CREATE USER 'root'@'localhost' IDENTIFIED BY 'root';
GRANT ALL PRIVILEGES ON freelanzate.* TO 'root'@'localhost';
FLUSH PRIVILEGES;
```

### "Error: Unknown database 'freelanzate'"

**Problem:** Database doesn't exist

**Solutions:**
```bash
# Create database manually
mysql -u root -p
CREATE DATABASE freelanzate;

# Or init will create it during migration
npm run db:init
```

### Tests Failing with SQLite

**Problem:** Tests using wrong database

**Solutions:**
```bash
# Ensure NODE_ENV is test
export NODE_ENV=test
npm test

# Check config loads in-memory SQLite
npm run validate-env

# In config/config.json, verify:
# "test": { "dialect": "sqlite", "storage": ":memory:" }
```

## 📊 Database Schema

Current databases created:
- `Users` - User accounts and profiles
- `Posts` - Freelance job postings
- `PostCategories` - Job categories
- `Freelancers` - Freelancer profiles
- `Reviews` - User reviews
- `ShoppingSession` - Shopping cart sessions
- `CartItems` - Items in shopping carts
- `OrderDetails` - Order information
- `OrderItems` - Items in orders

## 🔐 Security Notes

- **Never commit `.env` file** - it contains sensitive data
- **Use `.env.example`** as template for team
- **Rotate credentials periodically** in production
- **Use strong passwords** for production database
- **Enable SSL/TLS** for production connections
- **Limit database user permissions** to specific databases

## 📚 Additional Resources

- [Sequelize Documentation](https://sequelize.org/)
- [SQLite Documentation](https://www.sqlite.org/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Docker Compose Reference](https://docs.docker.com/compose/)

## 🎓 Environment Variable Reference

```bash
# Required for development
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=root
DB_NAME=freelanzate

# Required for production
JWT_SECRET=your-secure-key

# Optional
PAYPAL_MODE=sandbox
PAYPAL_CLIENT_ID=your-id
PAYPAL_CLIENT_SECRET=your-secret
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-password
```

---

**Summary:** Use Docker Compose for development, MySQL for production, SQLite in-memory for testing. All automated by environment detection! 🚀
