import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, Layers, X } from 'lucide-react'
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
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const hasGallery = showGallery && validImages.length > 1
  const activeSrc = hasGallery
    ? validImages[selectedIndex]?.src
    : image ?? validImages[0]?.src
  const activeAlt = hasGallery
    ? validImages[selectedIndex]?.alt
    : alt ?? validImages[0]?.alt ?? title

  const total = hasGallery ? validImages.length : activeSrc ? 1 : 0
  const formatNum = (n: number) => String(n).padStart(2, '0')

  const goPrev = () =>
    setSelectedIndex((i) => (i - 1 + validImages.length) % validImages.length)
  const goNext = () =>
    setSelectedIndex((i) => (i + 1) % validImages.length)

  useEffect(() => {
    if (!lightboxOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      if (hasGallery && e.key === 'ArrowLeft') {
        setSelectedIndex((i) => (i - 1 + validImages.length) % validImages.length)
      }
      if (hasGallery && e.key === 'ArrowRight') {
        setSelectedIndex((i) => (i + 1) % validImages.length)
      }
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [lightboxOpen, hasGallery, validImages.length])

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
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Expandir imagem de ${title}`}
              className="group/img relative block h-full w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
            >
              <img
                src={activeSrc}
                alt={activeAlt}
                width={1024}
                height={640}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover/img:scale-[1.02]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg/85 px-2.5 py-1 font-mono text-[11px] text-ink opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover/img:opacity-100 group-focus-visible/img:opacity-100"
              >
                <Expand className="h-3.5 w-3.5 text-accent" />
                <span>Ampliar</span>
              </span>
            </button>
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

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxOpen && activeSrc && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`Visualização ampliada de ${title}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                onClick={() => setLightboxOpen(false)}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-bg/95 p-3 backdrop-blur-md sm:p-6"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex max-h-[94vh] w-full max-w-[92vw] flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_0_56px_rgba(74,222,128,0.14)] xl:max-w-7xl"
                >
                  {/* Barra superior no estilo do site */}
                  <div className="flex items-center justify-between gap-4 border-b border-line bg-bg/80 px-4 py-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
                      </div>
                      <p className="truncate font-mono text-xs text-ink">{title}</p>
                      {total > 1 && (
                        <span className="shrink-0 font-mono text-xs tabular-nums text-accent">
                          {formatNum(selectedIndex + 1)} / {formatNum(total)}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setLightboxOpen(false)}
                      aria-label="Fechar visualização ampliada"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 text-muted transition-colors hover:border-accent/40 hover:text-ink"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Imagem ampliada */}
                  <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[#0e1318] p-2 sm:p-4">
                    <img
                      src={activeSrc}
                      alt={activeAlt}
                      width={1024}
                      height={640}
                      className="max-h-[80vh] w-full rounded-lg object-contain"
                    />

                    {hasGallery && (
                      <>
                        <button
                          type="button"
                          onClick={goPrev}
                          aria-label="Imagem anterior"
                          className="absolute left-3 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-bg/90 text-ink backdrop-blur-sm transition-colors hover:border-accent/50 hover:text-accent sm:left-5"
                        >
                          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={goNext}
                          aria-label="Próxima imagem"
                          className="absolute right-3 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-bg/90 text-ink backdrop-blur-sm transition-colors hover:border-accent/50 hover:text-accent sm:right-5"
                        >
                          <ChevronRight className="h-5 w-5" aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Legenda */}
                  <div className="border-t border-line bg-bg/70 px-4 py-2.5 text-center">
                    <p className="font-mono text-xs text-muted">{activeAlt}</p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  )
}
