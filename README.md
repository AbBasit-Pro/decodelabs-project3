# DecodeLabs Project 3: Database Integration
## Full Stack Application with Node.js, Express.js & PostgreSQL

![DecodeLabs](https://img.shields.io/badge/DecodeLabs-Project%203-brightgreen)
![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![Express.js](https://img.shields.io/badge/Express.js-4.18+-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-13+-336791)

---

## 📋 Project Overview

This is a **complete, production-ready** Full Stack application demonstrating:
- ✅ Database schema design with relationships (1:1, 1:Many, Many:Many)
- ✅ CRUD operations (Create, Read, Update, Delete)
- ✅ RESTful API with proper HTTP methods
- ✅ SQL Injection prevention using parameterized queries
- ✅ Data integrity constraints (UNIQUE, NOT NULL, CHECK)
- ✅ Transaction management for complex operations
- ✅ Error handling and validation

---

## 🏗️ Project Architecture

```
decodelabs-project3/
├── server.js                    # Express server entry point
├── package.json                 # Dependencies
├── .env.example                 # Environment variables template
├── database/
│   ├── connection.js            # PostgreSQL pool connection
│   └── setup.js                 # Database schema initialization
├── controllers/
│   ├── userController.js        # User CRUD operations
│   ├── productController.js     # Product CRUD operations
│   └── orderController.js       # Order CRUD operations
└── routes/
    ├── userRoutes.js            # User API endpoints
    ├── productRoutes.js         # Product API endpoints
    └── orderRoutes.js           # Order API endpoints
```

---

## 🗄️ Database Schema

### Users Table
```sql
- user_id (PK)
- name (NOT NULL)
- email (UNIQUE, NOT NULL)
- phone
- created_at, updated_at
```

### Products Table
```sql
- product_id (PK)
- name (UNIQUE, NOT NULL)
- description
- price (CHECK > 0)
- stock_quantity (CHECK >= 0)
- created_at, updated_at
```

### Orders Table (1:Many relationship with Users)
```sql
- order_id (PK)
- user_id (FK → users)
- order_date
- total_amount (CHECK >= 0)
- status (PENDING, COMPLETED, CANCELLED)
```

### Order Items Table (Many:Many relationship)
```sql
- order_item_id (PK)
- order_id (FK → orders)
- product_id (FK → products)
- quantity, unit_price
```

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** (v14 or higher)
- **PostgreSQL** (v12 or higher)
- **npm** or **yarn**

### Step 1: Install PostgreSQL

**On Windows/Mac:** Download from [postgresql.org](https://www.postgresql.org/download/)

**On Linux (Ubuntu):**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

### Step 2: Create Database

```bash
# Connect to PostgreSQL
sudo -u postgres psql

# Create database and user
CREATE DATABASE decodelabs_db;
CREATE USER postgres WITH PASSWORD 'password';
ALTER ROLE postgres SET client_encoding TO 'utf8';
ALTER ROLE postgres SET default_transaction_isolation TO 'read committed';
GRANT ALL PRIVILEGES ON DATABASE decodelabs_db TO postgres;
\q
```

### Step 3: Clone & Setup Project

```bash
# Clone or download the project
cd decodelabs-project3

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your PostgreSQL credentials
nano .env
```

### Step 4: Initialize Database

```bash
# Run database setup script
npm run setup-db

# You should see:
# ✅ Users table created
# ✅ Products table created
# ✅ Orders table created
# ✅ Order Items table created
# ✅ Indexes created for performance
```

### Step 5: Start Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start

# You should see:
# ✅ Server running on http://localhost:3000
# ✅ Connected to PostgreSQL Database
```

---

## 📡 API Endpoints

### Users API

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users` | Create new user |
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get user by ID |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

**Create User Example:**
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "phone": "+919876543210"
  }'
```

**Response:**
```json
{
  "message": "User created successfully",
  "user": {
    "user_id": 1,
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "phone": "+919876543210",
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:30:00.000Z"
  }
}
```

### Products API

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/products` | Create new product |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product by ID |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

**Create Product Example:**
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop",
    "description": "High-performance laptop",
    "price": 899.99,
    "stock_quantity": 50
  }'
```

### Orders API

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders` | Create new order |
| GET | `/api/orders` | Get all orders |
| GET | `/api/orders/:id` | Get order with items |
| PUT | `/api/orders/:id/status` | Update order status |
| DELETE | `/api/orders/:id` | Cancel order |

**Create Order Example:**
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": 1,
    "items": [
      {
        "product_id": 1,
        "quantity": 2
      },
      {
        "product_id": 2,
        "quantity": 1
      }
    ]
  }'
```

**Update Order Status:**
```bash
curl -X PUT http://localhost:3000/api/orders/1/status \
  -H "Content-Type: application/json" \
  -d '{"status": "COMPLETED"}'
```

---

## 🔐 Security Features

### 1. **SQL Injection Prevention**
All queries use **parameterized statements** with placeholders:
```javascript
// ✅ SAFE - Uses parameterized query
const result = await db.query(
  'SELECT * FROM users WHERE email = $1',
  [userInput]
);

// ❌ UNSAFE - String concatenation
const result = await db.query(
  'SELECT * FROM users WHERE email = "' + userInput + '"'
);
```

### 2. **Data Constraints**
- **UNIQUE**: Prevents duplicate emails
- **NOT NULL**: Ensures critical fields are always provided
- **CHECK**: Validates data (price > 0, age >= 18, etc.)

### 3. **Input Validation**
All endpoints validate request data before processing.

### 4. **Transaction Management**
Complex operations (like order creation) use transactions to ensure data consistency.

---

## 🧪 Testing the Application

### Test Data Setup

```bash
# Add test users
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Bob Smith","email":"bob@example.com","phone":"+11234567890"}'

curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Carol White","email":"carol@example.com","phone":"+19876543210"}'

# Add test products
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Mouse","description":"Wireless mouse","price":29.99,"stock_quantity":100}'

curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Keyboard","description":"Mechanical keyboard","price":79.99,"stock_quantity":50}'

# Create an order
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"user_id":1,"items":[{"product_id":1,"quantity":2},{"product_id":2,"quantity":1}]}'

# View all orders
curl http://localhost:3000/api/orders
```

---

## 📚 Key Concepts Demonstrated

### 1. **One-to-One Relationship (1:1)**
Users → UserProfiles (can be extended)

### 2. **One-to-Many Relationship (1:Many)**
Users → Orders (one user can have multiple orders)

### 3. **Many-to-Many Relationship (M:M)**
Products ↔ Orders through OrderItems junction table

### 4. **CRUD Operations**
- **CREATE**: INSERT data with validation
- **READ**: SELECT with filtering
- **UPDATE**: Modify existing records
- **DELETE**: Remove records with cascading

### 5. **Transaction Management**
Ensures atomic operations for complex workflows like order creation.

---

## 🐛 Troubleshooting

### "connect ECONNREFUSED"
PostgreSQL is not running.
```bash
# Start PostgreSQL
sudo systemctl start postgresql  # Linux
# or use PostgreSQL app on Mac/Windows
```

### "Error: connect EAUTH invalid username/password"
Check your `.env` file database credentials.
```bash
nano .env
# Verify DB_USER and DB_PASSWORD match your PostgreSQL setup
```

### "Error: database decodelabs_db does not exist"
Create the database:
```bash
sudo -u postgres psql
CREATE DATABASE decodelabs_db;
\q
npm run setup-db
```

---

## 📝 Project Checklist

- ✅ Database schema design with relationships
- ✅ CRUD operations for all entities
- ✅ RESTful API endpoints
- ✅ Parameterized queries (SQL injection prevention)
- ✅ Data validation and constraints
- ✅ Error handling
- ✅ Transaction management
- ✅ Performance indexes
- ✅ Complete documentation

---

## 🎓 Learning Resources

- **PostgreSQL Docs**: https://www.postgresql.org/docs/
- **Express.js Guide**: https://expressjs.com/
- **Node.js pg module**: https://github.com/brianc/node-postgres
- **REST API Best Practices**: https://restfulapi.net/

---

## 📞 Support

For issues or questions:
- 📧 Email: decodelabs.tech@gmail.com
- 🌐 Website: www.decodelabs.tech
- 📍 Location: Greater Lucknow, India
- ☎️ Phone: +91 89330 06408

---

## 📜 License

MIT License - Feel free to use this project for learning and development.

---

**Created with ❤️ by DecodeLabs | Batch 2026**

*Your journey to becoming a professional engineer begins here, right now, with the very first table you define today.*
