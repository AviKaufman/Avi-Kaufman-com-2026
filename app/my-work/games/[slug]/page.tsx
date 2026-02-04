import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { games } from '@/lib/work'

type GamePageProps = {
  params: Promise<{
    slug: string
  }>
}

export default async function GameEmbedPage({ params }: GamePageProps) {
  const { slug } = await params
  const game = games.find((item) => item.slug === slug)

  if (!game || !game.embedUrl) {
    notFound()
  }

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/my-work/games"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Games
        </Link>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold">{game.title}</h1>
            <p className="mt-2 text-lg text-muted-foreground max-w-2xl">{game.description}</p>
          </div>
          <a
            href={game.embedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <ExternalLink className="h-4 w-4" />
            Open full screen
          </a>
        </div>

        <div className="mt-8 rounded-lg border border-border bg-muted/20 overflow-hidden">
          <iframe
            title={game.title}
            src={game.embedUrl}
            className="w-full h-[75vh]"
            allowFullScreen
            loading="lazy"
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-4 text-sm">
          {game.repoUrl && (
            <a
              href={game.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:underline"
            >
              <ExternalLink className="h-4 w-4" />
              View repo
            </a>
          )}
          <span className="text-muted-foreground">
            Embedded from {game.embedUrl.replace('https://', '')}
          </span>
        </div>
      </div>
    </div>
  )
}
