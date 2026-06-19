# 🗄️ HOW TO RUN & SETUP DATABASE - PostgreSQL

## Choose Your Operating System

---

## 🖥️ WINDOWS

### Step 1: Download PostgreSQL
1. Go to: https://www.postgresql.org/download/windows/
2. Click **"Download the installer"**
3. Choose version **14 or higher**

### Step 2: Install PostgreSQL
1. Run the installer
2. Choose installation directory (default is fine)
3. **Set Password**: Use `password` (to match .env file)
4. Port: Keep `5432`
5. Locale: Select your language
6. Click **Finish**

### Step 3: Verify Installation
- PostgreSQL should start automatically
- Open **pgAdmin** (desktop app that installed)
- Or use Command Prompt:
```bash
psql --version
```

### Step 4: Create Database
```bash
# Open Command Prompt and run:
psql -U postgres

# In PostgreSQL terminal, paste:
CREATE DATABASE decodelabs_db;
CREATE USER postgres WITH PASSWORD 'password';
ALTER ROLE postgres SET client_encoding TO 'utf8';
ALTER ROLE postgres SET default_transaction_isolation TO 'read committed';
GRANT ALL PRIVILEGES ON DATABASE decodelabs_db TO postgres;
\q
```

### Step 5: Connect from Node.js
```bash
# In your project folder
npm install
npm run setup-db
```

---

## 🍎 macOS

### Option A: Using Homebrew (Recommended)

```bash
# Step 1: Install Homebrew (if not installed)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Step 2: Install PostgreSQL
brew install postgresql

# Step 3: Start PostgreSQL service
brew services start postgresql

# Step 4: Verify installation
psql --version
```

### Option B: Download Installer

1. Go to: https://www.postgresql.org/download/macos/
2. Download **PostgreSQL App**
3. Drag to Applications folder
4. Open PostgreSQL.app
5. Click "Open psql"

### Step 5: Create Database

```bash
# Open Terminal and run:
psql -U postgres

# In PostgreSQL terminal:
CREATE DATABASE decodelabs_db;
CREATE USER postgres WITH PASSWORD 'password';
ALTER ROLE postgres SET client_encoding TO 'utf8';
ALTER ROLE postgres SET default_transaction_isolation TO 'read committed';
GRANT ALL PRIVILEGES ON DATABASE decodelabs_db TO postgres;
\q
```

### Step 6: Start Node.js Project

```bash
cd decodelabs-project3
npm install
npm run setup-db
npm start
```

---

## 🐧 LINUX (Ubuntu/Debian)

### Step 1: Update System
```bash
sudo apt update
sudo apt upgrade -y
```

### Step 2: Install PostgreSQL
```bash
sudo apt install postgresql postgresql-contrib -y
```

### Step 3: Start PostgreSQL Service
```bash
sudo systemctl start postgresql
sudo systemctl enable postgresql  # Auto-start on boot
```

### Step 4: Verify Installation
```bash
psql --version
sudo systemctl status postgresql
```

### Step 5: Create Database & User
```bash
# Connect as default postgres user
sudo -u postgres psql

# In PostgreSQL terminal, paste:
CREATE DATABASE decodelabs_db;
CREATE USER postgres WITH PASSWORD 'password';
ALTER ROLE postgres SET client_encoding TO 'utf8';
ALTER ROLE postgres SET default_transaction_isolation TO 'read committed';
GRANT ALL PRIVILEGES ON DATABASE decodelabs_db TO postgres;
\q
```

### Step 6: Start Node.js Project
```bash
cd decodelabs-project3
npm install
npm run setup-db
npm start
```

---

## ☁️ ALTERNATIVE: Using Online PostgreSQL (No Installation)

If you don't want to install PostgreSQL locally:

### Option 1: Neon (Recommended for beginners)

1. Go to: https://console.neon.tech/
2. Sign up with email
3. Create a project
4. Copy connection string
5. Update `.env` file:
```
DB_HOST=xxxxx.neon.tech
DB_USER=xxxxx
DB_PASSWORD=xxxxx
DB_NAME=neondb
```

### Option 2: Railway.app

1. Go to: https://railway.app/
2. Sign up
3. Add PostgreSQL database
4. Get connection details
5. Update `.env`

---

## ✅ Verify Database is Running

### Windows
```bash
# Command Prompt
psql -U postgres -d decodelabs_db -c "SELECT version();"
```

### macOS / Linux
```bash
sudo -u postgres psql -d decodelabs_db -c "SELECT version();"
```

Should show PostgreSQL version.

---

## 🔧 Setup Node.js Project (After DB is Ready)

```bash
# Step 1: Navigate to project
cd decodelabs-project3

# Step 2: Install Node dependencies
npm install

# Step 3: Create .env file
cp .env.example .env

# Step 4: Check .env has correct DB credentials
# Default: DB_HOST=localhost, DB_USER=postgres, DB_PASSWORD=password

# Step 5: Create all database tables automatically
npm run setup-db

# You should see:
# ✅ Users table created
# ✅ Products table created
# ✅ Orders table created
# ✅ Order Items table created
# ✅ Indexes created for performance
# ✅ Database setup completed successfully!
```

---

## 🚀 Start the Server

```bash
# Development mode (auto-reload on code changes)
npm run dev

# OR production mode
npm start

# You should see:
# ✅ Server running on http://localhost:3000
# ✅ Connected to PostgreSQL Database
```

---

## 🧪 Test the Database Connection

### In another terminal:

```bash
# Get all users (should return empty array)
curl http://localhost:3000/api/users

# Create a test user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","phone":"+919876543210"}'

# Get all users (should now show 1 user)
curl http://localhost:3000/api/users
```

---

## 🐛 Troubleshooting

### Problem: "FATAL: Ident authentication failed for user "postgres""

**Solution:**
```bash
# Edit PostgreSQL config
sudo nano /etc/postgresql/14/main/pg_hba.conf

# Find this line:
# local   all             postgres                                peer

# Change "peer" to "md5":
# local   all             postgres                                md5

# Save and restart
sudo systemctl restart postgresql
```

### Problem: "Error: connect ECONNREFUSED 127.0.0.1:5432"

**PostgreSQL is not running!**

```bash
# Windows: Check Services or restart PostgreSQL
# macOS: brew services start postgresql
# Linux: sudo systemctl start postgresql
```

### Problem: "Database decodelabs_db does not exist"

**Create it:**
```bash
sudo -u postgres psql

# In PostgreSQL:
CREATE DATABASE decodelabs_db;
GRANT ALL PRIVILEGES ON DATABASE decodelabs_db TO postgres;
\q

# Then run:
npm run setup-db
```

### Problem: "Error: invalid password for user postgres"

**Your password doesn't match .env**

Check `.env` file:
```
DB_PASSWORD=password
```

Or create new user with correct password:
```bash
sudo -u postgres psql

# Reset password
ALTER USER postgres WITH PASSWORD 'your_password';
\q

# Update .env with your_password
nano .env
```

---

## 📋 Quick Reference - All Commands

```bash
# PostgreSQL Service Management
sudo systemctl start postgresql      # Linux - Start
sudo systemctl stop postgresql       # Linux - Stop
sudo systemctl restart postgresql    # Linux - Restart

brew services start postgresql       # macOS - Start
brew services stop postgresql        # macOS - Stop

# Connect to Database
psql -U postgres
psql -U postgres -d decodelabs_db

# Node.js Project
npm install                          # Install dependencies
npm run setup-db                     # Create database tables
npm start                            # Start server
npm run dev                          # Development mode

# Test API
curl http://localhost:3000/api/users
```

---

## 📚 PostgreSQL Useful Commands (Inside psql)

```sql
-- List all databases
\l

-- Connect to database
\c decodelabs_db

-- List all tables
\dt

-- Describe a table
\d users

-- Show all data in table
SELECT * FROM users;

-- Exit PostgreSQL
\q
```

---

## ✨ Summary

1. **Install PostgreSQL** (Windows/macOS/Linux)
2. **Start PostgreSQL service**
3. **Create database** (decodelabs_db)
4. **Run npm run setup-db** (creates tables)
5. **Run npm start** (start server)
6. **Test with curl or Postman**

Done! ✅

---

## 🆘 Still Having Issues?

**Check these files:**
- `.env` - PostgreSQL credentials
- `database/connection.js` - Connection pool settings
- `database/setup.js` - Table creation script

**Or contact:**
- 📧 decodelabs.tech@gmail.com
- 📍 www.decodelabs.tech
- ☎️ +91 89330 06408
