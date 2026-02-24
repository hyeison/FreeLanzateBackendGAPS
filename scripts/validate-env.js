#!/usr/bin/env node

/**
 * Environment Variable Validation Script
 * Ensures all required variables are set for the current environment
 * 
 * Usage: node scripts/validate-env.js
 */

const fs = require('fs');
const path = require('path');
require('dotenv').config();

const REQUIRED_VARS = {
  development: [
    'NODE_ENV',
    'PORT',
    'DB_HOST',
    'DB_USER',
    'DB_PASSWORD',
    'DB_NAME'
  ],
  test: [
    'NODE_ENV'
    // SQLite in-memory doesn't need DB credentials
  ],
  production: [
    'NODE_ENV',
    'PORT',
    'DB_HOST',
    'DB_USER',
    'DB_PASSWORD',
    'DB_NAME',
    'JWT_SECRET'
  ]
};

const OPTIONAL_VARS = [
  'JWT_SECRET',
  'JWT_EXPIRES_IN',
  'EMAIL_USER',
  'EMAIL_PASSWORD',
  'EMAIL_HOST',
  'EMAIL_PORT',
  'PAYPAL_MODE',
  'PAYPAL_CLIENT_ID',
  'PAYPAL_CLIENT_SECRET'
];

const env = process.env.NODE_ENV || 'development';
const required = REQUIRED_VARS[env] || REQUIRED_VARS.development;

console.log(`\n🔍 Validating environment variables for: ${env}\n`);

let errors = [];
let warnings = [];
let success = [];

// Check required variables
required.forEach(variable => {
  if (!process.env[variable]) {
    errors.push(`❌ Missing required variable: ${variable}`);
  } else {
    success.push(`✅ ${variable} is set`);
  }
});

// Check optional variables
OPTIONAL_VARS.forEach(variable => {
  if (!process.env[variable]) {
    warnings.push(`⚠️  Optional variable not set: ${variable}`);
  }
});

// Display results
if (success.length > 0) {
  console.log('Required Variables:');
  success.forEach(msg => console.log(`  ${msg}`));
  console.log('');
}

if (warnings.length > 0) {
  console.log('Optional Variables:');
  warnings.forEach(msg => console.log(`  ${msg}`));
  console.log('');
}

if (errors.length > 0) {
  console.log('Errors:');
  errors.forEach(msg => console.log(`  ${msg}`));
  console.log('\n');
  console.log('📝 Create a .env file based on .env.example:');
  console.log('   cp .env.example .env');
  console.log('\n');
  process.exit(1);
}

console.log(`✨ All required environment variables are set for ${env} environment!\n`);
