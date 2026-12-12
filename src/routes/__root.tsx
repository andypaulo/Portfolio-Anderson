import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import { MotionConfig } from 'framer-motion'
import appCss from '../styles/app.css?url'
import { Navbar } from '~/components/Navbar'
import { Footer } from '~/components/Footer'
import { ParticleBackground } from '~/components/ParticleBackground'
import { SessionIntro } from '~/components/SessionIntro'
import { SmoothScroll } from '~/components/SmoothScroll'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Anderson Paulo de Sousa — Desenvolvedor Full-Stack' },
      {
        name: 'description',
        content:
          'Desenvolvedor Full-Stack formado em Análise e Desenvolvimento de Sistemas. Aplicações web completas com React, TypeScript e Node.js.',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'pt_BR' },
      {
        property: 'og:title',
        content: 'Anderson Paulo de Sousa — Desenvolvedor Full-Stack',
      },
      {
        property: 'og:description',
        content:
          'Desenvolvedor Full-Stack. Aplicações web completas, da interface à API, com React, TypeScript e Node.js.',
      },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap',
      },
    ],
  }),
  component: RootComponent,
})

function RootComponent() {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body className="bg-bg text-ink antialiased">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-bg"
        >
          Pular para o conteúdo principal
        </a>
        <MotionConfig reducedMotion="user">
          <SmoothScroll />
          <SessionIntro />
          <ParticleBackground />
          <div className="relative z-10 flex min-h-screen flex-col">
            <Navbar />
            <div id="conteudo-principal" className="flex-1">
              <Outlet />
            </div>
            <Footer />
          </div>
        </MotionConfig>
        <Scripts />
      </body>
    </html>
  )
}
