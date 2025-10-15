# Deployment Guide

This guide covers deploying your e-commerce application to Render.

## Prerequisites

- GitHub account with your code pushed to a repository
- Render account (sign up at https://render.com)
- Stripe account with API keys
- (Optional) Google/Facebook OAuth credentials

## Deployment Steps

### 1. Prepare Your Repository

Ensure your code is pushed to GitHub:

```bash
git init
git add .
git commit -m "Initial commit - E-commerce application"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. Deploy Using Render Blueprint

The easiest way to deploy is using the included `render.yaml` blueprint:

1. **Login to Render**
   - Go to https://dashboard.render.com
   - Sign in with GitHub

2. **Create New Blueprint**
   - Click "New +" button
   - Select "Blueprint"
   - Connect your GitHub repository
   - Render will detect the `render.yaml` file

3. **Configure Environment Variables**
   
   You'll need to set these variables:

   **Backend (ecommerce-api):**
   - `GOOGLE_CLIENT_ID` - Your Google OAuth client ID (optional)
   - `GOOGLE_CLIENT_SECRET` - Your Google OAuth secret (optional)
   - `FACEBOOK_APP_ID` - Your Facebook app ID (optional)
   - `FACEBOOK_APP_SECRET` - Your Facebook app secret (optional)
   - `STRIPE_SECRET_KEY` - Your Stripe secret key
   - `STRIPE_PUBLISHABLE_KEY` - Your Stripe publishable key

   **Frontend (ecommerce-frontend):**
   - `REACT_APP_STRIPE_PUBLISHABLE_KEY` - Your Stripe publishable key

   Note: `JWT_SECRET` and `SESSION_SECRET` will be auto-generated.

4. **Deploy**
   - Review the configuration
   - Click "Apply" to start deployment
   - Wait for all services to deploy (5-10 minutes)

### 3. Get Your Service URLs

After deployment completes, you'll have:
- **Database**: `ecommerce-db` (internal connection)
- **Backend API**: `https://ecommerce-api.onrender.com`
- **Frontend**: `https://ecommerce-frontend.onrender.com`

### 4. Update OAuth Callback URLs

If using OAuth, update your callback URLs in the provider dashboards:

**Google Cloud Console:**
1. Go to https://console.cloud.google.com
2. Select your project
3. Go to APIs & Services → Credentials
4. Edit your OAuth 2.0 Client ID
5. Add authorized redirect URI: `https://ecommerce-api.onrender.com/api/auth/google/callback`

**Facebook Developers:**
1. Go to https://developers.facebook.com
2. Select your app
3. Go to Products → Facebook Login → Settings
4. Add Valid OAuth Redirect URI: `https://ecommerce-api.onrender.com/api/auth/facebook/callback`

### 5. Set Up Database

After your backend service is deployed:

1. Go to your backend service in Render dashboard
2. Click "Shell" to open a terminal
3. Run the database setup:
   ```bash
   npm run setup-db
   ```

This creates tables and seeds sample products.

### 6. Update Environment Variables

You may need to update some environment variables to match your deployed URLs:

**Backend:**
- `FRONTEND_URL` should be your frontend URL
- `GOOGLE_CALLBACK_URL` should use your backend URL
- `FACEBOOK_CALLBACK_URL` should use your backend URL

**Frontend:**
- `REACT_APP_API_URL` should be your backend URL

The `render.yaml` file handles most of this automatically.

### 7. Test Your Deployment

1. Visit your frontend URL
2. Create an account
3. Browse products
4. Add items to cart
5. Complete a test purchase with Stripe test card:
   - Card: `4242 4242 4242 4242`
   - Any future date, any CVC
6. View your order history

## Manual Deployment (Alternative)

If you prefer to deploy manually without the blueprint:

### Deploy Database

1. In Render dashboard, click "New +" → "PostgreSQL"
2. Name: `ecommerce-db`
3. Database: `ecommerce`
4. User: `ecommerce_user`
5. Plan: Free
6. Create Database

### Deploy Backend

1. Click "New +" → "Web Service"
2. Connect your repository
3. Configuration:
   - Name: `ecommerce-api`
   - Environment: `Node`
   - Build Command: `cd backend && npm install`
   - Start Command: `cd backend && npm start`
   - Plan: Free
4. Add Environment Variables (see step 3 above)
5. Add environment variable:
   - `DATABASE_URL` → paste the Internal Database URL from your PostgreSQL service
6. Create Web Service

### Deploy Frontend

1. Click "New +" → "Static Site"
2. Connect your repository
3. Configuration:
   - Name: `ecommerce-frontend`
   - Build Command: `cd frontend && npm install && npm run build`
   - Publish Directory: `frontend/build`
4. Add Environment Variables:
   - `REACT_APP_API_URL` → your backend URL
   - `REACT_APP_STRIPE_PUBLISHABLE_KEY` → your Stripe publishable key
5. Create Static Site

## Monitoring & Maintenance

### View Logs

- Click on each service in Render dashboard
- Go to "Logs" tab to see real-time logs

### Update Application

Render automatically deploys when you push to your main branch:

```bash
git add .
git commit -m "Your changes"
git push origin main
```

### Environment Variables

To update environment variables:
1. Go to service in Render dashboard
2. Click "Environment"
3. Update variables
4. Service will automatically redeploy

## Production Considerations

### Security

1. **Use Strong Secrets**
   - Let Render generate `JWT_SECRET` and `SESSION_SECRET`
   - Never commit secrets to Git

2. **Enable HTTPS**
   - Render provides free SSL certificates
   - Automatically enabled

3. **Database Backups**
   - Render free tier: no automatic backups
   - Upgrade to paid tier for automatic backups
   - Or manually backup using `pg_dump`

### Performance

1. **Database Connection Pooling**
   - Already configured in `config/database.js`

2. **Caching**
   - Consider adding Redis for session storage
   - Cache frequently accessed data

3. **CDN**
   - Use CDN for static assets in production
   - Consider Cloudinary for image storage

### Scaling

Free tier limitations:
- Backend: Spins down after 15 minutes of inactivity
- Database: 256 MB RAM, expires after 90 days

To scale:
1. Upgrade to paid plans
2. Add more instances
3. Add Redis for caching
4. Use CDN for static assets

## Troubleshooting

### Build Fails

- Check build logs in Render dashboard
- Verify all dependencies in `package.json`
- Ensure Node version compatibility

### Database Connection Issues

- Verify `DATABASE_URL` is set correctly
- Check database is running (green status)
- Ensure database tables are created (run setup-db)

### OAuth Not Working

- Verify callback URLs are updated for production
- Check OAuth credentials are correct
- Ensure HTTPS is being used

### Payment Failures

- Use live Stripe keys for production
- Test with real payment methods
- Check Stripe dashboard for error logs

## Costs

**Render Free Tier:**
- PostgreSQL: Free (expires after 90 days)
- Web Services: Free (with limitations)
- Static Sites: Free

**Paid Plans Start At:**
- PostgreSQL: $7/month (1 GB RAM)
- Web Services: $7/month (0.5 GB RAM)

## Support

For deployment issues:
- Render Docs: https://render.com/docs
- Render Community: https://community.render.com
- Check service logs in dashboard

## Rollback

To rollback to a previous version:
1. Go to service in Render dashboard
2. Click "Deploys"
3. Find previous successful deploy
4. Click "Redeploy"

---

Congratulations! Your e-commerce application is now live! 🎉

