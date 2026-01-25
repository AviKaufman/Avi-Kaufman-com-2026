'use client'

import { motion } from 'framer-motion'
import { Download } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-8">About Me</h1>

          <div className="prose prose-lg dark:prose-invert max-w-none">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-8"
            >
              <p className="text-lg text-muted-foreground leading-relaxed">
                I received my bachelor's degrees in Computer Science, Physics, and Mathematics from the University of Iowa
                in May 2025. My academic journey reflects my passion for understanding both the
                theoretical foundations and practical applications of technology.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-8"
            >
              <h2 className="text-2xl font-semibold mb-4">Research Interests</h2>
              <p className="text-muted-foreground leading-relaxed">
                My primary research focus is on quantum computing, where I explore the intersection of
                theoretical physics and computational science. I'm particularly interested in how quantum
                algorithms can solve problems that are intractable for classical computers, and how we can
                bridge the gap between theoretical quantum mechanics and practical quantum computing applications.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mb-8"
            >
              <h2 className="text-2xl font-semibold mb-4">Skills & Expertise</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium mb-3">Programming & Development</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>Full-stack web development</li>
                    <li>Agentic AI tools</li>
                    <li>Python for scientific computing</li>
                    <li>Numerical simulation of complex systems</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-3">Academic Focus</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>Quantum computing & algorithms</li>
                    <li>Problem-solving & research</li>
                    <li>Experimental AMO physics</li>
                    <li>Theoretical physics</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mb-8"
            >
              <h2 className="text-2xl font-semibold mb-4">Philosophy</h2>
              <p className="text-muted-foreground leading-relaxed">
                I believe in the power of combining rigorous theoretical understanding with practical
                implementation. Whether it's building software solutions or conducting research, I strive
                to create work that is both intellectually sound and practically useful. My goal is to
                contribute to advancing both scientific knowledge and technological innovation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mb-8"
            >
              <h2 className="text-2xl font-semibold mb-4">Personal Interests</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Outside of research and work, I enjoy exploring a variety of hobbies that keep me balanced
                and inspired.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li>Reading history, philosophy, and fiction</li>
                <li>Playing minesweeper and strategy games</li>
                <li>Running, Biking, and Strength training (soon to be swimming for triathlons)</li>
                <li>3D modeling and printing</li>
                <li>Building side projects and tinkering with new technologies</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mb-8"
            >
              <h2 className="text-2xl font-semibold mb-4">Entrepreneurial Interests</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Beyond my research, I'm always exploring opportunities to bring innovative ideas to market
                and solve real-world problems.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li>AI-powered consulting agencies</li>
                <li>Open-source quantum computing libraries and frameworks</li>
                <li>Consulting for startups in the deep tech space</li>
                <li>Building tools that bridge academia and industry</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="mt-12"
            >
              <a
                href="/resume/avi-kaufman-resume.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
