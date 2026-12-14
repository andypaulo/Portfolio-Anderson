import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const SESSION_KEY = 'portfolio_intro_seen'

export function SessionIntro() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return
    if (sessionStorage.getItem(SESSION_KEY)) return

    setVisible(true)

    const finish = () => {
      sessionStorage.setItem(SESSION_KEY, '1')
      setVisible(false)
    }

    const start = performance.now()
    const minDuration = 950
    const maxDuration = 1500
    let doneTimer = 0

    const scheduleFinish = () => {
      const elapsed = performance.now() - start
      const remaining = Math.max(0, minDuration - elapsed)
      doneTimer = window.setTimeout(finish, remaining)
    }

    if (document.readyState === 'complete') {
      scheduleFinish()
    } else {
      window.addEventListener('load', scheduleFinish, { once: true })
    }

    const fallbackTimer = window.setTimeout(finish, maxDuration)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finish()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(doneTimer)
      window.clearTimeout(fallbackTimer)
      window.removeEventListener('load', scheduleFinish)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const handleSkip = () => {
    sessionStorage.setItem(SESSION_KEY, '1')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Carregando portfólio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-bg"
        >
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="font-mono text-xl font-medium tracking-tight text-ink sm:text-2xl"
          >
            <span className="text-accent">&lt;</span>
            anderson
            <span className="text-accent"> /&gt;</span>
          </motion.p>

          <div
            aria-hidden="true"
            className="h-1 w-40 overflow-hidden rounded-full bg-white/10"
          >
            <motion.div
              className="h-full w-full origin-left rounded-full bg-accent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.05, ease: 'easeOut' }}
            />
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="font-mono text-xs text-muted underline-offset-4 transition-opacity hover:text-ink hover:underline"
          >
            Pular
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
