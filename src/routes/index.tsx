import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Server,
} from 'lucide-react'
import {
  ABOUT_SKILLS,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '~/data/projects'
import { ProjectMockup } from '~/components/ProjectMockup'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Anderson Paulo de Sousa — Desenvolvedor Full-Stack' },
      {
        name: 'description',
        content:
          'Desenvolvedor Full-Stack graduado em Análise e Desenvolvimento de Sistemas. Aplicações web completas com React, TypeScript e Node.js.',
      },
      {
        property: 'og:title',
        content: 'Anderson Paulo de Sousa — Desenvolvedor Full-Stack',
      },
      {
        property: 'og:description',
        content:
          'Aplicações web completas, da interface à API, com React, TypeScript e Node.js.',
      },
    ],
  }),
  component: Home,
})

const revealProps = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.45, ease: 'easeOut' as const },
}

function Home() {
  const [activeIndex, setActiveIndex] = useState(0)
  const currentProject = PROJECTS[activeIndex]
  const total = PROJECTS.length

  const goPrev = () => setActiveIndex((i) => (i - 1 + total) % total)
  const goNext = () => setActiveIndex((i) => (i + 1) % total)

  const formatNum = (n: number) => String(n).padStart(2, '0')

  return (
    <main className="relative">
      {/* Hero */}
      <section className="bg-grid relative border-b border-line">
        <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col items-start"
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs text-muted">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              disponível para oportunidades
            </p>

            <h1 className="mt-8 text-5xl font-semibold leading-[1.06] tracking-tight text-ink sm:text-6xl lg:text-[72px]">
              Olá, sou
              <br />
              <span className="text-accent-gradient">Anderson</span>
              <span className="animate-cursor text-accent">_</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              Desenvolvedor Full-Stack graduado em Análise e Desenvolvimento de
              Sistemas. Transformo necessidades em aplicações web, atuando da interface à API com React, TypeScript e Node.js.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-bg transition-opacity hover:opacity-90 active:scale-[0.98]"
              >
                <span>Ver portfólio</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#sobre"
                className="inline-flex items-center rounded-lg border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-white/20 hover:bg-surface-2 active:scale-[0.98]"
              >
                Sobre mim
              </a>
            </div>

            <div className="mt-8 flex items-center gap-5 text-muted">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="transition-colors hover:text-ink"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="transition-colors hover:text-ink"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={PROFILE.email}
                aria-label="E-mail"
                className="transition-colors hover:text-ink"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="relative mx-auto flex w-full max-w-[440px] items-end justify-center"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 m-auto h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(74,222,128,0.22)_0%,rgba(74,222,128,0.04)_48%,transparent_72%)] sm:h-80 sm:w-80"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full border border-dashed border-accent/25"
            />
            <img
              src="/images/anderson-hero.webp"
              alt="Foto de Anderson Paulo de Sousa"
              width={700}
              height={771}
              className="relative z-10 h-auto w-full max-w-[380px] select-none object-contain [mask-image:linear-gradient(to_bottom,black_76%,transparent_100%)]"
            />
          </motion.div>
        </div>
      </section>

      {/* Projetos (Carrossel) */}
      <section id="projetos" className="bg-grid border-b border-line py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <motion.div {...revealProps} className="lg:col-span-5">
            <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
              <Code2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="font-mono text-xs text-accent">// projetos</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Meus <span className="text-accent">Projetos</span>
            </h2>

            <div className="mt-6 space-y-3 text-sm leading-relaxed text-muted">
              <div className="flex items-start gap-3 rounded-xl border border-line bg-surface/80 p-4">
                <div className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent">
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                </div>
                <p>
                  <strong className="font-medium text-ink">Front-end:</strong>{' '}
                  Interfaces responsivas, componentes reutilizáveis e experiências funcionais.
                </p>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-line bg-surface/80 p-4">
                <div className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent">
                  <Server className="h-4 w-4" aria-hidden="true" />
                </div>
                <p>
                  <strong className="font-medium text-ink">Back-end e APIs:</strong>{' '}
                  APIs, autenticação, regras de negócio e integração entre sistemas.
                </p>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-line bg-surface/80 p-4">
                <div className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent">
                  <Database className="h-4 w-4" aria-hidden="true" />
                </div>
                <p>
                  <strong className="font-medium text-ink">Banco de dados:</strong>{' '}
                  Modelagem, persistência, integridade e consistência dos dados.
                </p>
              </div>
            </div>

            <Link
              to="/portfolio"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-opacity hover:opacity-80"
            >
              <span>Ver todos os projetos</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.div
            {...revealProps}
            aria-label="Carrossel de projetos"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') goPrev()
              if (e.key === 'ArrowRight') goNext()
            }}
            className="rounded-2xl focus-visible:outline-2 focus-visible:outline-accent lg:col-span-7"
          >
            <AnimatePresence mode="wait">
              <motion.article
                key={currentProject.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="rounded-2xl border border-line bg-surface p-5 sm:p-6"
              >
                <ProjectMockup
                  title={currentProject.title}
                  image={currentProject.image}
                  alt={currentProject.images?.[0]?.alt ?? currentProject.title}
                />

                <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs text-accent">
                      // {currentProject.category}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-ink">
                      {currentProject.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm text-muted">
                      {currentProject.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {currentProject.tech.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-line bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {currentProject.demo && (
                      <a
                        href={currentProject.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-bg transition-opacity hover:opacity-90"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Demo</span>
                      </a>
                    )}
                    {currentProject.github && (
                      <a
                        href={currentProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-white/20"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Código</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>

            <div className="mt-4 flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Projeto anterior"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:border-white/20 hover:bg-surface-2"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Próximo projeto"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:border-white/20 hover:bg-surface-2"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <span className="shrink-0 font-mono text-xs tabular-nums text-muted">
                {formatNum(activeIndex + 1)} / {formatNum(total)}
              </span>
              <div
                aria-hidden="true"
                className="h-1 flex-1 overflow-hidden rounded-full bg-white/10"
              >
                <motion.div
                  className="h-full w-full origin-left rounded-full bg-accent"
                  initial={false}
                  animate={{ scaleX: (activeIndex + 1) / total }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sobre mim */}
      <section id="sobre" className="border-b border-line py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div {...revealProps}>
            <p className="font-mono text-xs text-accent">// sobre mim</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Do layout à API
            </h2>
          </motion.div>

          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            <motion.div {...revealProps} className="lg:col-span-7">
              <div className="space-y-4 text-base leading-relaxed text-muted">
                <p>
                  Vejo o desenvolvimento de software como uma forma de transformar problemas reais em soluções funcionais. Gosto de compreender necessidades, identificar oportunidades de melhoria e construir ferramentas que tenham um propósito.                </p>
                <p>
                    Antes de implementar, procuro entender o contexto, definir objetivos e estruturar a lógica da solução. Durante o desenvolvimento, considero os impactos das decisões técnicas, a integridade das aplicações e a qualidade do resultado.
                </p>
                <p>
                    Minha experiência também contribuiu para essa visão. Na área de logística, identifiquei falhas operacionais e implementei melhorias que reduziram de aproximadamente 80 para 20 as ocorrências semanais de reclamações por produtos não entregues.
                </p>
                <p>
                    Atualmente, utilizo inteligência artificial como ferramenta de apoio à investigação, implementação e validação, mantendo a responsabilidade sobre as decisões e o código produzido.
                </p>
                <p/>
                <h2 className="mt-8 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                  Construindo minha trajetória como <b className='text-accent'>desenvolvedor Full Stack.</b>
                </h2>
                <p>
                    Busco aprofundar meus conhecimentos nas diferentes camadas do desenvolvimento de software, ampliando minha capacidade de construir aplicações completas. Quero consolidar uma trajetória marcada pela consistência técnica, responsabilidade e qualidade em cada projeto.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {ABOUT_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-line bg-surface px-3 py-1 font-mono text-xs text-ink/90"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.ul
              {...revealProps}
              className="relative space-y-8 border-l border-line pl-7 lg:col-span-5"
            >
              {EXPERIENCE.map((item) => (
                <li key={item.title} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[35px] top-1 flex h-4 w-4 items-center justify-center rounded-full border border-accent/60 bg-bg"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                  <p className="font-mono text-xs text-accent">{item.period}</p>
                  <h3 className="mt-1 text-base font-medium text-ink">{item.title}</h3>
                </li>
              ))}
            </motion.ul>
          </div>
        </div>
      </section>

      {/* Tecnologias */}
      <section id="tecnologias" className="border-b border-line py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div {...revealProps}>
            <p className="font-mono text-xs text-accent">// tecnologias</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Ferramentas para construir
            </h2>
          </motion.div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {SKILL_GROUPS.map((group, idx) => {
              const Icon = idx === 0 ? Code2 : idx === 1 ? Server : Database
              return (
                <motion.article
                  key={group.title}
                  {...revealProps}
                  className="rounded-2xl border border-line bg-surface p-6 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_0_24px_rgba(74,222,128,0.14)]"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-ink">
                    {group.title}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            {...revealProps}
            className="flex flex-col items-center rounded-2xl border border-line bg-surface p-8 text-center sm:p-14"
          >
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="font-mono text-xs text-accent">// contato</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Aberto a oportunidades como desenvolvedor{' '}
              <span className="text-accent-gradient">Full-Stack</span>
            </h2>
            <p className="mt-4 max-w-xl text-base text-muted">
              Vamos conversar sobre como posso contribuir com seu time ou projeto.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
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
          </motion.div>
        </div>
      </section>
    </main>
  )
}
