import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Maximize2, X } from 'lucide-react'
import { Section } from './Sections.jsx'

const ALT = 'Character model sheet of a young man with textured black hair in an orange T-shirt and black cargo pants, shown from the front, side and back, with a close-up portrait, four facial expressions and a colour palette.'

export default function CharacterSheet() {
  const [open, setOpen] = useState(false)
  const close = useRef(null)
  useEffect(() => {
    if (!open) return
    close.current?.focus()
    const k = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open])

  return (
    <Section id="character" title="Character design" intro="A 3D-style character model sheet of me: turnaround, expressions and colour palette. The character beside my name in the hero is built from it.">
      <button onClick={() => setOpen(true)} className="group relative block w-full overflow-hidden rounded-2xl border border-line" aria-label="Open the character model sheet full screen">
        <img src="/character-sheet.webp" alt={ALT} loading="lazy" width="1400" className="h-auto w-full transition duration-500 group-hover:scale-[1.02]" />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-bg/90 px-3 py-1.5 text-xs font-semibold backdrop-blur"><Maximize2 size={14} />View full size</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Character model sheet"
            className="fixed inset-0 z-50 grid place-items-center overflow-auto bg-black/85 p-4" onClick={() => setOpen(false)}>
            <button ref={close} onClick={() => setOpen(false)} aria-label="Close" className="fixed right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white text-black"><X /></button>
            <img src="/character-sheet.webp" alt={ALT} className="max-h-[92vh] w-auto max-w-full rounded-xl" onClick={(e) => e.stopPropagation()} />
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}
