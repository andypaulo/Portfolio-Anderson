import { Layers } from 'lucide-react'

interface ProjectMockupProps {
  title: string
  image?: string
  alt?: string
}

export function ProjectMockup({ title, image, alt }: ProjectMockupProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface-2 shadow-2xl">
      <div className="flex items-center gap-3 border-b border-line bg-surface px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
        </div>
        <div className="mx-auto max-w-[220px] flex-1 truncate rounded-md border border-line bg-bg/70 px-3 py-0.5 text-center font-mono text-[11px] text-muted">
          {title}
        </div>
      </div>

      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0e1318]">
        {image ? (
          <img
            src={image}
            alt={alt ?? title}
            width={800}
            height={500}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_50%_45%,rgba(74,222,128,0.08),transparent_70%)] px-6 text-center">
            <Layers className="h-6 w-6 text-accent/70" aria-hidden="true" />
            <p className="text-sm font-medium text-ink">{title}</p>
            <p className="font-mono text-xs text-muted">Prévia em breve</p>
          </div>
        )}
      </div>
    </div>
  )
}
