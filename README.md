# Avi Kaufman - Personal Portfolio Website

A modern, professional portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Modern Tech Stack**: Built with Next.js 14, React, TypeScript, and Tailwind CSS
- **Responsive Design**: Looks beautiful on all devices from mobile to desktop
- **Dark Mode**: Toggle between light and dark themes
- **Smooth Animations**: Powered by Framer Motion for professional transitions
- **Blog System**: Easy-to-manage blog for research articles and technical writing
- **Projects Showcase**: Featured and gallery views for your work
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Fast Performance**: Optimized for speed with Next.js

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd Avi-Kaufman-com-2026
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
.
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── blog/              # Blog listing and posts
│   ├── contact/           # Contact page
│   ├── projects/          # Projects showcase
│   ├── layout.tsx         # Root layout with theme provider
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # Reusable React components
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   ├── ProjectCard.tsx
│   ├── ThemeProvider.tsx
│   └── ThemeToggle.tsx
├── public/                # Static assets
│   ├── images/           # Project images
│   └── resume/           # Resume PDF
└── content/              # Blog content (markdown files)
```

## Customization

### Adding Your Information

1. **Personal Info**: Update the content in `app/page.tsx` and `app/about/page.tsx`
2. **Contact Info**: Update links in `app/contact/page.tsx` and `components/Footer.tsx`
3. **Projects**: Edit the project arrays in `app/projects/page.tsx`
4. **Resume**: Place your PDF resume in `public/resume/avi-kaufman-resume.pdf`

### Adding Blog Posts

Blog posts are currently managed in `app/blog/[slug]/page.tsx`. For a production site, you can:
- Use MDX files in the `content/blog/` directory
- Integrate with a CMS like Contentful or Sanity
- Use a markdown processing library like `gray-matter` and `remark`

### Styling

The site uses Tailwind CSS with a custom color scheme defined in `app/globals.css`. To customize:
- Edit CSS variables in `app/globals.css` for colors
- Modify `tailwind.config.ts` for theme extensions
- Use Tailwind classes in components for styling

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy

### Other Platforms

Build the production site:
```bash
npm run build
```

Start the production server:
```bash
npm start
```

## Adding New Pages

1. Create a new directory in `app/` (e.g., `app/research/`)
2. Add a `page.tsx` file in that directory
3. Add the route to the navigation in `components/Navbar.tsx`

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Technologies Used

- [Next.js 14](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Framer Motion](https://www.framer.com/motion/) - Animations
- [next-themes](https://github.com/pacocoursey/next-themes) - Dark mode
- [Lucide Icons](https://lucide.dev/) - Icons

## License

MIT License - feel free to use this for your own portfolio!
