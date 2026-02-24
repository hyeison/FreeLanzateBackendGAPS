# GitHub Actions CI/CD Troubleshooting Guide

## Common Issues & Solutions

### 🔴 Database Connection Failures

**Error:** `connect ECONNREFUSED 127.0.0.1:3306`

**Solutions:**
1. Check MySQL service started in Actions logs
2. Verify health check passes (wait-for-mysql step)
3. Ensure DB environment variables match workflow

```yaml
# Check in workflow:
- name: Wait for MySQL
  run: until mysqladmin ping -h 127.0.0.1 -u testuser -ptestpass; do sleep 1; done
```

### 🔴 Permission Denied Errors

**Error:** `Error: EACCES: permission denied`

**Solutions:**
1. Don't run Docker commands without sudo in workflows
2. Use proper file permissions in Dockerfile
3. Ensure pre-commit hook is executable:
   ```bash
   chmod +x scripts/pre-commit.hook
   ```

### 🔴 Mocha Tests Timing Out

**Error:** `Error: Timeout of 10000ms exceeded`

**Solutions:**
1. Increase test timeout in package.json:
   ```json
   "test": "mocha ./tests/**/*Test.js --timeout 15000"
   ```
2. Ensure database migrations complete before tests
3. Check test file doesn't have blocking operations

### 🔴 Node Version Mismatch

**Error:** Version-related errors in tests

**Solutions:**
1. Verify `.nvmrc` matches your setup: `cat .nvmrc`
2. Install correct version: `nvm install 18`
3. Update matrix in workflow if supporting multiple versions

### 🔴 Environment Variables Not Found

**Error:** `Error: Cannot find module 'dotenv'` or undefined env vars

**Solutions:**
1. Ensure `dotenv` is in dependencies (it is)
2. Call `require('dotenv').config()` early in app.js
3. Add variables to GitHub Secrets (not in .env)
4. Set env vars in workflow:
   ```yaml
   env:
     NODE_ENV: test
     DB_HOST: 127.0.0.1
   ```

### 🔴 npm Install Fails

**Error:** `ERR! code ERESOLVE` - dependency conflicts

**Solutions:**
1. Update package-lock.json:
   ```bash
   rm package-lock.json
   npm install
   ```
2. Use npm's legacy peer deps:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Update conflicting packages

### 🔴 Linting Fails in CI but Not Locally

**Error:** Different ESLint results

**Solutions:**
1. Ensure local ESLint version matches (check package.json)
2. Run `npm run lint:fix` before committing
3. Check `.eslintrc.json` is not in .gitignore
4. Force fresh install: `npm ci` (what CI uses)

### 🔴 Deployment Fails

**Error:** `Heroku deployment failed`

**Solutions:**
1. Verify Heroku secrets exist:
   - `HEROKU_API_KEY`
   - `HEROKU_APP_NAME`
   - `HEROKU_EMAIL`
2. Check Heroku app exists and username has access
3. Ensure all required Config Vars set in Heroku dashboard
4. Check build logs on Heroku: `heroku logs --tail --app <app-name>`

### 🔴 Snyk Security Scanner Fails

**Error:** `Vulnerabilities found` - deployment blocked

**Solutions:**
1. Add `SNYK_TOKEN` to GitHub Secrets
2. Review vulnerabilities: `npm audit`
3. Update packages: `npm update`
4. For known safe vulnerabilities, add to Snyk policy
5. Temporarily allow failure during development:
   ```yaml
   continue-on-error: true
   ```

---

## 📊 Debugging in Workflows

### Enable Debug Logging
```bash
# Run workflow in debug mode
ACTIONS_STEP_DEBUG=true
```

### Check Workflow Syntax
```bash
# Validate workflow file (requires GitHub CLI)
gh workflow view .github/workflows/ci.yml --format yaml
```

### View Logs
1. Go to GitHub repo → Actions tab
2. Click on failed workflow run
3. Expand "Run tests" or failed step
4. Check detailed output

### Add Custom Logging
```yaml
- name: Debug Info
  if: failure()
  run: |
    echo "Node version: $(node --version)"
    echo "npm version: $(npm --version)"
    npm ls
    env | grep DB_
```

---

## ⚡ Performance Optimization

### Cache Dependencies
```yaml
- uses: actions/setup-node@v3
  with:
    node-version: 18
    cache: 'npm'  # Caches node_modules
```

### Conditional Execution
```yaml
- name: Deploy
  if: github.ref == 'refs/heads/main'
  # Only runs on main branch
```

### Parallel Jobs
```yaml
jobs:
  lint:
    runs-on: ubuntu-latest
    # Runs in parallel
  test:
    runs-on: ubuntu-latest
    # Runs in parallel
  deploy:
    needs: [lint, test]  # Wait for both
```

---

## 🔐 Security Checklist

- [ ] All secrets added to GitHub (no hardcoded values)
- [ ] Branch protection rules enabled on `main`
- [ ] Require PR reviews before merge
- [ ] Require status checks to pass
- [ ] Dismiss stale PR approvals on new commits
- [ ] Snyk token configured for vulnerability scanning
- [ ] .env never committed to git
- [ ] Regular dependency updates via Dependabot

---

## 📞 Getting Help

1. Check workflow run logs in GitHub Actions tab
2. Run same commands locally to reproduce
3. Check GitHub Actions documentation: https://docs.github.com/en/actions
4. Test database locally with: `docker-compose up`
