# ⬡ AzureNav — Interactive Navigation Menu

A beautifully crafted, fixed-position navigation bar built with **pure HTML, CSS, and JavaScript** — no frameworks, no dependencies. It features a rich **blue colour palette**, scroll-aware styling, animated hover effects, a live scroll-progress bar, and a fully accessible mobile hamburger menu.

---

## ✨ Features

| Feature | Description |
|---|---|
| **Fixed Position** | Stays visible on every section as you scroll |
| **Scroll Detection** | Transitions from transparent → frosted-glass panel after 60 px of scroll |
| **Scroll Progress Bar** | A gradient blue line at the bottom of the nav tracks reading progress |
| **Active Link Highlighting** | The nav link matching the current section glows blue automatically |
| **Hover Micro-interactions** | Animated underline slide-in + background tint + ripple on click |
| **Mobile Hamburger Menu** | Smooth dropdown with animated X ↔ ☰ icon transition |
| **Keyboard Accessible** | `Escape` closes the mobile menu; focus is returned to the trigger |
| **Smooth Scroll** | JS-powered smooth scrolling with a CSS `scroll-behavior: smooth` fallback |
| **Performance** | Scroll handler is throttled via `requestAnimationFrame` |
| **Blue Colour Palette** | 11 CSS custom-property blues from `--blue-50` (#EFF6FF) to `--blue-950` (#172554) |

---

## 🗂️ File Structure

```
azure-nav/
├── index.html   ← Page structure & nav markup
├── style.css    ← All styling & CSS custom properties
├── script.js    ← Interactivity & scroll logic
└── README.md    ← This file
```

No build step, no package.json, no bundler. Open `index.html` in any modern browser.

---

## 🎨 Colour Palette

The entire UI is built on a single cohesive blue scale defined as CSS variables in `:root`:

| Variable | Hex | Use |
|---|---|---|
| `--blue-50` | `#EFF6FF` | Lightest tint |
| `--blue-200` | `#BFDBFE` | Body text on dark |
| `--blue-300` | `#93C5FD` | Active link colour |
| `--blue-400` | `#60A5FA` | Hover accent |
| `--blue-500` | `#3B82F6` | CTA button, progress bar |
| `--blue-600` | `#2563EB` | CTA button hover |
| `--blue-800` | `#1E40AF` | Mid-depth backgrounds |
| `--blue-900` | `#1E3A8A` | Section backgrounds |
| `--blue-950` | `#172554` | Deepest background |

---

## 🚀 Getting Started

### Option A — Open directly
```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/azure-nav.git

# Open in browser
open azure-nav/index.html     # macOS
start azure-nav\index.html    # Windows
xdg-open azure-nav/index.html # Linux
```

### Option B — Local dev server (recommended)
```bash
# With Node.js installed
npx serve azure-nav

# With Python 3
cd azure-nav && python -m http.server 8080
```

Then visit `http://localhost:8080`.

### Option C — GitHub Pages
1. Push this repo to GitHub.
2. Go to **Settings → Pages → Source → main branch / root folder**.
3. Your nav will be live at `https://YOUR_USERNAME.github.io/azure-nav/`.

---

## 🔧 Customisation

### Change the colour scheme
All colours are CSS custom properties in `:root` inside `style.css`. Swap values to rebrand in one place.

### Change nav links
Edit the `<ul class="nav-links">` in `index.html`. Each `<a>` needs:
- `href="#section-id"` — must match the target `<section id="...">` 
- `data-label="Label"` — used for the ghost hover text

### Change the scroll threshold
In `script.js`, adjust:
```js
const SCROLL_THRESHOLD = 60; // px
```

### Add new sections
1. Add `<section id="your-id" class="section section--light">` in `index.html`.
2. Add a matching `<li><a href="#your-id" class="nav-link" data-label="Label">Label</a></li>` in both the desktop and mobile link lists.

---

## 🌐 Browser Support

| Browser | Support |
|---|---|
| Chrome / Edge | ✅ Full |
| Firefox | ✅ Full |
| Safari 15+ | ✅ Full (`backdrop-filter` supported) |
| Safari < 15 | ✅ Graceful degradation (no blur) |
| Mobile Chrome / Safari | ✅ Full |

---

## ♿ Accessibility

- `role="navigation"` and `aria-label` on the `<nav>`
- `aria-expanded` / `aria-hidden` toggled on hamburger and mobile menu
- `Escape` key closes the mobile menu and returns focus to the trigger
- All interactive elements are keyboard-focusable
- Colour contrast meets WCAG AA for text on dark backgrounds

---

## 📋 How It Works

### Scroll detection (`script.js`)
```js
window.addEventListener('scroll', () => {
  requestAnimationFrame(() => handleScroll());
}, { passive: true });
```
`requestAnimationFrame` throttling keeps the scroll handler smooth even on low-end devices.

### Nav state transition (`style.css`)
```css
.navbar {
  background: transparent;
  transition: background 0.32s cubic-bezier(0.4, 0, 0.2, 1);
}
.navbar.scrolled {
  background: rgba(14, 28, 64, 0.82);
  backdrop-filter: blur(20px);
}
```
JavaScript simply toggles `.scrolled`; CSS handles the animation.

### Active link tracking
The script calculates which `<section>` is in view at 40% of the viewport height and adds `.active` to the matching `<a>`:
```js
link.classList.toggle('active', href === currentId);
```

---

## 📄 Licence

MIT — free to use, modify, and distribute. A ⭐ is always appreciated!

---

## 🙌 Credits

- Fonts: [Syne](https://fonts.google.com/specimen/Syne) + [DM Sans](https://fonts.google.com/specimen/DM+Sans) via Google Fonts  
- Colour scale inspired by [Tailwind CSS](https://tailwindcss.com/docs/customizing-colors) blue palette  
- Built with ♥ using only vanilla web technologies
