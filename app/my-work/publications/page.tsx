'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ExternalLink, ArrowLeft } from 'lucide-react'
import { publications } from '@/lib/work'

type SortOption = 'date' | 'title'

const formatDate = (value?: string | null) => {
  if (!value) return 'Date TBD'
  return new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(new Date(value))
}

export default function PublicationsPage() {
  const [sortBy, setSortBy] = useState<SortOption>('date')

  const sortedPublications = useMemo(() => {
    const items = [...publications]
    if (sortBy === 'title') {
      return items.sort((a, b) => a.title.localeCompare(b.title))
    }
    return items.sort((a, b) => {
      const aDate = a.date ? new Date(a.date).getTime() : 0
      const bDate = b.date ? new Date(b.date).getTime() : 0
      return bDate - aDate
    })
  }, [sortBy])

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            href="/my-work"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to My Work
          </Link>
          <h1 className="text-4xl sm:text-5xl font-bold mt-4 mb-3">Publications</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Peer reviewed papers and research writing. Sort by date or title to explore my academic output.
          </p>
        </motion.div>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm text-muted-foreground">{publications.length} publication(s)</p>
          <label className="inline-flex items-center gap-3 text-sm text-muted-foreground">
            Sort by
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground"
            >
              <option value="date">Date (newest)</option>
              <option value="title">Title (A-Z)</option>
            </select>
          </label>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6">
          {sortedPublications.map((publication, index) => (
            <motion.div
              key={publication.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-card border border-border rounded-lg p-6"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="text-xl font-semibold">{publication.title}</h2>
                  <p className="text-sm text-muted-foreground">{publication.authors}</p>
                  <p className="text-sm text-muted-foreground">{publication.venue}</p>
                </div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  {formatDate(publication.date)}
                </p>
              </div>

              <p className="mt-4 text-sm text-muted-foreground">{publication.summary}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {publication.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {publication.link && (
                <a
                  href={publication.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm text-primary hover:underline"
                >
                  <ExternalLink className="h-4 w-4" />
                  View publication
                </a>
              )}
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-sm text-muted-foreground">
          More publications will be added here as they are released.
        </p>
      </div>
    </div>
  )
}
