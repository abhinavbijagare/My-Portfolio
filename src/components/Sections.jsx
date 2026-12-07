import { motion } from 'framer-motion'
import { ArrowUpRight, Award, Camera, GraduationCap, Github, Lightbulb, Users } from 'lucide-react'
import { activities, certs, education, experience, moreRepos, profile, projects, skills } from '../data.js'

export const Section = ({ id, title, intro, children }) => (
  <section id={id} className="mx-auto max-w-6xl px-5 py-20">
    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
    {intro && <p className="mt-3 max-w-2xl text-muted">{intro}</p>}
    <div className="mt-10">{children}</div>
  </section>
)

const Chip = ({ children }) => (
  <li className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted">{children}</li>
)

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-10 md:grid-cols-5">
        <div className="space-y-5 text-lg leading-relaxed md:col-span-3">
          <p>I’m pursuing a B.E. in Information Technology at Saraswati College of Engineering, Kharghar (2023–2028). I enjoy building useful software and exploring how AI tools can support research, problem-solving and development.</p>
          <p>My hands-on work spans Python applications, full-stack web experiences, computer vision and sensor-based IoT projects. I’m a fast learner who likes understanding a problem, experimenting with ideas and improving the result through practical development.</p>
          <p>I completed a web development internship at Gayatri Electrical Corporation, where I helped design, build and deploy the company website. I’m continuing to strengthen my skills in Python, Java, web development and software engineering.</p>
        </div>
        <ul className="space-y-4 md:col-span-2">
          {[[GraduationCap, 'B.E. Information Technology, 2023–2028'], [Lightbulb, 'AI-assisted apps, full-stack web and IoT projects'], [Users, 'Team projects, collaboration and ideathons'], [Camera, 'Photography and videography for college events']].map(([I, t]) => (
            <li key={t} className="flex items-start gap-3 rounded-xl border border-line bg-card p-4"><I size={20} className="mt-0.5 shrink-0 text-accent" /><span>{t}</span></li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills" title="Technical skills" intro="Technologies and tools I have applied across hands-on projects, internship work and coursework.">
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g) => (
          <div key={g.title}>
            <h3 className="mb-3 text-lg font-bold">{g.title}</h3>
            <ul className="flex flex-wrap gap-2">{g.items.map((i) => <Chip key={i}>{i}</Chip>)}</ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Project({ p }) {
  return (
    <motion.article
      layout
      whileHover={{ y: -4 }}
      className="flex h-full min-w-0 flex-col rounded-2xl border border-line bg-card p-6 transition-shadow hover:shadow-lg hover:shadow-accent/5"
    >
      <div className="flex min-h-14 items-start justify-between gap-3">
        <h3 className="min-w-0 text-xl font-bold leading-tight tracking-tight">{p.name}</h3>
        {p.repo && (
          <a
            href={p.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${p.name} on GitHub`}
            className="mt-0.5 shrink-0 text-muted transition-colors hover:text-accent"
          >
            <ArrowUpRight size={20} />
          </a>
        )}
      </div>

      <p className="mt-2 min-h-5 text-sm text-muted">{p.date || '\u00a0'}</p>
      <p className="mt-3 flex-1 text-sm leading-6 text-muted">{p.desc}</p>

      {p.credit && (
        <p className="mt-3 border-l-2 border-accent/50 pl-3 text-xs leading-relaxed text-muted">
          {p.credit}
        </p>
      )}

      <ul className="mt-4 list-disc space-y-1 pl-5 text-sm leading-6 marker:text-accent">
        {p.features.map((f) => <li key={f}>{f}</li>)}
      </ul>

      <ul className="mt-auto flex flex-wrap gap-2 pt-6">
        {p.tech.map((t) => <Chip key={t}>{t}</Chip>)}
      </ul>
    </motion.article>
  )
}

export function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      intro="A selection of academic and independent work across computer vision, machine learning, web development and IoT. Public source-code links are included where available."
    >
      <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((p) => <Project key={p.name} p={p} />)}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <span className="text-muted">More repositories:</span>
        {moreRepos.map((r) => (
          <a
            key={r.name}
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-line underline-offset-4 hover:text-accent"
            title={r.note}
          >
            {r.name}
          </a>
        ))}
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-semibold text-accent sm:ml-auto"
        >
          <Github size={16} />View all repositories
        </a>
      </div>
    </Section>
  )
}

export function Experience() {
  return (
    <Section id="experience" title="Experience and activities">
      <div className="grid gap-10 lg:grid-cols-5">
        <div className="rounded-2xl border border-line bg-card p-6 lg:col-span-3">
          <h3 className="text-xl font-bold">{experience.role}</h3>
          <p className="text-muted">{experience.org} · {experience.date}</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-accent">{experience.points.map((x) => <li key={x}>{x}</li>)}</ul>
          {experience.repo && <a href={experience.repo} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"><Github size={16} />View related repository <ArrowUpRight size={15} /></a>}
        </div>
        <ul className="space-y-5 lg:col-span-2">
          {activities.map((a) => (
            <li key={a.title}><h3 className="font-bold">{a.title}</h3><p className="text-muted">{a.text}</p></li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <ol className="space-y-6 border-l border-line pl-6">
        {education.map((e) => (
          <li key={e.title} className="relative">
            <span className="absolute -left-[31px] top-2 h-2.5 w-2.5 rounded-full bg-accent" />
            <h3 className="text-lg font-bold">{e.title}</h3>
            <p className="text-muted">{e.place}</p>
            <p className="text-sm text-muted">{e.date} · {e.note}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications and training">
      <div className="grid gap-5 md:grid-cols-2">
        {certs.map((c) => (
          <article key={c.title} className="rounded-2xl border border-line bg-card p-6">
            <Award className="text-accent" size={22} />
            <h3 className="mt-3 text-lg font-bold">{c.title}</h3>
            <p className="text-sm text-muted">{c.by} · {c.date}</p>
            <p className="mt-3 text-muted">{c.text}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
