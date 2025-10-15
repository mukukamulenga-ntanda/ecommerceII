# E-Commerce Full-Stack Application

A modern, full-featured e-commerce application built with React, Node.js, Express, PostgreSQL, and Stripe for payment processing.

## Features

### User Authentication
- ✅ Local registration and login with JWT
- ✅ OAuth integration (Google & Facebook)
- ✅ Secure password hashing with bcrypt
- ✅ Protected routes and API endpoints

### Product Management
- ✅ Browse products with search and filters
- ✅ Category filtering
- ✅ Sort by price, name, or date
- ✅ Detailed product pages
- ✅ Stock management

### Shopping Cart
- ✅ Add/remove items
- ✅ Update quantities
- ✅ Real-time cart updates
- ✅ Persistent cart for logged-in users

### Checkout & Payments
- ✅ Stripe integration for secure payments
- ✅ Shipping address collection
- ✅ Order confirmation
- ✅ Payment intent creation

### Order Management
- ✅ Complete order history
- ✅ Detailed order views
- ✅ Order status tracking
- ✅ Order summaries

### Additional Features
- ✅ Responsive design for mobile and desktop
- ✅ Modern UI with smooth animations
- ✅ Error handling and validation
- ✅ Loading states and user feedback

## Tech Stack

### Frontend
- **React 18** - UI framework
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **Stripe React** - Payment UI components
- **Context API** - State management

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **PostgreSQL** - Database
- **JWT** - Authentication tokens
- **Passport** - OAuth strategies
- **Stripe** - Payment processing
- **bcrypt** - Password hashing

### DevOps
- **Git** - Version control
- **Docker** - Containerization
- **Render** - Deployment platform

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn
- Git

You'll also need accounts for:
- [Stripe](https://stripe.com/) - For payment processing
- [Google Cloud Console](https://console.cloud.google.com/) - For Google OAuth (optional)
- [Facebook Developers](https://developers.facebook.com/) - For Facebook OAuth (optional)

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd ecommerceII
```

### 2. Database Setup

Create a PostgreSQL database:

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE ecommerce;

# Exit
\q
```

### 3. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

Edit `backend/.env` with your configuration:

```env
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_NAME=ecommerce

# JWT Secret (generate a random string)
JWT_SECRET=your_jwt_secret_key

# OAuth - Google (get from Google Cloud Console)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback

# OAuth - Facebook (get from Facebook Developers)
FACEBOOK_APP_ID=your_facebook_app_id
FACEBOOK_APP_SECRET=your_facebook_app_secret
FACEBOOK_CALLBACK_URL=http://localhost:5000/api/auth/facebook/callback

# Stripe (get from Stripe Dashboard)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

# Frontend URL
FRONTEND_URL=http://localhost:3000

# Session Secret (generate a random string)
SESSION_SECRET=your_session_secret
```

Set up the database schema and seed data:

```bash
npm run setup-db
```

### 4. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

Edit `frontend/.env`:

```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
```

### 5. Run the Application

#### Option 1: Run Manually

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm start
```

#### Option 2: Using Docker Compose

```bash
# From the root directory
docker-compose up
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/google` - Google OAuth
- `GET /api/auth/facebook` - Facebook OAuth

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `GET /api/products/meta/categories` - Get all categories

### Cart (Protected)
- `GET /api/cart` - Get user's cart
- `POST /api/cart/items` - Add item to cart
- `PUT /api/cart/items/:id` - Update cart item quantity
- `DELETE /api/cart/items/:id` - Remove item from cart
- `DELETE /api/cart` - Clear cart

### Orders (Protected)
- `POST /api/orders/create-payment-intent` - Create payment intent
- `POST /api/orders/:id/confirm` - Confirm order after payment
- `GET /api/orders` - Get user's order history
- `GET /api/orders/:id` - Get single order details

## OAuth Setup

### Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google+ API
4. Go to Credentials → Create Credentials → OAuth 2.0 Client ID
5. Add authorized redirect URI: `http://localhost:5000/api/auth/google/callback`
6. Copy Client ID and Client Secret to your `.env` file

### Facebook OAuth

1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Create a new app
3. Add Facebook Login product
4. Go to Settings → Basic
5. Add Valid OAuth Redirect URI: `http://localhost:5000/api/auth/facebook/callback`
6. Copy App ID and App Secret to your `.env` file

## Stripe Setup

1. Create a [Stripe account](https://stripe.com/)
2. Go to Developers → API keys
3. Copy your test keys (Publishable key and Secret key)
4. Add them to your `.env` files
5. For production, use live keys instead of test keys

## Deployment to Render

### Prerequisites
- GitHub account
- Render account
- Push your code to GitHub

### Steps

1. **Prepare for Deployment**

The project includes a `render.yaml` file that will automatically configure your services.

2. **Deploy to Render**

   a. Go to [Render Dashboard](https://dashboard.render.com/)
   
   b. Click "New +" → "Blueprint"
   
   c. Connect your GitHub repository
   
   d. Render will automatically detect the `render.yaml` file
   
   e. Set your environment variables:
      - `GOOGLE_CLIENT_ID`
      - `GOOGLE_CLIENT_SECRET`
      - `FACEBOOK_APP_ID`
      - `FACEBOOK_APP_SECRET`
      - `STRIPE_SECRET_KEY`
      - `REACT_APP_STRIPE_PUBLISHABLE_KEY`
   
   f. Click "Apply" to deploy

3. **Update OAuth Callback URLs**

After deployment, update your OAuth callback URLs in Google Cloud Console and Facebook Developers to use your production URLs:
- Google: `https://your-api.onrender.com/api/auth/google/callback`
- Facebook: `https://your-api.onrender.com/api/auth/facebook/callback`

4. **Database Setup**

After deployment, run the database setup script:
```bash
# SSH into your backend service on Render
npm run setup-db
```

### Alternative: Manual Deployment

If you prefer not to use the blueprint:

1. Create a PostgreSQL database on Render
2. Create a Web Service for the backend
3. Create a Static Site for the frontend
4. Configure environment variables for each service

## Testing

### Test User Credentials
After running the setup script, you can create test accounts or use OAuth to login.

### Test Credit Cards (Stripe Test Mode)
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`
- Use any future expiry date and any 3-digit CVC

## Project Structure

```
ecommerceII/
├── backend/
│   ├── config/
│   │   ├── database.js
│   │   └── passport.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── cart.js
│   │   └── orders.js
│   ├── scripts/
│   │   └── setupDatabase.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── ProtectedRoute.js
│   │   │   └── CheckoutForm.js
│   │   ├── config/
│   │   │   └── api.js
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   └── CartContext.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── OAuthCallback.js
│   │   │   ├── Products.js
│   │   │   ├── ProductDetail.js
│   │   │   ├── Cart.js
│   │   │   ├── Checkout.js
│   │   │   ├── Orders.js
│   │   │   └── OrderDetail.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── .env.example
│   └── package.json
├── docker-compose.yml
├── render.yaml
├── .gitignore
└── README.md
```

## Common Issues & Solutions

### Database Connection Error
- Ensure PostgreSQL is running
- Check database credentials in `.env`
- Verify database exists

### OAuth Not Working
- Check callback URLs match in OAuth provider settings
- Ensure client ID and secret are correct
- Verify OAuth provider APIs are enabled

### Stripe Payment Fails
- Use test credit card numbers in test mode
- Check Stripe API keys are correct
- Ensure amount is in cents (multiply by 100)

### CORS Errors
- Check `FRONTEND_URL` in backend `.env`
- Verify CORS configuration in `server.js`

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Acknowledgments

- Stripe for payment processing
- Unsplash for product images
- React and Node.js communities

## Support

For issues and questions:
- Open an issue on GitHub
- Check existing documentation
- Review common issues section

---

Built with ❤️ using React, Node.js, and PostgreSQL

