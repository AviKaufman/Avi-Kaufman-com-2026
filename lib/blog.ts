import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const postsDirectory = path.join(process.cwd(), 'content/blog')

export interface BlogPost {
  slug: string
  title: string
  date: string
  readTime: string
  tags: string[]
  content: string
  excerpt?: string
}

export function getAllPostSlugs() {
  const fileNames = fs.readdirSync(postsDirectory)
  return fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => fileName.replace(/\.md$/, ''))
}

export function getPostBySlug(slug: string): BlogPost | null {
  try {
    const fullPath = path.join(postsDirectory, `${slug}.md`)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)

    // Generate excerpt from content or use frontmatter excerpt
    const excerpt = data.excerpt || content.slice(0, 150).replace(/\n/g, ' ') + '...'

    // Calculate read time based on word count (average reading speed: 200 words/min)
    const wordCount = content.trim().split(/\s+/).length
    const readTimeMinutes = Math.ceil(wordCount / 200)
    const readTime = `${readTimeMinutes} min read`

    return {
      slug,
      title: data.title || 'Untitled',
      date: data.date || new Date().toISOString(),
      readTime,
      tags: data.tags || [],
      content,
      excerpt,
    }
  } catch (error) {
    return null
  }
}

export function getAllPosts(): BlogPost[] {
  const slugs = getAllPostSlugs()
  const posts = slugs
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is BlogPost => post !== null)
    .sort((a, b) => (a.date > b.date ? -1 : 1))

  return posts
}
