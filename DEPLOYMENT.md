# 🚀 Deploying Streak Tracker to Vercel

This guide will walk you through deploying your Streak Tracker application to Vercel.

## Prerequisites

- A GitHub, GitLab, or Bitbucket account
- Your code pushed to a repository
- A Vercel account (free tier works perfectly)

## Method 1: Deploy via Vercel Dashboard (Recommended)

### Step 1: Push Your Code to GitHub

1. **Initialize Git** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Streak Tracker app"
   ```

2. **Create a GitHub Repository**:
   - Go to [GitHub](https://github.com/new)
   - Create a new repository (e.g., `streak-tracker`)
   - Don't initialize with README (you already have one)

3. **Push Your Code**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/streak-tracker.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Deploy to Vercel

1. **Go to Vercel**:
   - Visit [vercel.com](https://vercel.com)
   - Sign up/Login with your GitHub account

2. **Import Project**:
   - Click "Add New..." → "Project"
   - Import your GitHub repository (`streak-tracker`)
   - Vercel will auto-detect it's a Vite project

3. **Configure Build Settings**:
   - **Framework Preset**: Vite (auto-detected)
   - **Root Directory**: `./` (leave as default)
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `dist` (auto-detected)
   - **Install Command**: `npm install` (auto-detected)

4. **Environment Variables** (if needed):
   - None required for this app (uses localStorage only)

5. **Deploy**:
   - Click "Deploy"
   - Wait 1-2 minutes for build to complete
   - Your app will be live at `https://your-project-name.vercel.app`

### Step 3: Verify Deployment

1. Visit your deployment URL
2. Test registration and login
3. Verify all features work correctly

## Method 2: Deploy via Vercel CLI

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

### Step 3: Deploy

```bash
# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

Follow the prompts:
- Set up and deploy? **Yes**
- Which scope? **Your account**
- Link to existing project? **No** (first time)
- Project name? **streak-tracker** (or your choice)
- Directory? **./** (current directory)
- Override settings? **No**

## Important Notes

### React Router Configuration

The `vercel.json` file is already configured to handle client-side routing. This ensures that:
- All routes (`/dashboard`, `/login`, `/register`) work correctly
- Direct URL access works (no 404 errors)
- Browser refresh works on any route

### Build Output

Vercel will:
1. Run `npm install` to install dependencies
2. Run `npm run build` to create production build
3. Serve files from the `dist` folder
4. Handle routing via the `vercel.json` rewrite rules

### Custom Domain (Optional)

1. Go to your project settings on Vercel
2. Click "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

## Troubleshooting

### Issue: Routes return 404
- **Solution**: Ensure `vercel.json` exists with the rewrite rules
- **Solution**: Verify you're using React Router correctly

### Issue: Build fails
- **Solution**: Check build logs in Vercel dashboard
- **Solution**: Ensure all dependencies are in `package.json`
- **Solution**: Verify Node.js version (Vercel uses Node 18+ by default)

### Issue: Styles not loading
- **Solution**: Ensure Tailwind CSS is properly configured
- **Solution**: Check that `postcss.config.js` exists

### Issue: localStorage not persisting
- **Note**: localStorage is browser-specific and won't sync across devices
- **Note**: This is expected behavior for frontend-only apps

## Continuous Deployment

Once connected to GitHub:
- **Automatic**: Every push to `main` branch deploys to production
- **Preview**: Every pull request gets a preview deployment URL
- **Rollback**: Easy rollback to previous deployments in dashboard

## Performance

Vercel automatically provides:
- ✅ Global CDN
- ✅ Automatic HTTPS
- ✅ Edge network optimization
- ✅ Instant cache invalidation
- ✅ Analytics (optional)

## Cost

- **Free Tier**: Perfect for personal projects
  - Unlimited deployments
  - 100GB bandwidth/month
  - Custom domains
  - No credit card required

## Next Steps

After deployment:
1. Share your live URL with others
2. Set up custom domain (optional)
3. Enable Vercel Analytics (optional)
4. Configure environment variables if needed later

---

**Your app is now live! 🎉**

Visit your deployment URL and start tracking your coding streak!

