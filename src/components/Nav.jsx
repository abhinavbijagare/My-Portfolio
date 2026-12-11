import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'],
  ['Experience', '#experience'], ['Education', '#education'], ['Certifications', '#certifications'], ['Contact', '#contact'],
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-3 z-40 px-3 pt-3 sm:px-5">
      <nav aria-label="Main" className="mx-auto flex max-w-page items-center justify-between rounded-full border border-line bg-surface py-1.5 pl-5 pr-1.5">
        <a href="#top" className="text-[15px] font-bold tracking-tight">Abhinav Bijagare</a>
        <ul className="hidden items-center lg:flex">
          {links.map(([l, h]) => (
            <li key={h}><a href={h} className="block rounded-full px-[14px] py-3 text-[13px] leading-none text-quiet transition-colors hover:bg-paper hover:text-ink">{l}</a></li>
          ))}
        </ul>
        <button className="grid h-10 w-10 place-items-center rounded-full bg-ink text-surface lg:hidden" onClick={() => setOpen(!open)}
          aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul id="mobile-menu" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
            className="mx-auto mt-2 max-w-page rounded-card border border-line bg-surface p-3 lg:hidden">
            {links.map(([l, h]) => (
              <li key={h}><a href={h} onClick={() => setOpen(false)} className="block rounded-full px-4 py-3 text-[15px] hover:bg-paper">{l}</a></li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
