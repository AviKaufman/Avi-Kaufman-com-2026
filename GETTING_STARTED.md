# Getting Started with Your New Portfolio

## What's Been Built

Your new portfolio website is a modern, professional React-based site built with:
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for responsive styling
- **Framer Motion** for smooth animations
- **Dark mode** support with next-themes
- **Fully responsive** design for all devices

## Current Pages

1. **Home** (`/`) - Hero section with introduction and quick highlights
2. **About** (`/about`) - Your background, skills, and resume download
3. **Projects** (`/projects`) - Showcase of featured and other projects
4. **Blog** (`/blog`) - Blog listing and individual post pages
5. **Contact** (`/contact`) - Contact information and what you're looking for

## Running the Site

The development server is currently running at **http://localhost:3000**

To stop the server:
```bash
pkill -f "next dev"
```

To start it again:
```bash
npm run dev
```

## Next Steps

### 1. Customize Content

**Update Personal Information:**
- `app/page.tsx` - Edit hero section text
- `app/about/page.tsx` - Update your bio, skills, and interests
- `app/contact/page.tsx` - Update contact methods and availability

**Update Social Links:**
Make sure your GitHub and LinkedIn URLs are correct in:
- `components/Navbar.tsx`
- `components/Footer.tsx`
- `app/page.tsx`
- `app/contact/page.tsx`

### 2. Add Your Projects

Edit `app/projects/page.tsx` and update the `featuredProjects` and `otherProjects` arrays with your actual projects:

```typescript
const featuredProjects = [
  {
    title: 'Your Project Name',
    description: 'Detailed description...',
    tags: ['React', 'TypeScript', 'Next.js'],
    image: '/images/projects/your-project.jpg',
    demoUrl: 'https://your-demo.com',
    githubUrl: 'https://github.com/yourusername/project',
  },
  // Add more projects...
]
```

### 3. Add Your Resume

Place your PDF resume in:
```
public/resume/avi-kaufman-resume.pdf
```

The download link is already configured in the About page.

### 4. Add Project Images

Add project screenshots/images to:
```
public/images/projects/
```

Then reference them in your project data.

### 5. Create Blog Posts

Currently blog posts are hardcoded in `app/blog/[slug]/page.tsx`.

**For production**, you can:
- Create MDX files in `content/blog/`
- Use a CMS like Contentful or Sanity
- Use `gray-matter` and `remark` for markdown processing

**Quick way to add a new post:**
1. Add the post data to the `blogPosts` object in `app/blog/page.tsx`
2. Add the same data to `app/blog/[slug]/page.tsx`

### 6. Customize Colors

Edit `app/globals.css` to change the color scheme. The site uses CSS variables for theming:

```css
:root {
  --primary: 221.2 83.2% 53.3%; /* Change this for your brand color */
  --secondary: 210 40% 96.1%;
  /* etc... */
}
```

### 7. Deploy to Production

**Recommended: Vercel**
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Next.js and deploy

**Other options:**
- Netlify
- AWS Amplify
- Custom server with `npm run build && npm start`

## File Structure

```
.
├── app/                    # Next.js pages
│   ├── about/             # About page
│   ├── blog/              # Blog pages
│   ├── contact/           # Contact page
│   ├── projects/          # Projects page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   ├── ProjectCard.tsx
│   ├── ThemeProvider.tsx
│   └── ThemeToggle.tsx
├── public/                # Static files
│   ├── images/           # Images
│   └── resume/           # Resume PDF
└── README.md             # Full documentation
```

## Tips for Adding Content

### Adding a New Page
1. Create `app/your-page/page.tsx`
2. Add the route to `components/Navbar.tsx`
3. Follow the pattern from existing pages

### Adding Animation
Use Framer Motion components:
```tsx
import { motion } from 'framer-motion'

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Your content
</motion.div>
```

### Using Icons
The site uses Lucide icons:
```tsx
import { Mail, Github } from 'lucide-react'

<Mail className="w-5 h-5" />
```

Browse icons at: [lucide.dev](https://lucide.dev)

## Need Help?

- Full documentation in `README.md`
- Next.js docs: [nextjs.org/docs](https://nextjs.org/docs)
- Tailwind CSS docs: [tailwindcss.com/docs](https://tailwindcss.com/docs)
- Framer Motion docs: [framer.com/motion](https://www.framer.com/motion)

Your site is ready to customize and deploy!
