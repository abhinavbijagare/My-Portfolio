import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'

const links = [
  ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'],
  ['Experience', '#experience'], ['Education', '#education'], ['Certifications', '#certifications'], ['Contact', '#contact'],
]

export default function Nav({ dark, toggle }) {
  const [open, setOpen] = useState(false)
  const ThemeBtn = (
    <button onClick={toggle} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="grid h-10 w-10 place-items-center rounded-full border border-line text-fg transition hover:border-accent hover:text-accent">
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="font-display text-lg font-bold">Abhinav<span className="text-accent">.</span></a>
        <ul className="hidden items-center gap-6 text-sm font-medium text-muted lg:flex">
          {links.map(([l, h]) => <li key={h}><a href={h} className="transition hover:text-fg">{l}</a></li>)}
        </ul>
        <div className="flex items-center gap-2">
          {ThemeBtn}
          <button className="grid h-10 w-10 place-items-center rounded-full border border-line lg:hidden" onClick={() => setOpen(!open)}
            aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul id="mobile-menu" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-line bg-bg px-5 lg:hidden">
            {links.map(([l, h]) => (
              <li key={h}><a href={h} onClick={() => setOpen(false)} className="block py-3 font-medium">{l}</a></li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
