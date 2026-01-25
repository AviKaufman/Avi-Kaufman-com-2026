# Avi Kaufman - Personal Portfolio

A modern, performant portfolio website showcasing research, projects, and professional work at the intersection of quantum computing, physics, mathematics, and software engineering.

## About This Project

This website serves as a digital hub for my academic research, software projects, technical writing, and professional presence. Built with a focus on performance, accessibility, and clean design, it provides a platform to share ideas and connect with others in the scientific and tech communities.

## Tech Stack

**Framework & Language**
- Next.js 16 with App Router
- TypeScript for type safety
- React 19 for UI components

**Styling & UI**
- Tailwind CSS with custom design system
- Tailwind Typography for blog content
- Framer Motion for smooth animations
- Lucide Icons for consistent iconography

**Blog & Content**
- Markdown-based blog system with frontmatter
- LaTeX math rendering via KaTeX
- Syntax highlighting and GitHub Flavored Markdown
- Auto-calculated read times based on word count

**Features**
- Dark/light theme with system preference detection
- Fully responsive design
- SEO optimized with proper semantic HTML
- Image optimization with Next.js Image component

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── about/             # About page with background and interests
│   ├── blog/              # Blog system with dynamic routes
│   ├── contact/           # Contact information
│   ├── projects/          # Project showcase
│   └── globals.css        # Global styles and theme variables
├── components/            # Reusable React components
├── content/               # Markdown blog posts
│   └── blog/             # Blog post content
├── lib/                   # Utility functions
│   └── blog.ts           # Blog post processing
└── public/                # Static assets
    ├── images/           # Project images and blog media
    └── resume/           # Resume PDF
```

## Key Features

**Dynamic Blog System**
- Markdown files with YAML frontmatter
- LaTeX math equation support
- Auto-generated read times
- Responsive images with captions
- Optimized for technical and research writing

**Project Showcase**
- Featured projects with images and descriptions
- Links to live demos and source code
- Tag-based categorization

**Professional Branding**
- Consistent design language across all pages
- Custom color scheme optimized for readability
- Smooth page transitions and micro-interactions

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## Deployment

This site is designed for deployment on Vercel, Netlify, or any platform that supports Next.js. The production build is optimized for performance with automatic code splitting, image optimization, and static generation where possible.

## License

MIT License

---

*Built with Claude Code, Anthropic's CLI assistant for software development.*
