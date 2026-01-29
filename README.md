# 🔥 KBC - Only Real BBQ Website

A high-end, cinematic BBQ restaurant website built with React, Vite, and Tailwind CSS. Features a premium dark theme with smoke, fire, and grilled meat aesthetics.

![KBC BBQ](https://img.shields.io/badge/React-18.x-blue) ![Vite](https://img.shields.io/badge/Vite-5.x-purple) ![Tailwind](https://img.shields.io/badge/Tailwind-3.x-cyan)

---

## 🎯 Features

- ✅ **Cinematic Hero Section** - Auto-cycling video slideshow with 7 BBQ videos
- ✅ **Premium Menu Cards** - Interactive cards with hover effects
- ✅ **Responsive Design** - Mobile-first, fully responsive across all devices
- ✅ **Dark BBQ Theme** - Custom color palette with fire orange/red accents
- ✅ **Smooth Animations** - Subtle transitions and hover effects
- ✅ **Video Showcase** - Dual video section with auto-play
- ✅ **Image Gallery** - Photo grid with smoke overlay effects
- ✅ **Mobile Navigation** - Hamburger menu with slide-in drawer
- ✅ **Social Integration** - Instagram and WhatsApp links
- ✅ **Optimized Performance** - Fast loading and smooth scrolling

---

## 📁 Project Structure
```
kbc-bbq/
├── public/
│   ├── videos/
│   │   ├── bbq1.mp4
│   │   ├── bbq2.mp4
│   │   ├── bbq3.mp4
│   │   ├── bbq4.mp4
│   │   ├── bbq5.mp4
│   │   ├── bbq6.mp4
│   │   ├── bbq7.mp4
│   │   ├── vdo1.mp4
│   │   └── vdo2.mp4
│   └── images/
│       ├── full-bbq.jpg
│       ├── half-bbq.jpg
│       ├── qtr-bbq.jpg
│       ├── bbq1.jpg
│       ├── bbq2.jpg
│       ├── bbq3.jpg
│       └── bbq4.jpg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Menu.jsx
│   │   ├── WhyKBC.jsx
│   │   ├── Gallery.jsx
│   │   ├── VideoShowcase.jsx
│   │   ├── CTA.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Create the project**
```bash
npm create vite@latest kbc-bbq -- --template react
cd kbc-bbq
```

2. **Install dependencies**
```bash
npm install
npm install -D tailwindcss postcss autoprefixer
npm install react-icons
npx tailwindcss init -p
```

3. **Add all assets**
   - Place all videos in `public/videos/`
   - Place all images in `public/images/`

4. **Copy all code files**
   - Copy all component files to `src/components/`
   - Copy configuration files (tailwind.config.js, etc.)
   - Copy main files (App.jsx, main.jsx, index.css, index.html)

5. **Run development server**
```bash
npm run dev
```

6. **Open in browser**
   - Navigate to `http://localhost:5173`

---

## 🎨 Color Palette
```css
Primary Colors:
- BBQ Orange: #FF6B35
- BBQ Red: #D32F2F
- Dark: #1A1A1A
- Darker: #0D0D0D
- Charcoal: #2A2A2A

Text Colors:
- White: #FFFFFF
- Gray: #D1D5DB
- Light Gray: #9CA3AF
```

---

## 📱 Responsive Breakpoints
```css
Mobile: < 768px
Tablet: 768px - 1024px
Desktop: > 1024px
```

---

## 🧩 Components Overview

### 1. **Navbar**
- Sticky navigation with scroll effect
- Mobile hamburger menu
- Social media links
- Smooth scroll to sections

### 2. **Hero Section**
- Full-screen video background
- 7 videos cycling every 8 seconds
- Crossfade transitions
- CTA button
- Scroll indicator

### 3. **Menu Section**
- 3 menu cards (Full, Half, Quarter)
- Hover scale and glow effects
- Smoke overlay animation
- Responsive grid layout

### 4. **Why KBC Section**
- 3 key selling points
- Icon-based design
- Hover animations

### 5. **Gallery**
- 4-image grid
- Hover zoom effect
- Smoke overlay

### 6. **Video Showcase**
- 2 videos side-by-side
- Auto-play, muted, looped
- Responsive layout

### 7. **CTA Section**
- Bold statement text
- Action button
- Gradient background

### 8. **Footer**
- Brand name
- Social links
- Copyright info

---

## 🛠️ Build & Deploy

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deploy to Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

### Deploy to Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

---

## ⚡ Performance Optimization

- **Lazy loading** for images
- **Video optimization** - compressed and optimized formats
- **Code splitting** with Vite
- **Minified CSS/JS** in production
- **Optimized fonts** from Google Fonts
- **Smooth scroll behavior**

---

## 🎯 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📝 Customization Guide

### Change Colors
Edit `tailwind.config.js`:
```js
colors: {
  bbq: {
    orange: '#YOUR_COLOR',
    red: '#YOUR_COLOR',
    // ...
  }
}
```

### Change Fonts
Edit `src/index.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=YOUR_FONT');
```

### Update Social Links
Edit `src/components/Navbar.jsx` and `Footer.jsx`:
```jsx
<a href="https://instagram.com/YOUR_HANDLE">
<a href="https://wa.me/YOUR_NUMBER">
```

### Change Video Cycle Time
Edit `src/components/Hero.jsx`:
```jsx
}, 8000); // Change to your preferred milliseconds
```

---

## 🐛 Troubleshooting

### Videos not playing
- Ensure videos are in `public/videos/` folder
- Check video format (MP4 recommended)
- Verify video codecs are web-compatible

### Images not loading
- Ensure images are in `public/images/` folder
- Check image paths in components
- Verify image formats (JPG/PNG recommended)

### Tailwind styles not working
- Run `npx tailwindcss init -p` again
- Check `tailwind.config.js` content paths
- Restart development server

### Mobile menu not working
- Check if `react-icons` is installed
- Verify FaBars and FaTimes imports
- Clear browser cache

---

## 📦 Dependencies
```json
{
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-icons": "^5.0.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.17",
    "postcss": "^8.4.33",
    "tailwindcss": "^3.4.1",
    "vite": "^5.1.0"
  }
}
```

---

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

---

## 👨‍💻 Author

**KBC BBQ Website**
- Created with React, Vite & Tailwind CSS
- Designed for premium BBQ restaurant experience

---

## 🔗 Useful Links

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [React Icons](https://react-icons.github.io/react-icons)

---

## 💡 Tips for Success

1. **Optimize Videos**: Compress videos to reduce load time
2. **Use WebP**: Convert images to WebP for better performance
3. **Test Mobile**: Always test on real mobile devices
4. **SEO**: Add meta tags and alt attributes
5. **Analytics**: Integrate Google Analytics for tracking
6. **Performance**: Use Lighthouse to audit performance

---

## 🎉 Ready to Launch!

Your premium BBQ restaurant website is ready. Copy all files, add your assets, and run `npm run dev` to see it in action!

For support or questions, feel free to reach out.

**If there's smoke, it's KBC!** 🔥