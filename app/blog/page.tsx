'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, Clock } from 'lucide-react'

// This would typically come from a CMS or markdown files
const blogPosts = [
  {
    slug: 'getting-started-with-quantum-computing',
    title: 'Getting Started with Quantum Computing',
    excerpt: 'An introduction to the fundamental concepts of quantum computing and how to begin your journey in this exciting field.',
    date: '2024-01-15',
    readTime: '8 min read',
    tags: ['Quantum Computing', 'Research', 'Tutorial'],
  },
  {
    slug: 'building-scalable-web-applications',
    title: 'Building Scalable Web Applications',
    excerpt: 'Best practices and architectural patterns for creating web applications that can grow with your user base.',
    date: '2024-01-10',
    readTime: '6 min read',
    tags: ['Web Development', 'Architecture', 'Best Practices'],
  },
  {
    slug: 'the-beauty-of-mathematical-physics',
    title: 'The Beauty of Mathematical Physics',
    excerpt: 'Exploring the elegant mathematical frameworks that describe the physical world around us.',
    date: '2024-01-05',
    readTime: '10 min read',
    tags: ['Physics', 'Mathematics', 'Research'],
  },
]

export default function BlogPage() {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Blog</h1>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl">
            Thoughts on research, technology, and the intersection of theory and practice.
          </p>
        </motion.div>

        <div className="space-y-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <Link href={`/blog/${post.slug}`}>
                <h2 className="text-2xl font-semibold mb-2 hover:text-primary transition-colors">
                  {post.title}
                </h2>
              </Link>

              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(post.date).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </span>
              </div>

              <p className="text-muted-foreground mb-4">{post.excerpt}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href={`/blog/${post.slug}`}
                className="text-primary hover:underline font-medium"
              >
                Read more →
              </Link>
            </motion.article>
          ))}
        </div>

        {blogPosts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No blog posts yet. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  )
}
