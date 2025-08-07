# 🛍️ ShopSmart - Professional E-commerce Platform (MongoDB)

A fully functional, production-ready e-commerce platform built with Next.js 14 and MongoDB, featuring complete backend functionality, user authentication, payment processing, and admin dashboard.

## ✨ Professional Features

### 🗄️ **MongoDB Database**
- Flexible document-based data storage
- Optimized queries with aggregation pipelines
- Scalable architecture for growing product catalogs
- Rich data relationships with lookups
- Full-text search capabilities

### 🔐 **Authentication & Authorization**
- JWT-based authentication with HTTP-only cookies
- User registration and login
- Role-based access control (Customer/Admin)
- Password hashing with bcrypt
- Protected routes and API endpoints

### 💳 **Payment Processing**
- Stripe integration for secure payments
- Payment intent creation and confirmation
- Order tracking and management
- Invoice generation

### 🛒 **E-commerce Features**
- Complete product catalog with categories
- Advanced search and filtering with MongoDB text search
- Shopping cart with persistent storage
- Wishlist functionality
- Product reviews and ratings
- Inventory management
- Order history and tracking

### 👨‍💼 **Admin Dashboard**
- Product management (CRUD operations)
- Order management and fulfillment
- User management
- Sales analytics and reporting
- Inventory tracking
- Category management

## 🚀 **Quick Start**

### **Prerequisites**
- Node.js 18+ 
- MongoDB database (MongoDB Atlas recommended)
- Stripe account for payments

### **Installation**

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/yourusername/shopsmart-mongodb.git
   cd shopsmart-mongodb
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment variables**
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`
   
   Fill in your environment variables:
   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: A secure random string for JWT signing
   - `STRIPE_SECRET_KEY`: Your Stripe secret key
   - `STRIPE_PUBLISHABLE_KEY`: Your Stripe publishable key

4. **Seed the database**
   \`\`\`bash
   npm run db:seed
   \`\`\`

5. **Start the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

6. **Access the application**
   - Frontend: `http://localhost:3000`
   - Admin Dashboard: `http://localhost:3000/admin`
   - Admin Login: `admin@shopsmart.com` / `admin123`

## 🏗️ **MongoDB Architecture**

### **Collections Structure**

#### **Users Collection**
\`\`\`javascript
{
  _id: ObjectId,
  email: String,
  password_hash: String,
  name: String,
  role: "customer" | "admin",
  avatar_url: String,
  created_at: Date,
  updated_at: Date
}
\`\`\`

#### **Products Collection**
\`\`\`javascript
{
  _id: ObjectId,
  name: String,
  slug: String,
  description: String,
  price: Number,
  original_price: Number,
  category_id: ObjectId,
  image_url: String,
  images: [String],
  stock_quantity: Number,
  is_featured: Boolean,
  is_new: Boolean,
  rating: Number,
  review_count: Number,
  specifications: Object,
  features: [String],
  status: "active" | "inactive" | "draft",
  created_at: Date,
  updated_at: Date
}
\`\`\`

#### **Orders Collection**
\`\`\`javascript
{
  _id: ObjectId,
  user_id: ObjectId,
  order_number: String,
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled",
  total_amount: Number,
  items: [{
    product_id: ObjectId,
    product_name: String,
    product_image: String,
    quantity: Number,
    price: Number
  }],
  shipping_address: Object,
  billing_address: Object,
  payment_method: String,
  payment_status: "pending" | "paid" | "failed" | "refunded",
  payment_intent_id: String,
  created_at: Date,
  updated_at: Date
}
\`\`\`

### **Database Indexes**
\`\`\`javascript
// Products
db.products.createIndex({ "name": "text", "description": "text" })
db.products.createIndex({ "category_id": 1 })
db.products.createIndex({ "status": 1 })
db.products.createIndex({ "is_featured": -1, "rating": -1 })

// Users
db.users.createIndex({ "email": 1 }, { unique: true })

// Orders
db.orders.createIndex({ "user_id": 1 })
db.orders.createIndex({ "order_number": 1 }, { unique: true })

// Reviews
db.reviews.createIndex({ "product_id": 1 })
db.reviews.createIndex({ "user_id": 1, "product_id": 1 }, { unique: true })
\`\`\`

## 🔧 **API Endpoints**

### **Authentication**
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### **Products**
- `GET /api/products` - Get products with filtering and search
- `GET /api/products/[id]` - Get single product with reviews
- `POST /api/admin/products` - Create product (Admin)
- `PUT /api/admin/products/[id]` - Update product (Admin)
- `DELETE /api/admin/products/[id]` - Delete product (Admin)

### **Orders**
- `POST /api/orders` - Create order with payment intent
- `GET /api/orders` - Get user orders
- `GET /api/admin/orders` - Get all orders (Admin)
- `PUT /api/admin/orders/[id]` - Update order status (Admin)

### **Reviews**
- `POST /api/reviews` - Create product review
- `GET /api/products/[id]/reviews` - Get product reviews

## 🔍 **MongoDB Features Used**

### **Aggregation Pipelines**
- Complex product queries with category lookups
- Review aggregation with user information
- Sales analytics and reporting
- Related products recommendations

### **Text Search**
- Full-text search across product names and descriptions
- Weighted search results
- Search suggestions and autocomplete

### **Data Relationships**
- Product-Category relationships
- User-Order relationships
- Product-Review relationships
- Order-OrderItem embedded documents

## 🚀 **Deployment**

### **MongoDB Atlas Setup**
1. Create a MongoDB Atlas cluster
2. Create a database user
3. Whitelist your IP addresses
4. Get your connection string

### **Vercel Deployment**
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

## 📊 **Admin Features**

Access the admin dashboard at `/admin` with admin credentials:

- **Dashboard Overview**: Sales metrics and analytics using MongoDB aggregations
- **Product Management**: Full CRUD operations with image uploads
- **Order Management**: Real-time order tracking and status updates
- **User Management**: Customer information and activity
- **Inventory Tracking**: Stock levels and low inventory alerts
- **Sales Reports**: Revenue analytics with date ranges

## 🔒 **Security Features**

- **Password Hashing**: bcrypt with salt rounds
- **JWT Tokens**: Secure token-based authentication
- **HTTP-only Cookies**: Prevent XSS attacks
- **Input Validation**: Zod schema validation
- **MongoDB Injection Protection**: Parameterized queries
- **CORS Protection**: Configured for production
- **Rate Limiting**: API endpoint protection

## 📈 **Performance Optimizations**

- **Database Indexes**: Optimized queries for fast searches
- **Aggregation Pipelines**: Efficient data processing
- **Connection Pooling**: MongoDB connection management
- **Caching**: API response caching
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic route-based splitting

## 🧪 **Testing**

\`\`\`bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run e2e tests
npm run test:e2e
\`\`\`

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Built with ❤️ using Next.js, MongoDB, TypeScript, and modern web technologies.**
