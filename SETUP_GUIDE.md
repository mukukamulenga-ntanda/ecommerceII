# Quick Setup Guide

This guide will help you get the e-commerce application running quickly.

## Quick Start (5 minutes)

### 1. Install Dependencies

```bash
# Install all dependencies for root, backend, and frontend
npm run install-all
```

### 2. Set Up PostgreSQL

Make sure PostgreSQL is installed and running, then create a database:

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE ecommerce;

# Exit
\q
```

### 3. Configure Environment Variables

#### Backend Configuration

Create `backend/.env`:

```bash
cd backend
cp .env.example .env
```

**Minimum required configuration:**

```env
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_postgres_password
DB_NAME=ecommerce

# Secrets (use any random strings for development)
JWT_SECRET=your_random_jwt_secret_123456
SESSION_SECRET=your_random_session_secret_123456

# Frontend
FRONTEND_URL=http://localhost:3000

# Stripe Test Keys (get from stripe.com)
STRIPE_SECRET_KEY=sk_test_your_key_here
STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
```

**Optional OAuth (can skip for testing):**

```env
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback

FACEBOOK_APP_ID=your_facebook_app_id
FACEBOOK_APP_SECRET=your_facebook_app_secret
FACEBOOK_CALLBACK_URL=http://localhost:5000/api/auth/facebook/callback
```

#### Frontend Configuration

Create `frontend/.env`:

```bash
cd ../frontend
cp .env.example .env
```

```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
```

### 4. Set Up Database Schema

```bash
cd backend
npm run setup-db
```

This will create all necessary tables and seed sample products.

### 5. Run the Application

**Option A: Two Terminal Windows**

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

**Option B: Using Docker**

```bash
# From root directory
docker-compose up
```

### 6. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Getting Stripe API Keys

1. Go to https://stripe.com/
2. Create a free account
3. Go to Developers → API keys
4. Copy "Publishable key" and "Secret key" (use test keys)
5. Add them to your `.env` files

## Testing Payments

Use Stripe test cards:
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`
- Any future date, any CVC

## Default Test Data

After running setup-db, you'll have 8 sample products:
- Wireless Headphones - $99.99
- Smart Watch - $199.99
- Laptop Backpack - $49.99
- Coffee Maker - $79.99
- Running Shoes - $89.99
- Yoga Mat - $29.99
- Book: The Art of Code - $34.99
- Desk Lamp - $39.99

## Troubleshooting

### Database Connection Failed
```bash
# Check PostgreSQL is running
pg_isready

# Check database exists
psql -U postgres -c "\l"
```

### Port Already in Use
```bash
# Kill process on port 5000 (backend)
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill

# Kill process on port 3000 (frontend)
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill
```

### Module Not Found
```bash
# Reinstall dependencies
npm run install-all
```

## Next Steps

1. Create an account (register at http://localhost:3000/register)
2. Browse products
3. Add items to cart
4. Checkout with test card
5. View your order history

## Optional: OAuth Setup

If you want to enable Google/Facebook login:

### Google OAuth
1. Visit https://console.cloud.google.com/
2. Create project → Enable Google+ API
3. Create OAuth 2.0 credentials
4. Add redirect URI: `http://localhost:5000/api/auth/google/callback`
5. Copy credentials to `backend/.env`

### Facebook OAuth
1. Visit https://developers.facebook.com/
2. Create app → Add Facebook Login
3. Add redirect URI: `http://localhost:5000/api/auth/facebook/callback`
4. Copy credentials to `backend/.env`

## Support

If you encounter issues:
1. Check error messages in terminal
2. Verify all environment variables are set
3. Ensure PostgreSQL is running
4. Check port availability
5. Review the main README.md for detailed documentation

Happy coding! 🚀

