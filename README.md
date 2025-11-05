# Legacy Renova Design

A premium, luxury renovation company website built with React.js, designed for easy customization and deployment to GitHub Pages.

## Features

- Modern, responsive design with luxury aesthetics
- Fully customizable color scheme and content
- Smooth animations with Framer Motion
- Contact form integration with Formspree
- Project portfolio with lightbox gallery
- Services showcase with icon integration
- Customer testimonials section
- SEO optimized
- Mobile-first responsive design
- GitHub Pages deployment ready

## Tech Stack

- **React 18.3** - UI library
- **Vite 5.4** - Build tool and dev server
- **React Router DOM 6.28** - Client-side routing
- **Framer Motion 11.15** - Animation library
- **React Icons 5.4** - Icon library
- **Formspree** - Contact form backend

## Getting Started

### Prerequisites

- Node.js 18+ and npm installed
- Git installed
- GitHub account (for deployment)

### Installation

1. **Clone or download this repository**

```bash
git clone https://github.com/YOUR_USERNAME/Legacy_Renova_Design.git
cd Legacy_Renova_Design
```

2. **Install dependencies**

```bash
npm install
```

3. **Start development server**

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## Customization Guide

This website is designed with **separation of concerns** for easy modification. Here's how to customize different aspects:

### 1. Company Information

Edit [src/config/constants.js](src/config/constants.js):

```javascript
export const COMPANY_INFO = {
  name: 'Your Company Name',
  email: 'your-email@example.com',
  phone: '904-338-3374',
  // ... update all fields
}
```

### 2. Color Scheme

Edit [src/styles/variables.css](src/styles/variables.css):

```css
:root {
  --color-primary: #C9A961; /* Your primary color */
  --color-dark: #1A1A1A;    /* Your dark color */
  /* ... update color variables */
}
```

All colors will update automatically throughout the site.

### 3. Services

Edit [src/data/services.js](src/data/services.js):

- Add, remove, or modify services
- Change icons (import from `react-icons/fa6`)
- Update descriptions

### 4. Portfolio Projects

Edit [src/data/projects.js](src/data/projects.js):

1. Add your project images to `/public/assets/projects/`
2. Update the projects array with your information
3. Images should be 1200x900px (4:3 ratio) for best results

### 5. Testimonials

Edit [src/data/testimonials.js](src/data/testimonials.js):

- Add, remove, or modify testimonials
- Update customer names, ratings, and feedback

### 6. Logo and Branding

- Replace `/public/assets/logo.png` with your logo
- Recommended size: 500x500px minimum
- Format: PNG with transparency

### 7. Navigation Menu

Edit [src/config/constants.js](src/config/constants.js):

```javascript
export const NAVIGATION_LINKS = [
  { path: '/', label: 'Home' },
  // Add or remove navigation items
]
```

### 8. Contact Form

The contact form uses Formspree. To set it up:

1. Go to [Formspree.io](https://formspree.io)
2. Create a free account
3. Create a new form
4. Copy your form endpoint
5. Update in [src/config/constants.js](src/config/constants.js):

```javascript
export const FORM_CONFIG = {
  formspreeEndpoint: 'https://formspree.io/f/YOUR_FORM_ID',
}
```

## Deployment to GitHub Pages

### Option 1: Automatic Deployment (Recommended)

The site is configured for automatic deployment via GitHub Actions.

1. **Push code to GitHub:**

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/Legacy_Renova_Design.git
git push -u origin main
```

2. **Enable GitHub Pages:**
   - Go to your repository settings
   - Navigate to "Pages" section
   - Under "Source", select "GitHub Actions"

3. **Automatic deployment:**
   - Every push to the `main` branch will trigger a deployment
   - Your site will be live at: `https://YOUR_USERNAME.github.io/Legacy_Renova_Design/`

### Option 2: Manual Deployment

```bash
npm run build
npm run deploy
```

### Custom Domain Setup

1. **Add your custom domain:**
   - Go to repository Settings > Pages
   - Add your custom domain
   - Configure DNS with your domain provider

2. **Update base path in [vite.config.js](vite.config.js):**

```javascript
export default defineConfig({
  base: '/', // Change from '/Legacy_Renova_Design/' to '/'
})
```

3. **Update router basename in [src/App.jsx](src/App.jsx):**

```javascript
<Router basename="/"> {/* Change from "/Legacy_Renova_Design" to "/" */}
```

## Project Structure

```
Legacy_Renova_Design/
├── public/                 # Static assets
│   └── assets/            # Images, logo
├── src/
│   ├── components/
│   │   ├── common/        # Reusable components (Button, Card, Input)
│   │   ├── layout/        # Layout components (Header, Footer)
│   │   └── sections/      # Page sections (Hero, Services, Gallery)
│   ├── pages/             # Page components (Home, About, Services, etc.)
│   ├── styles/            # Global styles and CSS variables
│   ├── data/              # Content data (easy to modify!)
│   ├── config/            # App configuration
│   └── main.jsx           # Entry point
├── .github/workflows/     # GitHub Actions for deployment
├── index.html             # HTML template
├── vite.config.js         # Vite configuration
└── package.json           # Dependencies and scripts
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run deploy` - Deploy to GitHub Pages (manual)

## Modifying Content

### Adding a New Service

1. Open `src/data/services.js`
2. Import an icon from `react-icons/fa6`
3. Add a new service object to the array
4. Save - it will appear automatically!

### Adding a New Project

1. Add your project image to `/public/assets/projects/`
2. Open `src/data/projects.js`
3. Add a new project object
4. Set `featured: true` to show on homepage

### Changing Page Content

All pages are in `src/pages/`:
- `Home.jsx` - Landing page
- `About.jsx` - About page
- `Services.jsx` - Services page
- `Portfolio.jsx` - Portfolio/gallery page
- `Contact.jsx` - Contact form page

Edit the text directly in these files.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance

- Optimized for fast loading
- Lazy loading for images
- Code splitting
- Minified production builds

## Accessibility

- Semantic HTML
- ARIA labels
- Keyboard navigation support
- Color contrast compliance

## Troubleshooting

### Build Errors

If you encounter build errors:

```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Deployment Issues

If GitHub Pages isn't deploying:
1. Check Actions tab for error logs
2. Ensure GitHub Pages is enabled in settings
3. Verify the workflow file permissions

### Local Development Issues

```bash
# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

## Support

For questions or issues:
- Open an issue on GitHub
- Check the documentation in this README
- Review the code comments for guidance

## License

This project is free to use and modify for your business needs.

---

Built with ❤️ for Legacy Renova Design

**Quick Start Checklist:**
- [ ] Update company info in `src/config/constants.js`
- [ ] Replace logo in `/public/assets/logo.png`
- [ ] Update colors in `src/styles/variables.css`
- [ ] Add your services in `src/data/services.js`
- [ ] Add your projects in `src/data/projects.js`
- [ ] Add testimonials in `src/data/testimonials.js`
- [ ] Set up Formspree for contact form
- [ ] Test locally with `npm run dev`
- [ ] Deploy to GitHub Pages
- [ ] Add custom domain (optional)
