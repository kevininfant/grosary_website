# Grosary Backend API

Professional Node.js backend with MongoDB for the Grosary grocery application.

## Features

- ✅ **Authentication & Authorization** - JWT-based auth with role-based access control
- ✅ **User Management** - Register, login, profile management
- ✅ **Product Management** - CRUD operations with category filtering
- ✅ **Order Management** - Create orders, track status, view history
- ✅ **Admin Panel** - Admin-only routes for managing products and orders
- ✅ **MongoDB Integration** - Mongoose ODM with schema validation
- ✅ **Error Handling** - Centralized error handling middleware
- ✅ **Security** - Password hashing with bcrypt, JWT tokens

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **Validation**: express-validator
- **Environment**: dotenv

## Project Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection
├── models/
│   ├── User.js              # User schema
│   ├── Product.js           # Product schema
│   └── Order.js             # Order schema
├── controllers/
│   ├── authController.js    # Auth logic
│   ├── productController.js # Product logic
│   └── orderController.js   # Order logic
├── routes/
│   ├── authRoutes.js        # Auth endpoints
│   ├── productRoutes.js     # Product endpoints
│   └── orderRoutes.js       # Order endpoints
├── middleware/
│   ├── auth.js              # JWT verification
│   └── errorHandler.js      # Error handling
├── .env.example             # Environment variables template
├── server.js                # Entry point
└── package.json
```

## Installation

1. **Install dependencies**:
```bash
cd backend
npm install
```

2. **Set up environment variables**:
```bash
cp .env.example .env
```

Edit `.env` and configure:
- `MONGODB_URI` - Your MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `PORT` - Server port (default: 5000)

3. **Start MongoDB** (if running locally):
```bash
mongod
```

4. **Run the server**:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)
- `PUT /api/auth/updateprofile` - Update profile (Protected)

### Products
- `GET /api/products` - Get all products (Public)
- `GET /api/products/:id` - Get single product (Public)
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Orders
- `POST /api/orders` - Create order (Protected)
- `GET /api/orders` - Get all orders (Admin only)
- `GET /api/orders/myorders` - Get user's orders (Protected)
- `GET /api/orders/:id` - Get single order (Protected)
- `PUT /api/orders/:id/status` - Update order status (Admin only)

## Authentication

Include JWT token in Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Admin Access

To create an admin user, register normally and then update the user's role in MongoDB:
```javascript
db.users.updateOne(
  { email: "admin@grosary.com" },
  { $set: { role: "admin" } }
)
```

## Environment Variables

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/grosary_db
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
```

## Error Handling

All errors are handled centrally and return JSON responses:
```json
{
  "success": false,
  "error": "Error message here"
}
```

## Success Response Format

```json
{
  "success": true,
  "data": { ... }
}
```

## Development

The API uses nodemon for auto-reloading during development. Any changes to the code will automatically restart the server.

## License

ISC
