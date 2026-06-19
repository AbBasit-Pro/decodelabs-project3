# 🚀 QUICK START GUIDE - DecodeLabs Project 3

## 5-Minute Setup

### Step 1: Verify PostgreSQL is Running
```bash
# Linux/Mac
sudo systemctl start postgresql

# Windows - Check Services or open PostgreSQL GUI
```

### Step 2: Create Database
```bash
sudo -u postgres psql

# Paste these commands in PostgreSQL terminal:
CREATE DATABASE decodelabs_db;
CREATE USER postgres WITH PASSWORD 'password';
GRANT ALL PRIVILEGES ON DATABASE decodelabs_db TO postgres;
\q
```

### Step 3: Install & Configure
```bash
# Navigate to project folder
cd decodelabs-project3

# Install dependencies
npm install

# Create .env file from template
cp .env.example .env

# (Optional) Edit .env if your PostgreSQL password is different
# nano .env
```

### Step 4: Initialize Database Schema
```bash
npm run setup-db
```

### Step 5: Start Server
```bash
npm start
# or for development with auto-reload:
npm run dev
```

✅ Server running on **http://localhost:3000**

---

## Quick Test

### Open another terminal and test the API:

```bash
# Get all users (should return empty array initially)
curl http://localhost:3000/api/users

# Create a user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","phone":"+919876543210"}'

# Create a product
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Product","description":"A test product","price":99.99,"stock_quantity":10}'

# Create an order
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"user_id":1,"items":[{"product_id":1,"quantity":2}]}'
```

---

## Using Postman for Better Testing

1. Open **Postman**
2. Click "Import"
3. Select `Postman_Collection.json` from this project
4. All API endpoints are ready to test!

---

## File Structure Explained

```
decodelabs-project3/
├── server.js              ← Entry point (run npm start)
├── package.json           ← Dependencies
├── .env                   ← Database credentials (create from .env.example)
├── README.md              ← Full documentation
├── QUICK_START.md         ← This file
├── Postman_Collection.json← Import to Postman
│
├── database/
│   ├── connection.js      ← PostgreSQL connection pool
│   └── setup.js           ← Creates all tables (run npm run setup-db)
│
├── controllers/           ← Business logic (CRUD operations)
│   ├── userController.js
│   ├── productController.js
│   └── orderController.js
│
└── routes/                ← API endpoints
    ├── userRoutes.js
    ├── productRoutes.js
    └── orderRoutes.js
```

---

## Key Features

✅ **Parameterized Queries** - Protected against SQL Injection
✅ **Data Constraints** - UNIQUE, NOT NULL, CHECK validations
✅ **Relationships** - 1:1, 1:Many, Many:Many (with junction table)
✅ **Transactions** - Atomic operations for complex flows
✅ **RESTful API** - POST, GET, PUT, DELETE endpoints
✅ **Error Handling** - Proper HTTP status codes and messages

---

## Important Commands

```bash
# Start development server (auto-reload)
npm run dev

# Start production server
npm start

# Initialize database (create all tables)
npm run setup-db

# Install dependencies
npm install

# Reinstall everything
rm -rf node_modules package-lock.json
npm install
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| "Connection refused" | Start PostgreSQL: `sudo systemctl start postgresql` |
| "Database does not exist" | Run: `npm run setup-db` |
| "Permission denied" | Check `.env` credentials match your PostgreSQL user |
| Port 3000 in use | Change PORT in `.env` or stop other servers |

---

## API Quick Reference

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/users` | Create user |
| GET | `/api/users` | List all users |
| GET | `/api/users/:id` | Get one user |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |
| POST | `/api/products` | Create product |
| GET | `/api/products` | List all products |
| POST | `/api/orders` | Create order |
| GET | `/api/orders` | List all orders |
| PUT | `/api/orders/:id/status` | Update order status |

---

## Next Steps

1. ✅ Verify the server is running
2. ✅ Test a few API endpoints
3. ✅ Read `README.md` for detailed documentation
4. ✅ Explore the code to understand database design
5. ✅ Modify and extend for your own projects

---

## Need Help?

📧 Email: decodelabs.tech@gmail.com
🌐 Website: www.decodelabs.tech
☎️ Phone: +91 89330 06408
📍 Location: Greater Lucknow, India

---

**Happy Coding! 🎉**
*- DecodeLabs Team*
