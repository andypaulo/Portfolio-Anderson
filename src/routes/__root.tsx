import { useEffect } from 'react';
import Clarity from '@microsoft/clarity';
import {
  HeadContent,
  Link,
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
      {
        httpEquiv: 'Content-Security-Policy',
        content:
          "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.clarity.ms https://*.clarity.ms; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://*.clarity.ms https://c.bing.com; connect-src 'self' https://*.clarity.ms https://c.bing.com;",
      },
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
  notFoundComponent: NotFoundComponent,
})

function NotFoundComponent() {
  return (
    <main className="bg-grid flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-xs text-accent">// 404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        Página não encontrada
      </h1>
      <p className="mt-4 max-w-md text-sm text-muted sm:text-base">
        O endereço acessado não existe ou foi movido.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-bg transition-opacity hover:opacity-90"
      >
        Voltar ao início
      </Link>
    </main>
  )
}

function RootComponent() {
  useEffect(() => {
    const projectId = import.meta.env.VITE_CLARITY_PROJECT_ID
    if (import.meta.env.PROD && projectId) {
      Clarity.init(projectId)
    }
  }, []);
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
