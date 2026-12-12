import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const SESSION_KEY = 'portfolio_intro_seen'

export function SessionIntro() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return
    if (sessionStorage.getItem(SESSION_KEY)) return

    sessionStorage.setItem(SESSION_KEY, '1')
    setVisible(true)
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVisible(false)
    }
    window.addEventListener('keydown', onKeyDown)
    const timer = window.setTimeout(() => setVisible(false), 1200)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Introdução"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-bg"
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
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="font-mono text-xs text-muted underline-offset-4 transition-opacity hover:text-ink hover:underline"
          >
            Pular
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
