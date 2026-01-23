'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { ProjectCard } from '@/components/ProjectCard'

const featuredProjects = [
  {
    title: 'Project Title 1',
    description: 'A detailed description of your featured project. This could be a quantum computing simulation, a web application, or any significant work you want to highlight.',
    tags: ['React', 'TypeScript', 'Next.js'],
    image: '/images/projects/project1.jpg',
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com/avikaufman/project1',
  },
  {
    title: 'Project Title 2',
    description: 'Another featured project showcasing your skills and expertise. This demonstrates your ability to work with different technologies and solve complex problems.',
    tags: ['Python', 'Quantum Computing', 'Research'],
    image: '/images/projects/project2.jpg',
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com/avikaufman/project2',
  },
]

const otherProjects = [
  {
    title: 'Smaller Project 1',
    description: 'A brief description of a smaller project or contribution.',
    tags: ['JavaScript', 'Node.js'],
    githubUrl: 'https://github.com/avikaufman/project3',
  },
  {
    title: 'Smaller Project 2',
    description: 'Another smaller project demonstrating various skills.',
    tags: ['Python', 'Data Science'],
    githubUrl: 'https://github.com/avikaufman/project4',
  },
  {
    title: 'Smaller Project 3',
    description: 'A quick project or experiment you worked on.',
    tags: ['TypeScript', 'API'],
    githubUrl: 'https://github.com/avikaufman/project5',
  },
]

export default function ProjectsPage() {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Projects</h1>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl">
            A collection of my work spanning software engineering, research, and experimental projects.
          </p>
        </motion.div>

        {/* Featured Projects */}
        <section className="mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-2xl font-semibold mb-8"
          >
            Featured Work
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} featured />
            ))}
          </div>
        </section>

        {/* Other Projects */}
        <section>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-semibold mb-8"
          >
            Other Projects
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
