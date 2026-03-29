# Portfolio Deployment Guide - GitHub Pages

This guide walks you through deploying your portfolio to GitHub Pages to make it live on the web.

---

## 📋 Prerequisites

Before you start, make sure you have:
- A GitHub account (free at https://github.com)
- Git installed on your computer ([https://git-scm.com/download](https://git-scm.com/download))
- Your portfolio files ready (HTML, CSS, JS)

---

## Step 1: Create a GitHub Account (if you don't have one)

1. Go to https://github.com
2. Click "Sign up"
3. Follow the registration steps
4. Verify your email address

---

## Step 2: Create a New Repository

### Option A: Using GitHub Web Interface (Easier)

1. Log in to GitHub
2. Click the **+** icon in the top-right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `kanishkdas.github.io`
     - ⚠️ **IMPORTANT**: Replace `kanishkdas` with your GitHub username
     - **Must** be in this exact format for GitHub Pages to work
   - **Description**: "My Android Developer Portfolio"
   - **Visibility**: Select **Public** (required for free GitHub Pages)
   - Check **"Add a README file"**
5. Click **"Create repository"**

### Option B: Using Git Command Line

```bash
# Navigate to your portfolio folder
cd "c:\Users\kanis\OneDrive\Documents\Portfolio"

# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial portfolio commit"

# Add remote repository (replace USERNAME with your GitHub username)
git remote add origin https://github.com/USERNAME/USERNAME.github.io.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## Step 3: Configure GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** (top-right area)
3. In the left sidebar, click **"Pages"**
4. Under "Build and deployment":
   - **Source**: Select **"Deploy from a branch"**
   - **Branch**: Select **main** (or master if that's your default)
   - **Folder**: Select **/ (root)** if files are in root, or **/docs** if in a docs folder
5. Click **"Save"**
6. Wait a few seconds - you'll see a green checkmark with your live URL

---

## Step 4: Upload Your Portfolio Files

### Option A: Using GitHub Web Interface (Beginner-Friendly)

1. In your repository, click **"Add file"** → **"Upload files"**
2. Drag and drop your portfolio files:
   - `index.html`
   - `css/` folder (with styles.css and responsive.css)
   - `js/` folder (with main.js, navigation.js, dark-mode.js)
   - `assets/` folder (with images when you add them)
   - `README.md`
   - Any other files
3. Add a commit message: "Add portfolio files"
4. Click **"Commit changes"**

### Option B: Using Git Command Line (Recommended)

```bash
# Navigate to portfolio folder
cd "c:\Users\kanis\OneDrive\Documents\Portfolio"

# Initialize git (if you haven't already)
git init

# Add all files to staging
git add .

# Create a commit
git commit -m "Initial portfolio upload"

# Add remote (replace USERNAME with your GitHub username)
git remote add origin https://github.com/USERNAME/USERNAME.github.io.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## Step 5: Access Your Live Portfolio

After uploading, your portfolio will be live at:

```
https://USERNAME.github.io
```

Replace `USERNAME` with your GitHub username.

For example, if your username is `kanishkdas`:
```
https://kanishkdas.github.io
```

⏱️ **Note**: It may take 1-2 minutes for the site to be published. If you don't see it immediately, refresh the page or wait a moment.

---

## Step 6: Test Your Live Portfolio

1. Open your portfolio URL in a browser
2. Test all features:
   - ✅ Navigation links work
   - ✅ Hamburger menu (on mobile)
   - ✅ Dark mode toggle
   - ✅ Contact form
   - ✅ All sections display correctly
   - ✅ Responsive design works

### Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| 404 error | Check repository name is `USERNAME.github.io` |
| Site not loading | Wait 2-3 minutes, then refresh |
| Files not updating | Clear browser cache (Ctrl+Shift+Del) |
| Images not showing | Check file paths are correct in HTML |

---

## Step 7: Set Up Custom Domain (Optional)

Want to use a custom domain like `kanishkdas.com`? Here's how:

### 7.1 Purchase a Domain

1. Visit domain registrars:
   - Namecheap.com
   - GoDaddy.com
   - Google Domains
   - Others...

2. Search for your domain
3. Purchase for 1+ years
4. Remember your domain registrar login

### 7.2 Configure DNS Records

1. Log in to your domain registrar
2. Find **DNS Settings** or **Nameservers**
3. Add these DNS records:

```
Type: A
Host: @
Value: 185.199.108.153

Type: A
Host: @
Value: 185.199.109.153

Type: A
Host: @
Value: 185.199.110.153

Type: A
Host: @
Value: 185.199.111.153

Type: CNAME
Host: www
Value: USERNAME.github.io
```

### 7.3 Configure GitHub Pages with Custom Domain

1. Go to your GitHub repository
2. Click **Settings** → **Pages**
3. Under "Custom domain", enter your domain (e.g., `kanishkdas.com`)
4. Click **Save**
5. Check **"Enforce HTTPS"** (recommended)

⏱️ **Note**: DNS changes can take 24-48 hours to propagate fully.

Your portfolio will be available at:
- `https://kanishkdas.com`
- `https://www.kanishkdas.com`

---

## Step 8: Update Your Portfolio

### Make Changes Locally

1. Edit your portfolio files locally
2. Test them in your browser before uploading

### Option A: Web Interface Updates

1. Go to your GitHub repository
2. Click on the file you want to edit
3. Click the pencil icon (Edit)
4. Make changes
5. Scroll down and click **"Commit changes"**
6. Site updates automatically in 1-2 minutes

### Option B: Command Line Updates

```bash
# Navigate to portfolio folder
cd "c:\Users\kanis\OneDrive\Documents\Portfolio"

# Make your changes to files...

# Stage changes
git add .

# Commit changes
git commit -m "Update portfolio with new projects"

# Push to GitHub
git push origin main
```

---

## Step 9: Add Your Projects

Once deployed, keep adding your projects:

1. **Update index.html**:
   - Replace project titles and descriptions
   - Add project links and GitHub URLs
   - Add screenshots

2. **Add images**:
   - Create folders in `assets/images/`
   - Upload project screenshots
   - Update image paths in HTML

3. **Commit and push**:
```bash
git add .
git commit -m "Add new Android projects"
git push origin main
```

---

## Step 10: Maintenance & Monitoring

### Regularly Update

- Add new projects as you build them
- Update skills and technologies
- Refresh the about section
- Add blog posts or case studies

### Monitor Analytics (Optional)

Add Google Analytics to track visitors:

1. Go to https://analytics.google.com
2. Create a new property for your domain
3. Add the tracking code to your HTML (before closing `</head>` tag):

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-YOUR-TRACKING-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-YOUR-TRACKING-ID');
</script>
```

4. Push changes to GitHub

---

## Quick Commands Reference

### First Time Setup
```bash
cd c:\Users\kanis\OneDrive\Documents\Portfolio
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USERNAME/USERNAME.github.io.git
git branch -M main
git push -u origin main
```

### Subsequent Updates
```bash
git add .
git commit -m "Description of changes"
git push origin main
```

### Check Status
```bash
git status
```

### View Commit History
```bash
git log --oneline
```

---

## Troubleshooting

### "Remote origin already exists"
```bash
git remote set-url origin https://github.com/USERNAME/USERNAME.github.io.git
```

### "Fatal: not a git repository"
Make sure you're in the portfolio folder and ran `git init`

### Portfolio doesn't update after push
- Wait 2-3 minutes
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+Shift+R)

### 404 on GitHub Pages
- Check repository name is exactly: `USERNAME.github.io`
- Check Settings > Pages shows "Deployed successfully"

---

## Security Tips

✅ **Keep your GitHub safe:**
- Use a strong password
- Enable two-factor authentication (2FA)
- Never commit sensitive information
- Use `.gitignore` for private files

⚠️ **Before pushing:**
- Remove API keys or secrets
- Check file paths are relative, not absolute
- Test locally first

---

## Performance Optimization

Before deploying, optimize your portfolio:

### 1. Optimize Images
```bash
# Install ImageMagick (on Windows via Chocolatey)
magick convert image.jpg -quality 85 -resize 1200x image-optimized.jpg
```

### 2. Minify CSS and JavaScript
Use online tools:
- https://minify-js.com
- https://cssminifier.com

### 3. Test Performance
Use Google Lighthouse:
1. Open your portfolio in Chrome
2. Press F12 (Developer Tools)
3. Click "Lighthouse"
4. Click "Analyze page load"
5. Review recommendations

---

## Next Steps After Deployment

🎉 **Congratulations! Your portfolio is live!**

Now:
1. Share your URL: `https://USERNAME.github.io`
2. Add to your LinkedIn, resume, and profiles
3. Continue building projects
4. Update portfolio regularly
5. Monitor visitor feedback

---

## Additional Resources

- [GitHub Pages Documentation](https://pages.github.com)
- [Git Documentation](https://git-scm.com/doc)
- [GitHub Help](https://docs.github.com)
- [GitHub Students Program](https://education.github.com/students) (free benefits!)

---

## Summary

| Step | Task | Time |
|------|------|------|
| 1 | Create GitHub account | 5 min |
| 2 | Create repository | 2 min |
| 3 | Configure GitHub Pages | 2 min |
| 4 | Upload files | 5 min |
| 5 | Test live site | 5 min |
| 6 | Optional: Set custom domain | 15 min + 24-48 hours |
| **Total** | **Basic deployment** | **~20 minutes** |

---

## Support

If you get stuck:
1. Check the GitHub Pages documentation
2. Search GitHub Community Discussions
3. Ask on Stack Overflow
4. Check your portfolio's GitHub Issues section

---

**Your portfolio is now ready to be seen by the world! 🚀**

*Last Updated: March 29, 2026*
