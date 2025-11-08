# MagnaCare Healthcare Website

A modern, responsive healthcare website built with Next.js, featuring accessible components and professional design.

## 🚀 Quick Start

### Prerequisites
- Node.js 18.0 or later
- npm, yarn, pnpm, or bun package manager

### Installation & Running

1. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

2. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

3. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint for code quality

## 📁 Project Structure

```
magnacare/
├── public/                     # Static assets
│   └── assets/                 # Images, icons, SVGs
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── globals.css         # Global styles & CSS variables
│   │   ├── layout.js           # Root layout with fonts
│   │   └── page.js             # Homepage
│   ├── components/
│   │   ├── layout/             # Layout components
│   │   │   ├── Header/         # Site header
│   │   │   ├── Notification/   # Notification banner
│   │   │   └── index.js        # Layout exports
│   │   ├── sections/           # Page sections
│   │   │   ├── HeroSection/    # Hero with gradient title
│   │   │   ├── NetworkSection/ # Network info section
│   │   │   ├── LearnMoreSection/ # CTA section
│   │   │   └── index.js        # Section exports
│   │   ├── forms/              # Form components
│   │   │   ├── LearnMoreForm/  # Contact form
│   │   │   └── index.js        # Form exports
│   │   └── ui/                 # Reusable UI components
│   │       ├── Button/         # Accessible button components
│   │       └── Input/          # Accessible form inputs
│   └── utils/
│       └── constants/
│           └── content.js      # Centralized content management
├── eslint.config.mjs          # ESLint configuration
├── jsconfig.json              # JavaScript configuration
├── next.config.mjs            # Next.js configuration
└── package.json               # Dependencies & scripts
```

## 🎨 Design System

### Typography
- **Primary Sans-serif**: Inter (Google Fonts)
- **Display Font**: Krona One (Google Fonts)
- **Serif Accent**: Playfair Display (Google Fonts)

### Color Palette
```css
--black: #001A2E
--blue: #003E6D
--dark-blue: #00192C
--light-blue: #54C9FF
--orange: #FF763C
--white: #E5F2F8
```

### Font Variables
```css
--font-messina-sans: Inter
--font-krona-one: Krona One
--font-messina-serif: Playfair Display
```

## ♿ Accessibility Features

### WCAG 2.1 AA Compliant
- **Keyboard Navigation**: Full keyboard accessibility
- **Focus Management**: Visible focus indicators
- **ARIA Support**: Proper labels and descriptions
- **Touch Targets**: Minimum 48px touch targets
- **Color Contrast**: Meets accessibility standards
- **Screen Readers**: Semantic HTML and ARIA attributes

### Accessible Components
- **Buttons**: Proper semantic HTML with states
- **Forms**: Error handling and validation
- **Inputs**: Label association and error messages
- **Notifications**: Live regions for announcements

## 🏗️ Component Architecture

### Layout Components
- **Section**: Wrapper for page sections
- **Header**: Site navigation
- **Notification**: Alert banners

### UI Components
- **Button**: Primary/Secondary with accessibility
- **Input**: Form inputs with validation

### Section Components
- **HeroSection**: Main hero with gradient text
- **NetworkSection**: Service information
- **LearnMoreSection**: Call-to-action

## 🌐 Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## 📱 Responsive Design

- **Mobile**: < 768px
- **Tablet**: 768px - 1200px
- **Desktop**: > 1200px

## 🔧 Development Notes

### CSS Modules
Components use CSS Modules for scoped styling:
```javascript
import styles from './Component.module.css';
<div className={styles.container}>
```

### Font Optimization
Next.js optimizes Google Fonts automatically:
- Self-hosted for performance
- No external requests
- Preloaded for speed

### Gradient Text Effects
Complex gradient effects use multiple layers:
```css
background: 
  radial-gradient(...),
  radial-gradient(...),
  linear-gradient(...);
background-clip: text;
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm run start
```
