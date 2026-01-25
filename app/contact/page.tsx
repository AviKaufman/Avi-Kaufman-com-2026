'use client'

import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, MapPin } from 'lucide-react'

export default function ContactPage() {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Get In Touch</h1>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl">
            I'm always open to discussing new opportunities, collaborations, or just having a conversation
            about technology and research.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-2xl font-semibold mb-6">Contact Information</h2>
              <div className="space-y-4">
                <a
                  href="mailto:avigkaufman@gmail.com"
                  className="flex items-start gap-4 p-4 rounded-lg border border-border hover:bg-accent transition-colors group"
                >
                  <Mail className="w-6 h-6 text-primary mt-0.5" />
                  <div>
                    <h3 className="font-medium group-hover:text-primary transition-colors">Email</h3>
                    <p className="text-sm text-muted-foreground">avigkaufman@gmail.com</p>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/avi-kaufman-893434248/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-lg border border-border hover:bg-accent transition-colors group"
                >
                  <Linkedin className="w-6 h-6 text-primary mt-0.5" />
                  <div>
                    <h3 className="font-medium group-hover:text-primary transition-colors">LinkedIn</h3>
                    <p className="text-sm text-muted-foreground">linkedin.com/in/avi-kaufman-893434248</p>
                  </div>
                </a>

                <a
                  href="https://github.com/avikaufman"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-lg border border-border hover:bg-accent transition-colors group"
                >
                  <Github className="w-6 h-6 text-primary mt-0.5" />
                  <div>
                    <h3 className="font-medium group-hover:text-primary transition-colors">GitHub</h3>
                    <p className="text-sm text-muted-foreground">github.com/avikaufman</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4 rounded-lg border border-border">
                  <MapPin className="w-6 h-6 text-primary mt-0.5" />
                  <div>
                    <h3 className="font-medium">Location</h3>
                    <p className="text-sm text-muted-foreground">Iowa City, Iowa</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-card border border-border rounded-lg p-6"
          >
            <h2 className="text-2xl font-semibold mb-6">What I'm Looking For</h2>
            <div className="space-y-4 text-muted-foreground">
              <div>
                <h3 className="font-medium text-foreground mb-2">Research Collaborations</h3>
                <p className="text-sm">
                  Interested in quantum computing, theoretical physics, or applied mathematics projects.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-foreground mb-2">Software Engineering Opportunities</h3>
                <p className="text-sm">
                  Open to full-time positions and internships in software development, particularly in
                  areas involving complex problem-solving.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-foreground mb-2">Speaking & Writing</h3>
                <p className="text-sm">
                  Available for talks on quantum computing, software engineering, or the intersection
                  of physics and computer science.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-foreground mb-2">General Inquiries</h3>
                <p className="text-sm">
                  Feel free to reach out about anything else - I'm always happy to connect!
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
