# Flowly - Premium Productivity & Habit Tracker SaaS

A modern, production-grade habit tracker and productivity app built with React, Vite, and TailwindCSS.

## Features

- 🎯 **Unified Planning** - Integrate tasks and calendar in one seamless view
- 📈 **Habit Mastery** - Track routines with visual streaks and insights
- 🧘 **Deep Work Focus** - Minimize distractions with a clean interface
- 📊 **Weekly Insights** - Understand your energy levels and focus patterns
- ⚡ **Lightning Fast** - Built with Vite for optimal performance
- 🎨 **Beautiful UI** - Pixel-perfect design with TailwindCSS
- 📱 **Responsive** - Works seamlessly on all devices

## Tech Stack

- **Framework:** React 18.3
- **Build Tool:** Vite 5.1
- **Styling:** TailwindCSS 3.4
- **Routing:** React Router DOM 6.22
- **Linting:** ESLint
- **Package Manager:** npm

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The app will open automatically at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
flowly/
├── src/
│   ├── components/
│   │   ├── common/        # Reusable components (Logo, etc.)
│   │   ├── layout/        # Layout components (Navbar, Footer)
│   │   ├── sections/      # Page sections (Hero, Features, CTA)
│   │   └── ui/           # UI primitives (Button, Card, Container)
│   ├── App.jsx           # Main app component
│   ├── main.jsx          # App entry point
│   └── index.css         # Global styles and Tailwind imports
├── index.html            # HTML template
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # TailwindCSS configuration
└── package.json          # Dependencies and scripts
```

## Best Practices Implemented

- ✅ Component-based architecture
- ✅ Reusable UI components with consistent API
- ✅ Responsive design with mobile-first approach
- ✅ Performance optimizations (code splitting, lazy loading ready)
- ✅ Semantic HTML and accessibility considerations
- ✅ Clean and maintainable code structure
- ✅ Production-ready build configuration
- ✅ SEO-friendly meta tags
- ✅ Modern ES6+ JavaScript

## Customization

### Colors

Edit `tailwind.config.js` to customize the color palette. The app uses a custom navy theme with primary accent colors.

### Fonts

The app uses Inter font from Google Fonts. You can change this in `index.html`.

### Content

Update the content in component files located in `src/components/sections/`.

## License

MIT

## Support

For support, email support@flowly.app or join our Discord community.
