import { getAllPosts } from '@/lib/blog'
import { BlogList } from '@/components/BlogList'

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <BlogList posts={posts} />
      </div>
    </div>
  )
}
