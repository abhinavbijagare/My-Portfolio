import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Download, Github, Linkedin, Mail } from 'lucide-react'
import Avatar from './Avatar.jsx'
import NeonTrail from './NeonTrail.jsx'
import { profile } from '../data.js'

const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } }
const btn = 'inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition'

export default function Hero() {
  const ref = useRef(null)
  return (
    <section id="top" ref={ref} className="relative overflow-hidden">
      <NeonTrail targetRef={ref} />
      <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.12 }}
        className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center px-5 py-20">
        <motion.p variants={item} className="mb-5 text-sm font-medium text-muted">
          B.E. Information Technology · {profile.location}
        </motion.p>
        <motion.h1 variants={item} className="text-[clamp(3rem,10vw,7rem)] font-extrabold leading-[0.92] tracking-tight">
          Abhinav<br />Bijagare
        </motion.h1>
        <motion.p variants={item} className="mt-6 text-xl font-semibold text-accent sm:text-2xl">
          {profile.headline}
        </motion.p>
        <motion.p variants={item} className="mt-4 max-w-xl text-lg text-muted sm:text-xl">
          I build practical software across AI-assisted development, full-stack web, computer vision and IoT. I enjoy turning ideas into working applications with Python, Java and modern web technologies, learning quickly and improving each solution through hands-on work.
        </motion.p>
        <motion.p variants={item} className="mt-4 text-sm font-medium text-muted">
          Open to internships, project collaborations and entry-level software opportunities.
        </motion.p>
        <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
          <a href="#projects" className={`${btn} bg-accent text-bg hover:opacity-90`}>Explore my work</a>
          <a href={profile.resume} download className={`${btn} border border-line hover:border-accent`}><Download size={16} />Download resume</a>
          <a href="#contact" className={`${btn} border border-line hover:border-accent`}>Contact me</a>
        </motion.div>
        <motion.div variants={item} className="mt-8 flex items-center gap-5 text-muted">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="hover:text-accent"><Github /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="hover:text-accent"><Linkedin /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-accent"><Mail /></a>
          <span className="ml-2 hidden text-xs sm:inline">Move your cursor. It draws.</span>
        </motion.div>
      </motion.div>
      <div className="relative mx-auto max-w-6xl px-5 pb-10 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-0 lg:flex lg:max-w-none lg:justify-center lg:pb-0">
        <div className="lg:flex lg:w-full lg:max-w-6xl lg:items-end lg:justify-end lg:px-5"><Avatar /></div>
      </div>
    </section>
  )
}
