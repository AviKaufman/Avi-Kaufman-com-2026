'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { ProjectCard } from '@/components/ProjectCard'

const featuredProjects = [
  {
    title: 'QCOM',
    description: 'Quantum Computation (QCOM) is a Python package originally developed as part of Avi Kaufman’s 2025 honors thesis, and now maintained as an ongoing project for quantum systems research. QCOM offers a lightweight, extensible toolkit for building model Hamiltonians, evolving states, and analyzing classical/quantum information measures from simulated or experimental bitstring data.',
    tags: ['Quantum Computing', 'Python'],
    image: '/images/projects/qcom_logo.png',
    githubUrl: 'https://github.com/avikaufman/qcom',
  },
  {
    title: 'Entanglement estimates in Rydberg systems',
    description: 'My first peer reviewed publication which proposes a novel method for estimating entanglement in Rydberg systems. Published in Physical Review A (PRA) in September 2025.',
    tags: ['Quantum Computing', 'Paper', 'PRA'],
    image: '/images/projects/paper_snap.png',
    demoUrl: 'https://journals.aps.org/pra/abstract/10.1103/lbv3-2z7r',
  },
]

const otherProjects = [
  {
    title: 'Avi-Kaufman.com',
    description: 'The code for the website you are currently visiting!',
    tags: ['JavaScript', 'React', 'Next.js'],
    githubUrl: 'https://github.com/AviKaufman/Avi-Kaufman-com-2026',
  },
  {
    title: 'Minesweeper Tutor',
    description: 'A hobby of mine is to play minesweeper, and I created this tool to help teach others how to play the game optimally.',
    tags: ['Python', 'Minesweeper', 'React'],
    githubUrl: 'https://github.com/AviKaufman/Minesweeper-Website',
  },
  {
    title: '2048',
    description: 'The first serious project I completed, a classic 2048 game implemented in Python with a Tkinter GUI and basic AI algorithms that will play for you.',
    tags: ['Python', 'Tkinter', 'AI'],
    githubUrl: 'https://github.com/AviKaufman/2048-Game',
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
