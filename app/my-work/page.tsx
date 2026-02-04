'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, FolderGit2, Gamepad2 } from 'lucide-react'
import { games, projects, publications } from '@/lib/work'

const sections = [
  {
    title: 'Publications',
    description:
      'Peer reviewed papers, preprints, and research writeups with sortable metadata.',
    href: '/my-work/publications',
    icon: BookOpen,
    count: publications.length,
  },
  {
    title: 'Games',
    description:
      'Playable experiments and classic remakes. Browser play builds coming soon.',
    href: '/my-work/games',
    icon: Gamepad2,
    count: games.length,
  },
  {
    title: 'Projects',
    description:
      'Software, research tooling, and experimental builds spanning physics and engineering.',
    href: '/my-work/projects',
    icon: FolderGit2,
    count: projects.length,
  },
]

export default function MyWorkPage() {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">My Work</h1>
          <p className="text-lg text-muted-foreground">
            A curated hub for my publications, games, and projects. Each section includes sorting options so you can
            scan by date or title.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {sections.map((section, index) => {
            const Icon = section.icon
            return (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card border border-border rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="text-xl font-semibold">{section.title}</h2>
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">
                        {section.count} item{section.count === 1 ? '' : 's'}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{section.description}</p>
                </div>
                <Link
                  href={section.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                  Explore {section.title}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
