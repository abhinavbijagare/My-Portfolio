import { ArrowUpRight, Github } from 'lucide-react'
import { activities, certs, education, experience, moreRepos, profile, projects, skills } from '../data.js'

export const Section = ({ id, title, intro, children }) => (
  <section id={id} className="mx-auto max-w-page px-5 sm:px-[30px]">
    <div className="border-t border-line py-[88px]">
      <h2 className="t-lg">{title}</h2>
      {intro && <p className="t-body-lg mt-4 max-w-2xl text-quiet">{intro}</p>}
      <div className="mt-14">{children}</div>
    </div>
  </section>
)

const Link = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="label inline-flex items-center gap-1.5 underline underline-offset-4 hover:no-underline">{children}<ArrowUpRight size={14} /></a>
)

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="t-md">I turn ideas into working software, from hand-tracking drawing apps to soil-moisture sensors.</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {['B.E. Information Technology, 2023–2028', profile.location, 'Photography and videography', 'Ideathons and team projects'].map((t) => <li key={t} className="tag-line">{t}</li>)}
          </ul>
        </div>
        <div className="space-y-5 text-[18px] leading-7 text-quiet lg:col-span-5">
          <p>I’m pursuing a B.E. in Information Technology at Saraswati College of Engineering, Kharghar. I enjoy building useful software and exploring how AI tools can support research, problem-solving and development.</p>
          <p>My hands-on work spans Python applications, full-stack web experiences, computer vision and sensor-based IoT projects. I like understanding a problem, experimenting with ideas and improving the result through practical development.</p>
          <p>I completed a web development internship at Gayatri Electrical Corporation, where I helped design, build and deploy the company website.</p>
        </div>
      </div>
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills" title="Technical skills" intro="Technologies and tools I have applied across projects, internship work and coursework.">
      <div className="grid gap-x-[30px] gap-y-8 md:grid-cols-2">
        {skills.map((g) => (
          <div key={g.title} className="border-t border-line pt-6">
            <h3 className="text-[22px] font-medium leading-tight tracking-tight">{g.title}</h3>
            <ul className="mt-5 flex flex-wrap gap-2">{g.items.map((i) => <li key={i} className="tag-line">{i}</li>)}</ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

const KIND = { Web: '#F46AA6', 'Computer vision': '#8C6CF0', IoT: '#61C76E', 'Machine learning': '#63A7E4', Python: '#F0A24A' }

function Project({ p }) {
  return (
    <article className="card flex min-w-0 flex-col">
      <div className="flex items-center justify-between gap-3">
        <span className="pill" style={{ background: KIND[p.kind] }}>{p.kind}</span>
        {p.date && <span className="note text-quiet">{p.date}</span>}
      </div>
      <h3 className="t-sm mt-6">{p.name}</h3>
      <p className="mt-3 line-clamp-3 text-quiet">{p.desc}</p>
      <ul className="mt-6 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
      {p.repo && <div className="pt-5"><Link href={p.repo}>View on GitHub</Link></div>}
    </article>
  )
}

export function Projects() {
  return (
    <Section id="projects" title="Projects" intro="Academic and independent work across computer vision, machine learning, web development and IoT. Source links are included where the code is public.">
      <div className="grid items-start gap-[30px] md:grid-cols-2 xl:grid-cols-3">{projects.map((p) => <Project key={p.name} p={p} />)}</div>
      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
        <span className="note text-quiet">More repositories</span>
        {moreRepos.map((r) => <a key={r.name} href={r.url} target="_blank" rel="noopener noreferrer" title={r.note} className="label underline underline-offset-4 hover:no-underline">{r.name}</a>)}
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-secondary sm:ml-auto"><Github size={15} />All repositories</a>
      </div>
    </Section>
  )
}

export function Experience() {
  return (
    <Section id="experience" title="Experience and activities">
      <div className="grid gap-[30px] lg:grid-cols-12">
        <div className="card lg:col-span-7">
          <span className="pill bg-sage">{experience.date}</span>
          <h3 className="t-sm mt-6">{experience.role}</h3>
          <p className="mt-2 text-quiet">{experience.org}</p>
          <ul className="mt-6 space-y-3 border-t border-line pt-6">
            {experience.points.map((x) => <li key={x} className="flex gap-3"><span aria-hidden="true" className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-ink" />{x}</li>)}
          </ul>
          {experience.repo && <div className="mt-6"><Link href={experience.repo}>View related repository</Link></div>}
        </div>
        <ul className="lg:col-span-5">
          {activities.map((a) => (
            <li key={a.title} className="border-t border-line py-6 first:border-t-0 first:pt-0">
              <h3 className="text-[22px] font-medium leading-tight tracking-tight">{a.title}</h3>
              <p className="mt-2 text-quiet">{a.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <ol>
        {education.map((e) => (
          <li key={e.title} className="grid gap-3 border-t border-line py-7 md:grid-cols-[200px_1fr_auto] md:items-start md:gap-10">
            <span className="note pt-2 text-quiet">{e.date}</span>
            <div>
              <h3 className="text-[22px] font-medium leading-tight tracking-tight">{e.title}</h3>
              <p className="mt-1 text-quiet">{e.place}</p>
            </div>
            <span className={e.note === 'Currently pursuing' ? 'pill bg-sage' : 'tag-line'}>{e.note}</span>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications and training">
      <div className="grid gap-[30px] md:grid-cols-2">
        {certs.map((c) => (
          <article key={c.title} className="card flex flex-col">
            <div className="flex items-center gap-2">
              <span className="note text-quiet">{c.date}</span>
              {c.date.includes('Present') && <span className="pill bg-sage">In progress</span>}
            </div>
            <h3 className="mt-5 text-[22px] font-medium leading-[1.25] tracking-tight">{c.title}</h3>
            <p className="mt-1 text-quiet">{c.by}</p>
            <p className="mt-4 border-t border-line pt-4">{c.text}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
