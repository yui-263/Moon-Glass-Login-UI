# NightPass — Free Moonglass Login UI Template

> A minimal, glassmorphism-style login page built with pure HTML, CSS & JavaScript. Zero dependencies. Production-ready.

![Passakorn Preview](preview.png)

---

## 📁 File Structure

```
Moon Glass Login-UI-Template/
├── index.html      ← Main page markup
├── style.css       ← All styling & animations
├── script.js       ← Validation, toggle, loading state
└── README.md       ← This file
```

---

## 🚀 Quick Start

1. **Download** and unzip the template folder.
2. **Open** `index.html` in any modern browser — no build step needed.
3. Done! You should see the login UI immediately.

> **Requires an internet connection on first load** to fetch Google Fonts.  
> For fully offline use, download the fonts and update the `<link>` tag in `index.html`.

---

## 🎨 How to Change Colors

All colors are defined as **CSS variables** at the top of `style.css` (inside `:root {}`).

### Change the accent gradient (buttons, focus rings, brand name)

```css
:root {
  --accent-a: #a78bfa;   /* ← Change this (violet) */
  --accent-b: #38bdf8;   /* ← Change this (cyan)   */
}
```

### Change the background

```css
:root {
  --bg: #080b12;   /* ← Deep navy-black. Try #0d0d0d for pure dark */
}
```

### Change the ambient glow blobs

```css
:root {
  --blob-1: rgba(167, 139, 250, 0.22);  /* violet blob */
  --blob-2: rgba(56, 189, 248, 0.18);   /* cyan blob   */
  --blob-3: rgba(244, 114, 182, 0.14);  /* pink blob   */
}
```

### Light mode example
Simply override the variables in a `[data-theme="light"]` selector or `@media (prefers-color-scheme: light)`.

---

## ✏️ How to Change Text

All visible text is in `index.html`. Search for the text you want to change:

| Text to change          | Where to find it in `index.html`         |
|-------------------------|------------------------------------------|
| Brand name ("NightPass")| `<span class="brand-name">`              |
| Page title              | `<title>` tag in `<head>`                |
| Heading ("Welcome back")| `<h1>` inside `.heading`                 |
| Subtitle                | `<p>` inside `.heading`                  |
| Email placeholder       | `placeholder="..."` on `#email`          |
| Password placeholder    | `placeholder="..."` on `#password`       |
| "Remember me" text      | Inside `.checkbox-label`                 |
| Sign in button label    | `<span class="btn-text">Sign in</span>`  |
| Sign up link text       | Inside `.signup-prompt`                  |

---

## 🔌 How to Connect Your Backend

In `script.js`, find the section marked `TODO` inside the `form.addEventListener('submit', ...)` handler.  
Replace the mock delay with a real `fetch()` call:

```javascript
const res = await fetch('/api/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: emailInput.value.trim(),
    password: passwordInput.value,
    remember: document.getElementById('rememberMe').checked
  })
});

if (!res.ok) throw new Error('Invalid credentials');
const data = await res.json();
window.location.href = data.redirect || '/dashboard';
```

### Social OAuth (Google / Discord)

Find `document.querySelectorAll('.social-btn')` in `script.js` and replace the `alert()` with your OAuth redirect:

```javascript
window.location.href = `/auth/${provider.toLowerCase()}`;
```

---

## ☁️ How to Deploy

### Option A — Static hosting (Netlify / Vercel)
1. Drag the project folder into [netlify.com/drop](https://netlify.com/drop) or [vercel.com](https://vercel.com).
2. Done — live in under 30 seconds.

### Option B — GitHub Pages
1. Push the folder to a GitHub repository.
2. Go to **Settings → Pages** → set source to **main branch / root**.
3. Your page is live at `https://yourusername.github.io/repo-name`.

### Option C — Traditional hosting (cPanel, FTP)
1. Upload all files to your `public_html` folder.
2. Visit your domain — the login page loads immediately.

### Option D — Node.js / Express
```javascript
const express = require('express');
const app = express();
app.use(express.static(__dirname)); // Serve from project root
app.listen(3000);
```

---

## ⚙️ Browser Support

| Browser | Support |
|---------|---------|
| Chrome 88+ | ✅ Full |
| Firefox 90+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Edge 88+ | ✅ Full |
| IE 11 | ❌ Not supported |

---

## 📦 What's Included

- ✅ Moon glassmorphism UI
- ✅ Animated background blobs
- ✅ Noise texture overlay
- ✅ Email & password inputs with icons
- ✅ Show / hide password toggle
- ✅ Remember me checkbox (custom styled)
- ✅ Client-side form validation with error messages
- ✅ Button loading state with spinner
- ✅ Google & Discord social login buttons
- ✅ Smooth hover animations & shimmer effect
- ✅ Responsive (mobile-first)
- ✅ Accessible (ARIA labels, keyboard navigation, focus rings)
- ✅ Zero dependencies — vanilla HTML/CSS/JS only
- ✅ Well-commented code

---

## 📄 License

Free for personal and commercial use.

You may:
- ✅ Use this template in personal projects
- ✅ Use this template in business or client projects
- ✅ Modify the source code to fit your needs

You may not:
- ❌ Resell this template
- ❌ Redistribute the source files
- ❌ Repackage or upload this template to marketplaces, template sites, or download websites

Attribution is appreciated but not required.

© Passakorn

*Made with care for developers who value clean code and great design.*