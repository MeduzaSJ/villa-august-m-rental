# Villa August Website - Free Deployment Guide

## Overview

Your Villa August website is built and ready to deploy for **completely free** using Netlify. This guide walks you through the simple 5-minute setup process.

## Why Netlify?

- **Completely Free** - No hidden costs, no credit card required
- **Custom Domain** - Use your own domain (optional, $10-15/year)
- **Global CDN** - Fast loading worldwide
- **Automatic SSL** - HTTPS security included
- **Professional Appearance** - Your site looks premium
- **Easy Updates** - Push changes to GitHub, site updates automatically

## Deployment Steps

### Step 1: Create a GitHub Account (if you don't have one)
1. Go to [github.com](https://github.com)
2. Click "Sign up"
3. Follow the registration process
4. Verify your email

### Step 2: Upload Your Website to GitHub
1. Create a new repository named `villa-august-rental`
2. Clone the repository to your computer
3. Copy all files from `/home/ubuntu/villa-august-rental` into the cloned folder
4. Push to GitHub:
   ```bash
   git add .
   git commit -m "Initial commit: Villa August website"
   git push origin main
   ```

**Alternative:** Use GitHub Desktop (graphical interface) if you're not comfortable with command line.

### Step 3: Create a Netlify Account
1. Go to [netlify.com](https://netlify.com)
2. Click "Sign up"
3. Choose "Sign up with GitHub"
4. Authorize Netlify to access your GitHub account

### Step 4: Deploy Your Site
1. In Netlify dashboard, click "Add new site" → "Import an existing project"
2. Select GitHub as your Git provider
3. Find and select your `villa-august-rental` repository
4. Click "Deploy"
5. **Wait 2-3 minutes** while Netlify builds your site

### Step 5: Get Your Free URL
Once deployment completes, Netlify will give you a URL like:
- `villa-august-rental-abc123.netlify.app`

This is your **free, permanent website URL** that you can share with guests!

## Optional: Add a Custom Domain

If you want a professional domain like `villaaaugust.com`:

1. **Purchase a domain** from:
   - Namecheap ($8-12/year)
   - GoDaddy ($10-15/year)
   - Google Domains ($12/year)

2. **Connect to Netlify:**
   - In Netlify dashboard, go to "Domain settings"
   - Click "Add custom domain"
   - Follow Netlify's instructions to update DNS settings
   - Takes 24-48 hours to activate

3. **Get free SSL certificate** - Netlify automatically provides HTTPS

## What You Get for Free

✓ Professional website hosting
✓ Global CDN (fast loading worldwide)
✓ Automatic HTTPS/SSL security
✓ Unlimited bandwidth
✓ Automatic deployments when you update GitHub
✓ Free subdomain (villaaaugust.netlify.app)
✓ Professional email support

## Updating Your Website

After deployment, to make changes:

1. Edit files locally
2. Push to GitHub:
   ```bash
   git add .
   git commit -m "Update description"
   git push origin main
   ```
3. Netlify automatically rebuilds and deploys (2-3 minutes)

## Troubleshooting

**"Build failed" error?**
- Check that all files are included in GitHub
- Ensure `package.json` is in the root directory
- Verify Node.js version compatibility

**Site looks broken?**
- Clear browser cache (Ctrl+Shift+Delete)
- Check browser console for errors (F12)
- Verify all image URLs are correct

**Need help?**
- Netlify support: support@netlify.com
- GitHub support: help.github.com

## Cost Breakdown

| Item | Cost |
|------|------|
| Website hosting (Netlify) | FREE |
| Domain name (optional) | $10-15/year |
| **Total** | **FREE or $10-15/year** |

## Next Steps

1. Create GitHub account (5 minutes)
2. Push website to GitHub (5 minutes)
3. Connect to Netlify (5 minutes)
4. Share your new URL with guests!

**Your website will be live and accessible 24/7 with zero hosting costs.**

## Important Notes

- The website is static (no database), which is perfect for a rental listing
- All bookings go through your email (l.novoselac@gmail.com)
- You can update content anytime by editing files and pushing to GitHub
- Netlify handles all server maintenance automatically
- Your site will be fast and secure worldwide

---

**Questions?** Contact Netlify support or refer to their comprehensive documentation at [docs.netlify.com](https://docs.netlify.com)
