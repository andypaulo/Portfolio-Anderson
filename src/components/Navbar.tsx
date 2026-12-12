import { useEffect, useState } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import { PROFILE } from '~/data/projects'
import { scrollToSection } from '~/components/SmoothScroll'

export function Navbar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const isHome = pathname === '/'
  const isPortfolio = pathname === '/portfolio'
  const [aboutVisible, setAboutVisible] = useState(false)

  useEffect(() => {
    if (!isHome) {
      setAboutVisible(false)
      return
    }
    const target = document.getElementById('sobre')
    if (!target) return

    const observer = new IntersectionObserver(
      ([entry]) => setAboutVisible(entry.isIntersecting),
      { rootMargin: '-35% 0px -45% 0px', threshold: 0 },
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [isHome])

  const linkBase =
    'rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors whitespace-nowrap'
  const activeClass = 'bg-surface border border-line text-accent'
  const idleClass = 'border border-transparent text-muted hover:text-ink'

  const handleAboutClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isHome) {
      e.preventDefault()
      scrollToSection('sobre')
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          className="font-mono text-sm font-semibold tracking-tight text-ink transition-opacity hover:opacity-85"
        >
          <span className="text-accent">&lt;</span>
          {PROFILE.brand}
          <span className="text-accent"> /&gt;</span>
        </Link>

        <nav aria-label="Navegação principal" className="flex items-center gap-1 sm:gap-2">
          <Link
            to="/"
            className={`${linkBase} ${isHome && !aboutVisible ? activeClass : idleClass}`}
          >
            Início
          </Link>
          <Link
            to="/"
            hash="sobre"
            onClick={handleAboutClick}
            className={`${linkBase} ${isHome && aboutVisible ? activeClass : idleClass}`}
          >
            Sobre mim
          </Link>
          <Link
            to="/portfolio"
            className={`${linkBase} ${isPortfolio ? activeClass : idleClass}`}
          >
            Portfólio
          </Link>
        </nav>
      </div>
    </header>
  )
}
