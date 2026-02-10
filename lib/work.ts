export type Publication = {
  title: string
  authors: string
  venue: string
  date: string | null
  link?: string
  tags: string[]
  summary: string
}

export type Game = {
  slug: string
  title: string
  description: string
  date: string | null
  tags: string[]
  repoUrl?: string
  playUrl?: string
  embedUrl?: string
}

export type Project = {
  title: string
  description: string
  date: string | null
  tags: string[]
  image?: string
  demoUrl?: string
  githubUrl?: string
}

export const publications: Publication[] = [
  {
    title: 'Entanglement estimates in Rydberg systems',
    authors:
      'Avi Kaufman, James Corona, Zane Ozzello, Blake Senseman, Muhammad Asaduzzaman, and Yannick Meurice',
    venue: 'Physical Review A',
    date: '2025-09-01',
    link: 'https://journals.aps.org/pra/abstract/10.1103/lbv3-2z7r',
    tags: ['Quantum Computing', 'Rydberg', 'PRA'],
    summary:
      'My first peer reviewed publication proposing a method for estimating entanglement in Rydberg systems.',
  },
  {
    title: 'Exploring near critical lattice gauge simulators with Rydberg atoms facilities',
    authors:
      'Avi Kaufman, Muhammad Asaduzzaman, Zane Ozzello, Blake Senseman, James Corona, and Yannick Meurice',
    venue: 'arXiv preprint',
    date: '2025-08-18',
    link: 'https://arxiv.org/abs/2507.14128',
    tags: ['Preprint', 'Rydberg', 'Lattice Gauge Theory'],
    summary:
      'Preprint on estimating entanglement entropy from Rydberg atom ladder simulators using filtered mutual information.',
  },
]

export const games: Game[] = [
  {
    slug: '2048-ai-playground',
    title: '2048 AI Playground',
    description:
      'A 2048 playground with AI helpers and experimentation tools, built for quick iteration and analysis.',
    date: '2026-02-03',
    tags: ['2048', 'AI', 'Web'],
    repoUrl: 'https://github.com/AviKaufman/2048-Ai-playground',
    playUrl: '/my-work/games/2048-ai-playground',
    embedUrl: 'https://2048-ai-playground.avi-kaufman.com',
  },
  {
    slug: 'minesweeper-tutor',
    title: 'Minesweeper Tutor',
    description:
      'An interactive minesweeper trainer focused on optimal play, strategy breakdowns, and guided lessons.',
    date: '2026-02-03',
    tags: ['Minesweeper', 'Training', 'Web'],
    repoUrl: 'https://github.com/AviKaufman/Minesweeper-Tutor',
    playUrl: '/my-work/games/minesweeper-tutor',
    embedUrl: 'https://minesweeper-tutor.avi-kaufman.com',
  },
  {
    slug: 'rubix-cube-trainer',
    title: 'Rubik\'s Cube Trainer',
    description:
      'A browser-based trainer to practice algorithms, improve recognition, and build cube-solving muscle memory.',
    date: '2026-02-03',
    tags: ['Puzzle', 'Trainer', 'Web'],
    repoUrl: 'https://github.com/AviKaufman/Rubix-cube-trainer',
    playUrl: '/my-work/games/rubix-cube-trainer',
    embedUrl: 'https://rubix-cube-trainer.avi-kaufman.com',
  },
]

export const projects: Project[] = [
  {
    title: 'Quantum Playground',
    description:
      'An interactive quantum circuit sandbox with a statevector simulator, seeded measurement sampling, and shareable permalinks.',
    date: '2026-02-09',
    tags: ['Quantum Computing', 'TypeScript', 'Simulation', 'Next.js'],
    demoUrl: 'https://quantum-playground.avi-kaufman.com',
    githubUrl: 'https://github.com/AviKaufman/quantum-playground',
  },
  {
    title: 'QCOM',
    description:
      'Quantum Computation (QCOM) is a Python package originally developed as part of Avi Kaufman\'s 2025 honors thesis and maintained as an ongoing project for quantum systems research.',
    date: '2025-01-01',
    tags: ['Quantum Computing', 'Python'],
    image: '/images/projects/qcom_logo.png',
    githubUrl: 'https://github.com/avikaufman/qcom',
  },
  {
    title: 'Avi-Kaufman.com',
    description: 'The code for the website you are currently visiting.',
    date: '2026-01-01',
    tags: ['JavaScript', 'React', 'Next.js'],
    githubUrl: 'https://github.com/AviKaufman/Avi-Kaufman-com-2026',
  },
]
