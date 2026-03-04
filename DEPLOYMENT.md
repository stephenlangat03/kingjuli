# Deployment Guide for cPanel

This guide explains how to deploy the KingJulied E-commerce application to a cPanel hosting environment with Node.js support.

## Prerequisites

1. **cPanel Hosting** with Node.js support (Node.js selector)
2. **SSH Access** to your hosting account (optional, can use cPanel Terminal)
3. **Domain** pointing to your cPanel server

## cPanel Configuration

### 1. Set Up Node.js in cPanel

1. Log in to cPanel
2. Navigate to **Setup Node.js App** (under Software category)
3. Click **Create Application**
4. Configure the following:

| Setting | Value |
|---------|-------|
| Node.js Version | 20.x or 22.x (latest stable) |
| Application Mode | Production |
| Application Root | `kingjulied` (or your preferred folder) |
| Application URL | Your domain or subdomain |
| Application Startup File | `server.js` |

5. Click **Create**
6. Note the **Environment Variables** section - you'll need to add your Stripe keys there

### 2. Environment Variables

In the cPanel Node.js app settings, add these environment variables:

```
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
NODE_ENV=production
PORT=3000
```

> **Important**: Generate your Stripe keys at https://dashboard.stripe.com/test/apikeys

### 3. Deploy the Application

#### Option A: Using Git (Recommended)

1. In cPanel, go to **Git™ Version Control**
2. Add your repository
3. Deploy the branch to your application root

#### Option B: Upload via File Manager

1. Build the application locally:
   ```bash
   bun install
   bun build
   ```

2. Upload these files/folders to your cPanel:
   - `server.js`
   - `package.json`
   - `bun.lock` (or `package-lock.json`)
   - `.next/` (generated after build)
   - `src/` (your source code)
   - `public/` (static files if any)

3. In cPanel Terminal or SSH, run:
   ```bash
   npm install
   ```

> Note: For cPanel, you may need to use `npm` instead of `bun` as bun might not be available.

#### Option C: Using the Standalone Output (Recommended for production)

The `next.config.ts` is configured with `output: "standalone"` which creates an optimized build:

1. Build locally:
   ```bash
   bun install
   bun build
   ```

2. Upload the following to your cPanel:
   - `server.js`
   - `package.json`
   - `node_modules/`
   - `.next/`
   - `public/` (if exists)
   - `.env` or set variables in cPanel

3. Start the application in cPanel Node.js settings

## Troubleshooting

### Port Issues
If you get port errors, make sure the PORT in cPanel matches the one in your startup command. The cPanel Node.js selector typically handles this automatically.

### Memory Issues
If you encounter out-of-memory errors, increase the memory limit in cPanel or add:
```bash
NODE_OPTIONS="--max-old-space-size=2048"
```

### 502 Bad Gateway
- Check if the application started successfully
- Verify the startup file is `server.js`
- Check error logs in cPanel

### Static Files Not Loading
Make sure the `.next/static` folder is properly uploaded and accessible.

## Production Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Configure Stripe keys (both secret and publishable)
- [ ] Build with `bun run build` before deployment
- [ ] Set up a custom domain (optional)
- [ ] Enable SSL (cPanel provides free Let's Encrypt)

## Quick Commands Reference

```bash
# Install dependencies
npm install

# Start production server
npm start

# Or with custom port
PORT=8080 npm start
```

## Support

If you encounter issues:
1. Check cPanel error logs
2. Verify Node.js version compatibility
3. Ensure all environment variables are set
4. Check file permissions
