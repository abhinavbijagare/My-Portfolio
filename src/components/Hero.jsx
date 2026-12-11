import { motion } from 'framer-motion'
import { Download, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data.js'

const Cursor = ({ color }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="-mb-1 -mr-1">
    <path d="M2 1.5 13 7l-4.7 1.3L6.5 13z" fill={color} stroke="#171716" strokeWidth="1" strokeLinejoin="round" />
  </svg>
)

// Floating annotation chips: the one orchestrated moment on the page.
const pop = (delay) => ({
  initial: { opacity: 0, scale: 0.7, y: 6 },
  animate: { opacity: 1, scale: 1, y: 0 },
  transition: { type: 'spring', stiffness: 380, damping: 22, delay },
})

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-page items-end gap-12 px-5 pb-[88px] pt-14 sm:px-[30px] lg:grid-cols-[minmax(0,1fr)_340px] lg:pt-20">
      <div>
        <h1 className="t-display">Abhinav<br />Bijagare</h1>
        <p className="t-sm mt-8">{profile.headline}</p>
        <p className="t-body-lg mt-4 max-w-xl text-quiet">
          I build practical software across AI-assisted development, full-stack web, computer vision and IoT. I turn ideas into working applications with Python, Java and modern web technologies, and improve each one through hands-on work.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a href="#projects" className="btn-primary">See my projects</a>
          <a href={profile.resume} download className="btn-secondary"><Download size={15} />Download resume</a>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="label inline-flex items-center gap-2 underline-offset-4 hover:underline"><Github size={15} />GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="label inline-flex items-center gap-2 underline-offset-4 hover:underline"><Linkedin size={15} />LinkedIn</a>
          <a href={`mailto:${profile.email}`} className="label inline-flex items-center gap-2 underline-offset-4 hover:underline"><Mail size={15} />Email</a>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[340px] lg:mx-0">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
          className="aspect-[4/5] overflow-hidden rounded-card border border-line bg-sage">
          <img src="/abhinav.webp" width="880" height="900" alt="Abhinav Bijagare, wearing clear-framed glasses and a black shirt"
            className="h-full w-full object-cover object-[50%_12%] mix-blend-multiply" fetchpriority="high" />
        </motion.div>
        <motion.span {...pop(0.6)} className="pill absolute left-3 top-[9%] bg-green lg:-left-10"><span className="h-1.5 w-1.5 rounded-full bg-ink" />Open to internships</motion.span>
        <motion.span {...pop(0.85)} className="pill absolute right-3 top-[44%] bg-purple lg:-right-6"><Cursor color="#8C6CF0" />Abhinav</motion.span>
        <motion.span {...pop(1.1)} className="pill absolute bottom-[7%] left-3 bg-warn lg:-left-14">Learning Full Stack Python</motion.span>
      </div>
    </section>
  )
}
