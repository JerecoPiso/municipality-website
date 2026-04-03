# Modern Municipality Website

A professional, responsive municipality website built with Next.js and Tailwind CSS. The site showcases announcements, municipal projects, services, news articles, and provides a contact portal.

## Features

### 🏛️ Core Sections

1. **Header & Navigation**
   - Sticky header with top info bar
   - Phone and email contact display
   - Responsive mobile menu
   - Quick navigation to all sections
   - Report Issue button

2. **Hero Section**
   - Eye-catching banner with gradient background
   - Welcome message and call-to-action buttons
   - Municipality statistics (residents, projects, services, founded year)
   - Responsive layout with background images

3. **Announcements**
   - Grid layout showcasing latest municipal announcements
   - High-priority alert banner for urgent updates
   - Category tags and date information
   - Professional card design with hover effects

4. **Municipal Projects**
   - Complete project showcase with status indicators
   - Progress bars for ongoing projects
   - Budget information and categories
   - Status badges (Planning, In Progress, Completed)
   - 6 sample projects including Smart City, Green Energy, Healthcare, Transportation, Education, and Waterfront projects

5. **Municipal Services**
   - 6 key services (Permits, Public Safety, Parks, Health, Utilities, Library)
   - Icon-based visual hierarchy
   - Feature lists for each service
   - Interactive cards with hover effects

6. **News & Articles**
   - Featured article section with large image and full details
   - Secondary news feed with 3 additional articles
   - Read time indicators and author information
   - Category tags for article classification

7. **Contact Section**
   - Comprehensive contact information (address, phone, email, hours)
   - Contact form with validation
   - Subject selector for inquiry types
   - Responsive two-column layout

8. **Footer**
   - Multi-column layout with quick links
   - Social media links
   - Legal links (Privacy, Terms, Accessibility)
   - Copyright information

### 🎨 Design Features

- **Color Scheme**: Professional blue and green theme optimized for municipality branding
- **Dark Mode**: Full dark mode support with smooth transitions
- **Responsive Design**: Mobile-first approach with full tablet and desktop support
- **Animations**: Smooth transitions and hover effects throughout
- **Accessibility**: Semantic HTML with proper ARIA labels
- **Typography**: Clean, readable fonts with proper hierarchy

## Project Structure

```
.
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles
├── components/
│   ├── header.tsx          # Navigation header
│   ├── hero.tsx            # Hero section
│   ├── announcements.tsx   # Announcements section
│   ├── projects.tsx        # Projects section
│   ├── services.tsx        # Services section
│   ├── news.tsx            # News section
│   ├── contact.tsx         # Contact section
│   ├── footer.tsx          # Footer
│   ├── theme-provider.tsx  # Dark mode provider
│   └── mode-toggle.tsx     # Theme toggle button
├── data/
│   ├── announcements.ts    # Announcements data
│   ├── projects.ts         # Projects data
│   ├── services.ts         # Services data
│   └── news.ts             # News articles data
└── public/                 # Static assets
```

## Customization Guide

### Update Announcements
Edit `/data/announcements.ts` to add or modify announcements:
```typescript
{
  id: 1,
  title: 'Your Title',
  description: 'Your description',
  date: '2024-04-15',
  category: 'Infrastructure',
  image: 'image-url',
  priority: 'high' // or 'normal', 'low'
}
```

### Update Projects
Edit `/data/projects.ts` to add municipal projects:
```typescript
{
  id: 1,
  title: 'Project Name',
  description: 'Project description',
  image: 'image-url',
  status: 'in-progress', // or 'planning', 'completed'
  progress: 65,
  category: 'Technology',
  budget: '$2.5M'
}
```

### Update Services
Edit `/data/services.ts` to customize services:
```typescript
{
  id: 1,
  title: 'Service Name',
  description: 'Service description',
  icon: '📋', // Use emoji or replace with icon
  features: ['Feature 1', 'Feature 2']
}
```

### Update News
Edit `/data/news.ts` to add news articles:
```typescript
{
  id: 1,
  title: 'Article Title',
  excerpt: 'Short excerpt',
  content: 'Full content',
  date: '2024-04-18',
  author: 'Author Name',
  category: 'Economy',
  image: 'image-url',
  readTime: 5
}
```

### Update Contact Information
Edit the contact section in `/components/contact.tsx` to update:
- Address
- Phone numbers
- Email addresses
- Office hours

### Update Footer Links
Edit `/components/footer.tsx` to customize:
- Social media links
- Quick navigation links
- Service links
- Legal links

## Color Scheme

- **Primary Blue**: `#1d4ed8` (blue-600)
- **Primary Dark**: `#1e3a8a` (blue-800)
- **Secondary**: `#0ea5e9` (cyan-500)
- **Success**: `#22c55e` (green-500)
- **Warning**: `#eab308` (yellow-500)
- **Error**: `#ef4444` (red-500)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view the site

4. Customize the data files with your municipality's information

## Dark Mode

The site includes full dark mode support:
- Toggle button in the header
- Automatic system preference detection
- Smooth transitions between themes
- Optimized colors for eye comfort

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Performance

- Optimized images with Next.js Image component
- Code splitting for faster initial load
- CSS optimization with Tailwind
- Dark mode doesn't increase bundle size

## SEO Optimization

- Semantic HTML structure
- Meta tags for social sharing
- Mobile-friendly viewport
- Proper heading hierarchy
- Alt text for all images

## License

This project is available for municipal use.

## Support

For customization questions or issues, refer to the inline code comments or modify the data files in the `/data` directory.
