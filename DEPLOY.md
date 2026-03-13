# 🚀 Deployment Guide — danisonsunu.dev

Complete guide to deploying your portfolio and connecting your custom domain.

---

## ⚡ Option 1: Vercel (Recommended — Fastest)

### Step 1: Push to GitHub
```bash
cd danison-portfolio
git init
git add .
git commit -m "feat: launch Danison Sunu portfolio"
git branch -M main
git remote add origin https://github.com/danisonsunu/portfolio.git
git push -u origin main
```

### Step 2: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) → Sign up with GitHub
2. Click **"Add New Project"**
3. Import your `portfolio` repository
4. Framework Preset: **"Other"** (static HTML)
5. Root Directory: `./`
6. Click **"Deploy"**

Your site is live at: `https://portfolio-danisonsunu.vercel.app`

### Step 3: Connect Custom Domain `danisonsunu.dev`
1. In Vercel dashboard → Your project → **"Settings"** → **"Domains"**
2. Add domain: `danisonsunu.dev`
3. Also add: `www.danisonsunu.dev`
4. Vercel will show you DNS records to add

---

## 🌍 DNS Configuration for `danisonsunu.dev`

Log into your domain registrar (GoDaddy / Namecheap / Google Domains / Cloudflare):

### For Vercel (A Records):

| Type | Name | Value | TTL |
|---|---|---|---|
| A | @ | 76.76.21.21 | Auto |
| CNAME | www | cname.vercel-dns.com | Auto |

### For Netlify (A Records):

| Type | Name | Value | TTL |
|---|---|---|---|
| A | @ | 75.2.60.5 | Auto |
| CNAME | www | [your-site].netlify.app | Auto |

### For GitHub Pages (A Records):

| Type | Name | Value | TTL |
|---|---|---|---|
| A | @ | 185.199.108.153 | Auto |
| A | @ | 185.199.109.153 | Auto |
| A | @ | 185.199.110.153 | Auto |
| A | @ | 185.199.111.153 | Auto |
| CNAME | www | danisonsunu.github.io | Auto |

> ⏱️ DNS propagation takes 1–48 hours. Use [dnschecker.org](https://dnschecker.org) to verify.

---

## 🔒 Enable HTTPS (SSL)

All three platforms (Vercel, Netlify, GitHub Pages) **automatically provision SSL certificates** via Let's Encrypt once DNS is configured. No action needed.

---

## Option 2: GitHub Pages (Free)

### Step 1: Push to GitHub
```bash
git init && git add . && git commit -m "Initial commit"
git remote add origin https://github.com/danisonsunu/danisonsunu.github.io.git
git push -u origin main
```

### Step 2: Enable GitHub Pages
1. Repository → **Settings** → **Pages**
2. Source: **"Deploy from a branch"**
3. Branch: `main` / `/ (root)`
4. Click **Save**
5. Live at: `https://danisonsunu.github.io`

### Step 3: Custom Domain
1. GitHub Pages settings → **"Custom domain"** → Enter `danisonsunu.dev`
2. Check **"Enforce HTTPS"**
3. Add DNS records shown above

### Auto-Deploy with GitHub Actions

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy Portfolio

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./
```

---

## Option 3: Netlify (Free)

### Drag & Drop Deploy (Instant)
1. Go to [netlify.com/drop](https://app.netlify.com/drop)
2. Drag your `danison-portfolio/` folder onto the page
3. Site is live instantly!

### Connect GitHub for Auto-Deploy
1. Netlify Dashboard → **"Add new site"** → **"Import from Git"**
2. Connect GitHub → Select repository
3. Build command: *(leave empty)*
4. Publish directory: `.`
5. Click **"Deploy site"**

### Custom Domain on Netlify
1. Site settings → **"Domain management"** → **"Add custom domain"**
2. Enter `danisonsunu.dev`
3. Follow DNS configuration instructions above

---

## 🔧 Environment Variables (for future backend features)

When you add backend functionality, set these in your deployment platform:

```bash
# Vercel
vercel env add EMAILJS_PUBLIC_KEY
vercel env add FORMSPREE_ID

# Netlify
# Dashboard → Site settings → Build & deploy → Environment variables
```

---

## 📊 Performance Optimization

After deploying, run these checks:

1. **Google PageSpeed Insights**: `pagespeed.web.dev`
2. **GTmetrix**: `gtmetrix.com`
3. **Lighthouse** (Chrome DevTools → Lighthouse tab)

### Expected Scores
| Metric | Target |
|---|---|
| Performance | 90+ |
| Accessibility | 85+ |
| Best Practices | 95+ |
| SEO | 90+ |

---

## 🔍 SEO Setup

Add this `<head>` metadata to `index.html` (already partially included):

```html
<meta name="description" content="Danison Sunu — CS Student specializing in Data Science. Building AI systems for healthcare, environment, and civic technology.">
<meta name="keywords" content="Danison Sunu, Data Science, AI Developer, Machine Learning, Portfolio">
<meta name="author" content="Danison Sunu">

<!-- Open Graph (Social previews) -->
<meta property="og:title" content="Danison Sunu | AI Developer Portfolio">
<meta property="og:description" content="Building Intelligent Systems with Data, Vision, and Code">
<meta property="og:image" content="https://danisonsunu.dev/assets/og-image.jpg">
<meta property="og:url" content="https://danisonsunu.dev">
<meta name="twitter:card" content="summary_large_image">

<!-- Canonical URL -->
<link rel="canonical" href="https://danisonsunu.dev">
```

---

## ✅ Post-Deployment Checklist

- [ ] Site loads at `danisonsunu.dev`
- [ ] HTTPS certificate active (padlock in browser)
- [ ] `www.danisonsunu.dev` redirects to apex domain
- [ ] All project GitHub links updated
- [ ] Resume PDF uploaded to `assets/resume.pdf`
- [ ] Contact form connected (Formspree / EmailJS)
- [ ] Real GitHub contribution graph connected
- [ ] Google Analytics / Umami added (optional)
- [ ] Site submitted to Google Search Console
- [ ] OG image created for social sharing

---

*Build with precision. Build boldly. ◈*
