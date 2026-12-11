import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import { About, Skills, Projects, Experience, Education, Certifications } from './components/Sections.jsx'
import Contact from './components/Contact.jsx'
import { profile } from './data.js'

export default function App() {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-surface">Skip to content</a>
      <Nav />
      <main>
        <Hero /><About /><Skills /><Projects /><Experience /><Education /><Certifications /><Contact />
      </main>
      <footer className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-8 sm:px-[30px]">
        <p className="note text-quiet">© {new Date().getFullYear()} {profile.name}</p>
        <a href="#top" className="note text-ink underline underline-offset-4">Back to top</a>
      </footer>
    </>
  )
}
