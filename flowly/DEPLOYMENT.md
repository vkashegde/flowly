# Flowly - Deployment Guide for Vercel

## Problem: 404 Error on Vercel

When deploying a React app with React Router to Vercel, you may encounter 404 errors when:
- Visiting routes directly (e.g., `/dashboard`, `/login`)
- Refreshing the page on any route
- Sharing direct links to specific routes

This happens because Vercel tries to find these routes as physical files on the server, but they're client-side routes handled by React Router.

## Solution

We've added two configuration files to fix this:

### 1. `vercel.json`
This tells Vercel to redirect all routes to `index.html`, allowing React Router to handle the routing.

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### 2. `public/_redirects` (Backup)
This is a fallback configuration that also works with various hosting platforms.

```
/*    /index.html   200
```

## How to Deploy to Vercel

### Option 1: Deploy via Vercel CLI

1. **Install Vercel CLI** (if not already installed):
```bash
npm install -g vercel
```

2. **Login to Vercel**:
```bash
vercel login
```

3. **Deploy**:
```bash
vercel
```

4. **Deploy to Production**:
```bash
vercel --prod
```

### Option 2: Deploy via GitHub (Recommended)

1. **Push your code to GitHub**:
```bash
git init
git add .
git commit -m "Initial commit - Flowly app"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect it's a Vite project

3. **Configure Build Settings** (usually auto-detected):
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

4. **Deploy**:
   - Click "Deploy"
   - Wait for the build to complete

### Option 3: Deploy from Local Directory

1. **Build your project**:
```bash
npm run build
```

2. **Deploy with Vercel**:
```bash
vercel --prod
```

## Environment Variables (Optional)

If you need environment variables for production:

1. Create a `.env.production` file (don't commit this):
```env
VITE_API_URL=https://your-api.com
VITE_APP_NAME=Flowly
```

2. Add them in Vercel Dashboard:
   - Go to your project settings
   - Navigate to "Environment Variables"
   - Add your variables

3. Access them in your code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

## Post-Deployment Checklist

✅ **Test all routes**:
- [ ] Landing page (`/`)
- [ ] Login page (`/login`)
- [ ] Dashboard (`/dashboard`)
- [ ] Direct navigation to routes
- [ ] Page refresh on different routes
- [ ] Browser back/forward buttons

✅ **Test authentication**:
- [ ] Login with demo credentials
- [ ] Session persistence after refresh
- [ ] Logout functionality
- [ ] Protected route redirection

✅ **Test responsiveness**:
- [ ] Mobile view
- [ ] Tablet view
- [ ] Desktop view

✅ **Performance**:
- [ ] Check Lighthouse scores
- [ ] Verify fast page loads
- [ ] Test on slow connections

## Common Issues & Solutions

### Issue: CSS not loading
**Solution**: Make sure `index.css` is imported in `main.jsx`

### Issue: Images not loading
**Solution**: Place images in the `public` folder or import them directly

### Issue: Environment variables not working
**Solution**: 
- Use `VITE_` prefix for all env variables
- Rebuild after changing env variables
- Access with `import.meta.env.VITE_YOUR_VAR`

### Issue: Build fails
**Solution**: 
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Issue: Still getting 404 errors
**Solution**:
1. Make sure `vercel.json` is in the root directory
2. Commit and push the file to your repo
3. Redeploy on Vercel
4. Clear browser cache

## Vercel.json Explained

```json
{
  "rewrites": [
    {
      "source": "/(.*)",      // Match ALL routes
      "destination": "/index.html"  // Send to index.html
    }
  ]
}
```

This configuration ensures that:
- Any URL path is handled by React Router
- Your SPA works correctly with direct links
- Refreshing pages doesn't cause 404 errors
- Browser history navigation works properly

## Build Optimization Tips

### 1. Optimize Bundle Size
Check your build output:
```bash
npm run build
```

### 2. Analyze Bundle
Add this to `package.json`:
```json
"scripts": {
  "analyze": "vite build --mode analyze"
}
```

### 3. Enable Gzip Compression
Already configured in Vercel by default!

### 4. Add Caching Headers
Vercel automatically handles this for static assets.

## Custom Domain Setup

1. **Add domain in Vercel**:
   - Go to Project Settings → Domains
   - Add your custom domain

2. **Configure DNS**:
   - Add CNAME record pointing to `cname.vercel-dns.com`
   - Or use Vercel's nameservers

3. **SSL Certificate**:
   - Automatically provided by Vercel
   - Usually takes 1-2 minutes to issue

## Monitoring & Analytics

Enable Vercel Analytics:
```bash
npm install @vercel/analytics
```

Add to `src/main.jsx`:
```javascript
import { Analytics } from '@vercel/analytics/react';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Analytics />
  </React.StrictMode>
);
```

## Continuous Deployment

With GitHub integration:
- Push to `main` branch → Auto-deploy to production
- Push to other branches → Deploy preview URLs
- Pull requests → Get preview deployments

## Rollback

If something goes wrong:
1. Go to Vercel Dashboard
2. Navigate to "Deployments"
3. Find a previous working deployment
4. Click "..." → "Promote to Production"

## Support

- **Vercel Docs**: https://vercel.com/docs
- **Vite Docs**: https://vitejs.dev/guide/
- **React Router Docs**: https://reactrouter.com/

## Next Steps After Deployment

1. **Add a custom domain**
2. **Set up monitoring and error tracking** (Sentry, LogRocket)
3. **Configure analytics** (Vercel Analytics, Google Analytics)
4. **Set up a real backend API**
5. **Add database integration**
6. **Implement proper JWT with backend**
7. **Set up CI/CD pipelines**
8. **Add automated testing**

---

Your Flowly app should now work perfectly on Vercel! 🚀
