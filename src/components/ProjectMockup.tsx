import { useState } from 'react'
import { Layers } from 'lucide-react'
import type { ProjectImage } from '~/data/projects'

interface ProjectMockupProps {
  title: string
  image?: string
  alt?: string
  images?: ProjectImage[]
  showGallery?: boolean
}

export function ProjectMockup({
  title,
  image,
  alt,
  images,
  showGallery = false,
}: ProjectMockupProps) {
  const validImages = (images ?? []).filter(
    (img): img is { src: string; alt: string } => Boolean(img.src),
  )
  const [selectedIndex, setSelectedIndex] = useState(0)

  const hasGallery = showGallery && validImages.length > 1
  const activeSrc = hasGallery
    ? validImages[selectedIndex]?.src
    : image ?? validImages[0]?.src
  const activeAlt = hasGallery
    ? validImages[selectedIndex]?.alt
    : alt ?? validImages[0]?.alt ?? title

  const formatNum = (n: number) => String(n).padStart(2, '0')

  return (
    <div>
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
          {activeSrc ? (
            <img
              src={activeSrc}
              alt={activeAlt}
              width={1024}
              height={640}
              loading="lazy"
              className="h-full w-full object-cover object-top"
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

      {hasGallery && (
        <div className="mt-3 space-y-2">
          <div
            role="group"
            aria-label={`Miniaturas do projeto ${title}`}
            className="flex gap-2 overflow-x-auto pb-1"
          >
            {validImages.map((img, i) => {
              const isSelected = i === selectedIndex
              return (
                <button
                  key={img.src}
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={`Exibir imagem ${i + 1} de ${title}`}
                  onClick={() => setSelectedIndex(i)}
                  className={`relative h-12 w-18 shrink-0 overflow-hidden rounded-lg border transition-[border-color,opacity] ${
                    isSelected
                      ? 'border-accent opacity-100'
                      : 'border-line opacity-60 hover:opacity-90'
                  }`}
                >
                  <img
                    src={img.src}
                    alt=""
                    width={128}
                    height={80}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </button>
              )
            })}
          </div>
          <p className="font-mono text-xs tabular-nums text-muted">
            {formatNum(selectedIndex + 1)} / {formatNum(validImages.length)}
          </p>
        </div>
      )}
    </div>
  )
}
