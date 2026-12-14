import { Link, createFileRoute } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ExternalLink, Github, Linkedin, Mail } from 'lucide-react'
import { PROFILE, PROJECTS } from '~/data/projects'
import { ProjectMockup } from '~/components/ProjectMockup'

export const Route = createFileRoute('/portfolio')({
  head: () => ({
    meta: [
      { title: 'Portfólio — Anderson Paulo de Sousa' },
      {
        name: 'description',
        content:
          'Projetos desenvolvidos por Anderson Paulo de Sousa em React, TypeScript, Node.js e bancos relacionais.',
      },
      { property: 'og:title', content: 'Portfólio — Anderson Paulo de Sousa' },
      {
        property: 'og:description',
        content: 'Projetos Full-Stack e Front-end com desafio, solução e código.',
      },
    ],
  }),
  component: PortfolioPage,
})

function PortfolioPage() {
  return (
    <main className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="mb-14">
          <p className="font-mono text-xs text-accent">// portfólio</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            O que já produzi
          </h1>
          <p className="mt-4 font-mono text-sm tabular-nums text-muted">
            <span className="text-accent">{PROJECTS.length} projetos</span> · Full-Stack
          </p>
        </header>

        <div className="relative space-y-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 bottom-10 left-[9px] hidden w-px bg-gradient-to-b from-accent/60 via-accent/35 to-accent/15 md:block"
          />
          {PROJECTS.map((project) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="relative flex gap-6 md:gap-8"
            >
              {/* Timeline marker */}
              <div className="relative z-10 hidden flex-col items-center md:flex" aria-hidden="true">
                <span className="mt-8 flex h-5 w-5 items-center justify-center rounded-full border border-accent/60 bg-bg">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
              </div>

              <div className="group relative grid flex-1 items-center gap-8 overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-[transform,border-color,box-shadow] duration-300 ease-out hover:scale-[1.015] hover:border-accent/50 hover:shadow-[0_0_32px_rgba(74,222,128,0.16)] sm:p-8 lg:grid-cols-12">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(74,222,128,0.12),transparent_60%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-4 right-5 select-none font-mono text-8xl font-semibold tabular-nums text-white/[0.03]"
                >
                  {project.number}
                </span>

                <div className="relative z-10 lg:col-span-6">
                  <ProjectMockup
                    title={project.title}
                    image={project.image}
                    images={project.images}
                    alt={project.images?.[0]?.alt ?? project.title}
                    showGallery
                  />
                </div>

                <div className="relative z-10 lg:col-span-6">
                  <p className="font-mono text-xs text-accent">
                    // {project.category}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                    {project.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {project.summary}
                  </p>

                  <div className="mt-6 space-y-3 rounded-xl border border-line bg-bg/50 p-4 text-sm">
                    <p className="flex items-start gap-2.5">
                      <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-accent">
                        Desafio
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span className="text-muted">{project.challenge}</span>
                    </p>
                    <p className="flex items-start gap-2.5">
                      <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-accent">
                        Solução
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span className="text-muted">{project.solution}</span>
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs text-ink/90"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {(project.demo || project.github) && (
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Acessar site ${project.title} (abre em nova aba)`}
                          className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-bg shadow-[0_0_22px_rgba(74,222,128,0.3)] transition-[transform,box-shadow,opacity] duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(74,222,128,0.45)] active:scale-[0.98]"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          <span>Acessar site</span>
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-white/20"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>Código</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Próximo passo */}
      <section
        aria-label="Contato e navegação"
        className="mt-20 w-full border-t border-line pt-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="bg-grid flex flex-col items-center rounded-2xl border border-line bg-surface px-6 py-14 text-center sm:px-12 sm:py-16">
            <p className="font-mono text-xs text-accent">// próximo passo</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Gostou do que viu?{' '}
              <span className="text-accent">Vamos conversar.</span>
            </h2>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-white/20"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Voltar ao início</span>
              </Link>
              <a
                href={PROFILE.email}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-bg transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>E-mail</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-white/20"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-white/20"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
