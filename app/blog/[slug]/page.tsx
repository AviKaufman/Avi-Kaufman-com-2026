'use client'

import { motion } from 'framer-motion'
import { useParams } from 'next/navigation'
import { Calendar, Clock, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

// This would typically come from a CMS or markdown files
const blogPosts: { [key: string]: any } = {
  'getting-started-with-quantum-computing': {
    title: 'Getting Started with Quantum Computing',
    date: '2024-01-15',
    readTime: '8 min read',
    tags: ['Quantum Computing', 'Research', 'Tutorial'],
    content: `
# Getting Started with Quantum Computing

Quantum computing represents a fundamental shift in how we process information. Unlike classical computers that use bits (0s and 1s), quantum computers use quantum bits, or qubits, which can exist in multiple states simultaneously through a phenomenon called superposition.

## What Makes Quantum Computing Different?

The key principles that make quantum computing powerful are:

1. **Superposition**: A qubit can be in a combination of 0 and 1 states simultaneously
2. **Entanglement**: Qubits can be correlated in ways that have no classical equivalent
3. **Interference**: Quantum algorithms use interference to amplify correct answers and cancel out wrong ones

## Getting Started

To begin your journey in quantum computing, I recommend:

- Learn linear algebra and complex numbers
- Understand basic quantum mechanics principles
- Start with quantum programming frameworks like Qiskit or Cirq
- Practice with quantum algorithms like Grover's and Shor's algorithms

## Resources

There are many excellent resources available for learning quantum computing. IBM's Qiskit provides great tutorials and access to real quantum computers through the cloud.

The field is rapidly evolving, and there's never been a better time to get involved!
    `,
  },
  'building-scalable-web-applications': {
    title: 'Building Scalable Web Applications',
    date: '2024-01-10',
    readTime: '6 min read',
    tags: ['Web Development', 'Architecture', 'Best Practices'],
    content: `
# Building Scalable Web Applications

Creating web applications that can handle growth requires careful planning and architectural decisions from the start.

## Key Principles

### 1. Database Design
Proper database schema design and indexing are crucial for performance at scale.

### 2. Caching Strategies
Implement caching at multiple levels: database queries, API responses, and static assets.

### 3. Load Balancing
Distribute traffic across multiple servers to handle increased load.

### 4. Monitoring and Observability
Set up proper monitoring to understand your application's behavior in production.

## Modern Tools and Frameworks

Next.js, React, and TypeScript provide an excellent foundation for building scalable applications. Combined with cloud platforms like Vercel or AWS, you can create robust, performant web applications.
    `,
  },
  'the-beauty-of-mathematical-physics': {
    title: 'The Beauty of Mathematical Physics',
    date: '2024-01-05',
    readTime: '10 min read',
    tags: ['Physics', 'Mathematics', 'Research'],
    content: `
# The Beauty of Mathematical Physics

There's something profound about how mathematics describes the physical world. From the elegance of Maxwell's equations to the symmetries in quantum mechanics, mathematical physics reveals deep truths about reality.

## The Language of Nature

Mathematics isn't just a tool we use to describe physics—it seems to be the fundamental language of nature itself. This unreasonable effectiveness of mathematics in physics has puzzled and inspired physicists for centuries.

## Favorite Examples

Some of my favorite examples of mathematical beauty in physics include:

- The wave equation and its solutions
- Noether's theorem connecting symmetries to conservation laws
- The path integral formulation of quantum mechanics
- General relativity's geometric description of gravity

## Why It Matters

Understanding the mathematical structure of physical laws helps us:
1. Make predictions about new phenomena
2. Unify seemingly different concepts
3. Develop new technologies
4. Appreciate the underlying order in nature

This intersection of pure mathematics and physical reality continues to drive my research interests.
    `,
  },
}

export default function BlogPostPage() {
  const params = useParams()
  const slug = params.slug as string
  const post = blogPosts[slug]

  if (!post) {
    return (
      <div className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
          <p className="text-muted-foreground mb-8">The blog post you're looking for doesn't exist.</p>
          <Link href="/blog" className="text-primary hover:underline">
            ← Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <article className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-primary hover:underline mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>

          <h1 className="text-4xl sm:text-5xl font-bold mb-4">{post.title}</h1>

          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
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

          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map((tag: string) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none">
            {post.content.split('\n').map((paragraph: string, index: number) => {
              if (paragraph.startsWith('# ')) {
                return (
                  <h1 key={index} className="text-3xl font-bold mt-8 mb-4">
                    {paragraph.substring(2)}
                  </h1>
                )
              }
              if (paragraph.startsWith('## ')) {
                return (
                  <h2 key={index} className="text-2xl font-semibold mt-6 mb-3">
                    {paragraph.substring(3)}
                  </h2>
                )
              }
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={index} className="text-xl font-medium mt-4 mb-2">
                    {paragraph.substring(4)}
                  </h3>
                )
              }
              if (paragraph.trim() === '') {
                return <br key={index} />
              }
              return (
                <p key={index} className="mb-4 leading-relaxed">
                  {paragraph}
                </p>
              )
            })}
          </div>
        </motion.div>
      </article>
    </div>
  )
}
