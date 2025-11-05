# Deployment Guide

## Quick Start

Your Legacy Renova Design website is now ready to deploy!

## What's Been Built

✅ Complete React.js website with 5 pages
✅ Responsive design (mobile, tablet, desktop)
✅ Contact form integrated with Formspree
✅ Portfolio gallery with lightbox
✅ Services showcase
✅ Customer testimonials
✅ SEO optimized
✅ Production build tested successfully

## Deploy to GitHub Pages

### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com) and create a new repository
2. Name it: `Legacy_Renova_Design` (or any name you prefer)
3. Don't initialize with README (we already have one)

### Step 2: Push Code to GitHub

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Legacy Renova Design website"

# Add GitHub as remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/Legacy_Renova_Design.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** (top menu)
3. Click **Pages** (left sidebar)
4. Under "Source", select **GitHub Actions**
5. The workflow will automatically deploy your site

### Step 4: Access Your Site

After 2-3 minutes, your site will be live at:
```
https://YOUR_USERNAME.github.io/Legacy_Renova_Design/
```

## Custom Domain Setup (Optional)

### If you have a custom domain:

1. **In GitHub Repository Settings > Pages:**
   - Add your custom domain (e.g., `legacyrenovadesign.com`)
   - Save

2. **In your domain registrar (GoDaddy, Namecheap, etc.):**
   - Add these DNS records:

   **For apex domain (legacyrenovadesign.com):**
   ```
   Type: A
   Name: @
   Value: 185.199.108.153

   Type: A
   Name: @
   Value: 185.199.109.153

   Type: A
   Name: @
   Value: 185.199.110.153

   Type: A
   Name: @
   Value: 185.199.111.153
   ```

   **For www subdomain:**
   ```
   Type: CNAME
   Name: www
   Value: YOUR_USERNAME.github.io
   ```

3. **Update configuration files:**

   In `vite.config.js`, change:
   ```javascript
   base: '/', // Change from '/Legacy_Renova_Design/'
   ```

   In `src/App.jsx`, change:
   ```javascript
   <Router basename="/"> {/* Change from "/Legacy_Renova_Design" */}
   ```

4. Commit and push changes:
   ```bash
   git add .
   git commit -m "Configure custom domain"
   git push
   ```

5. Wait 24-48 hours for DNS propagation

## Local Development

To run the site locally:

```bash
# Install dependencies (first time only)
npm install

# Start development server
npm run dev

# Open browser to: http://localhost:5173
```

## Making Updates

After making changes to your website:

```bash
# Add changes
git add .

# Commit with a message
git commit -m "Update services section"

# Push to GitHub
git push

# GitHub Actions will automatically rebuild and deploy
```

## Troubleshooting

### Site not deploying?
1. Check the **Actions** tab in your GitHub repository
2. Look for any error messages in the workflow logs
3. Ensure GitHub Pages is enabled in Settings > Pages

### Images not showing?
- Make sure images are in `/public/assets/` folder
- Reference them as `/assets/image-name.jpg` in your code

### Contact form not working?
- Verify your Formspree endpoint in `src/config/constants.js`
- Check your Formspree account for form submissions

### Build failing locally?
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

## Next Steps

1. **Customize Content:**
   - Update company info in `src/config/constants.js`
   - Add your project photos to `src/data/projects.js`
   - Update services in `src/data/services.js`
   - Add testimonials in `src/data/testimonials.js`

2. **Replace Logo:**
   - Add your logo to `/public/assets/logo.png`
   - Recommended size: 500x500px PNG

3. **Update Colors:**
   - Edit `src/styles/variables.css` to match your brand colors

4. **Test Everything:**
   - Test on mobile devices
   - Test contact form submissions
   - Check all navigation links
   - Verify all images load correctly

## Support

For detailed customization instructions, see [README.md](README.md)

---

**Your website is ready to go live! 🎉**

Built with care for Legacy Renova Design
