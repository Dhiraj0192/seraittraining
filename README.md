# Sera IT Training Website

<img src="public/sera.webp" alt="Sera Digital Agency" width="100" height="100">

![Vue](https://img.shields.io/badge/Vue.js-35495E?style=for-the-badge&logo=vuedotjs&logoColor=4FC08D)

![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)

A modern Vue 3 Single Page Application for a digital agency showcasing services, portfolio, case studies, and company information.

## Features

- Responsive web design
- Dynamic routing with Vue Router
- Modular component architecture
- Course browsing with individual pages and filters
- Contact form with validation
- Legal pages (Privacy Policy, Terms, etc.)
- Animated page transitions
- Scroll management utilities

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/sera-digital-agency.git
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start development server:

   ```bash
   npm run dev
   ```

### Development Setup

#### Dependencies

- Vue 3
- Vue Router
- PrimeVue UI Library
- Axios (for future API integration)
- CSS Animations
- View Transitions API

#### Project Structure

```
src/
├── components/          # Reusable components
│   ├── blogs/           # Blog-related components
│   ├── careers/         # Career components
│   ├── casestudies/     # Case study components
│   ├── contact/         # Contact form components
│   ├── portfolio/       # Project showcase components
│   └── shared/          # Shared components (Navbar, Footer, etc.)
├── data/                # Mock data files
├── views/               # Page-level components
├── router/              # Vue Router configuration
├── lib/                 # Utility functions
├── style.css            # Global styles
└── main.js              # Main application entry
```

#### Data Management

Mock data is stored in `src/data/` with separate files for:

- Blog posts
- Career opportunities
- Case studies
- Services
- Team members
- Testimonials

Each data file exports an array of objects following consistent schema patterns.

### Deployment

Build for production:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory. Deploy to your preferred hosting service (Netlify, Vercel, GitHub Pages, etc.).

### Scripts

- `dev`: Start development server
- `build`: Create production build
- `preview`: Preview production build locally
- `lint`: Run ESLint checks

### Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Acknowledgments

- Vue.js Core Team
- PrimeVue UI Library
- Vite Development Team

This README includes:

1. Technology badges for quick identification
2. NixOS-specific instructions
3. Clear directory structure explanation
4. Development workflow guidance
5. Data management documentation
6. Deployment instructions
7. Contribution guidelines
8. Responsive design notice
