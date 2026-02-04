'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { ProjectCard } from '@/components/ProjectCard'
import { projects } from '@/lib/work'

type SortOption = 'date' | 'title'

export default function ProjectsPage() {
  const [sortBy, setSortBy] = useState<SortOption>('date')

  const sortedProjects = useMemo(() => {
    const items = [...projects]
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
      <div className="max-w-6xl mx-auto">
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
          <h1 className="text-4xl sm:text-5xl font-bold mt-4 mb-3">Projects</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Software engineering, research tooling, and experimental builds across quantum computing and math.
          </p>
        </motion.div>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm text-muted-foreground">{projects.length} project(s)</p>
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

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </div>
  )
}
