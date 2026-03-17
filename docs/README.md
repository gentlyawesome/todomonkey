# TodoMonkey Website

This directory contains the GitHub Pages website for TodoMonkey, including the landing page, privacy policy, support documentation, and terms of service.

## 📁 Files

- **index.html** - Main landing page showcasing TodoMonkey features
- **privacy.html** - Privacy policy (required by Apple App Store)
- **support.html** - Support page with FAQs and troubleshooting
- **terms.html** - Terms of service
- **about.html** - About Business Angels Web Co.
- **styles.css** - Yellow-themed, accessible CSS with WCAG AAA compliance
- **README.md** - This file

## 🌐 Live URL

Once deployed, the website will be available at:
```
https://gentlyawesome.github.io/todomonkey/
```

Individual pages:
- Privacy Policy: `https://gentlyawesome.github.io/todomonkey/privacy.html`
- Support: `https://gentlyawesome.github.io/todomonkey/support.html`
- Terms: `https://gentlyawesome.github.io/todomonkey/terms.html`
- About: `https://gentlyawesome.github.io/todomonkey/about.html`

## 🚀 Deployment Instructions

### Step 1: Push to GitHub

1. Make sure you're in the TodoMonkey directory:
   ```bash
   cd TodoMonkey
   ```

2. Initialize git repository (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Add TodoMonkey website and app"
   ```

3. Create a new repository on GitHub named `todomonkey`

4. Push to GitHub:
   ```bash
   git remote add origin https://github.com/gentlyawesome/todomonkey.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Enable GitHub Pages

1. Go to your repository on GitHub: `https://github.com/gentlyawesome/todomonkey`

2. Click **Settings** (top right)

3. In the left sidebar, click **Pages**

4. Under "Build and deployment":
   - **Source**: Select "Deploy from a branch"
   - **Branch**: Select `main`
   - **Folder**: Select `/docs`
   - Click **Save**

5. Wait 1-2 minutes for GitHub to build and deploy

6. Your site will be live at: `https://gentlyawesome.github.io/todomonkey/`

### Step 3: Verify Deployment

Visit each page to ensure everything works:
- ✅ https://gentlyawesome.github.io/todomonkey/
- ✅ https://gentlyawesome.github.io/todomonkey/privacy.html
- ✅ https://gentlyawesome.github.io/todomonkey/support.html
- ✅ https://gentlyawesome.github.io/todomonkey/terms.html
- ✅ https://gentlyawesome.github.io/todomonkey/about.html

## 📱 App Store Connect URLs

Use these URLs in App Store Connect:

- **Privacy Policy URL**: `https://gentlyawesome.github.io/todomonkey/privacy.html`
- **Support URL**: `https://gentlyawesome.github.io/todomonkey/support.html`
- **Marketing URL** (optional): `https://gentlyawesome.github.io/todomonkey/`

## 🎨 Design Features

- **Yellow Theme**: Primary color #FFD700 (gold) matching the app
- **Accessible**: WCAG AAA compliant (7:1+ contrast ratios)
- **Responsive**: Mobile-friendly design
- **Senior-Friendly**: Large text, clear navigation, simple layout
- **Fast**: No external dependencies, pure HTML/CSS

## 🔧 Making Updates

To update the website:

1. Edit the HTML/CSS files in the `docs/` directory
2. Test locally by opening the HTML files in a browser
3. Commit and push changes:
   ```bash
   git add docs/
   git commit -m "Update website content"
   git push
   ```
4. GitHub Pages will automatically rebuild (takes 1-2 minutes)

## 📝 Content Guidelines

When updating content:

- **Keep it simple**: Use clear, plain language
- **Stay accessible**: Maintain WCAG AAA contrast ratios
- **Be consistent**: Follow the existing tone and style
- **Test thoroughly**: Check all links and pages work
- **Mobile-first**: Always test on mobile devices

## 🎯 SEO & Meta Tags

All pages include:
- Descriptive `<title>` tags
- Meta descriptions for search engines
- Semantic HTML structure
- Proper heading hierarchy (h1, h2, h3)
- Alt text for images (when added)

## 🔒 Privacy & Security

- No tracking scripts or analytics
- No cookies
- No external dependencies
- No data collection
- HTTPS enforced by GitHub Pages

## 📧 Contact

For website issues or updates:
- Email: support@businessangelsweb.com
- Website: http://businessangelsweb.com/

## 📄 License

© 2026 Business Angels Web Co. All rights reserved.
