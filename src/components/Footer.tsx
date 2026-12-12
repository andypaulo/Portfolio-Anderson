import { Github, Linkedin, Mail } from 'lucide-react'
import { PROFILE } from '~/data/projects'

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line bg-bg/80">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>
            © {PROFILE.year} {PROFILE.name}
          </span>
          <span className="hidden text-line sm:inline">|</span>
          <span className="font-mono text-xs">{PROFILE.location}</span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub (abre em nova aba)"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn (abre em nova aba)"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href={PROFILE.email}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>E-mail</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
