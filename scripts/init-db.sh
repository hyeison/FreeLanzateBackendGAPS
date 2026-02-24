#!/bin/bash

# Database Initialization Script
# Usage: ./scripts/init-db.sh
# Sets up the database with migrations and seeders

set -e

echo "🗄️  Initializing database..."

# Get current environment
ENV=${NODE_ENV:-development}
echo "📍 Using environment: $ENV"

# Run migrations
echo "📝 Running migrations..."
npx sequelize-cli db:migrate --env "$ENV" || {
  echo "❌ Migrations failed"
  exit 1
}

echo "✅ Migrations completed"

# Run seeders (optional, only for development/test)
if [ "$ENV" != "production" ]; then
  echo "🌱 Running seeders..."
  npx sequelize-cli db:seed:all --env "$ENV" || {
    echo "⚠️  Seeders failed (this may be expected)"
  }
  echo "✅ Seeders completed"
else
  echo "⏭️  Skipping seeders for production environment"
fi

echo ""
echo "✨ Database initialization complete!"
echo ""
echo "📊 Environment: $ENV"
echo "📍 NODE_ENV: $NODE_ENV"

if [ "$ENV" = "test" ]; then
  echo "💡 Using in-memory SQLite for tests"
fi
