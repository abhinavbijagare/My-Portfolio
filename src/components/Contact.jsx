import { useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Github, Linkedin, Loader2, Mail, Phone, Send } from 'lucide-react'
import { Section } from './Sections.jsx'
import { profile } from '../data.js'

// Optional: set VITE_FORMSPREE_ID in .env to send messages straight to your inbox.
// Without it, the form opens the visitor's email app (long messages are copied to the clipboard first).
const FORMSPREE = import.meta.env.VITE_FORMSPREE_ID
const TOPICS = ['Internship', 'Full-time role', 'Project collaboration', 'Just saying hi']
const DRAFT = 'contact-draft'
const empty = { name: '', email: '', message: '' }

const load = () => { try { return JSON.parse(localStorage.getItem(DRAFT)) || null } catch { return null } }
const save = (d) => { try { localStorage.setItem(DRAFT, JSON.stringify(d)) } catch { /* storage unavailable */ } }

const check = (v) => {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Enter a valid email address, like name@example.com.'
  if (v.message.trim().length < 10) e.message = 'Write at least 10 characters so I know how to help.'
  return e
}

const box = (bad) => `w-full rounded-xl border bg-card px-4 py-3 pr-10 outline-none transition focus:ring-4 focus:ring-accent/20 ${bad ? 'border-red-500' : 'border-line focus:border-accent'}`

function Field({ id, label, error, ok, hint, children }) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium">{label}</label>
        {hint}
      </div>
      <div className="relative">
        {children}
        <AnimatePresence>
          {ok && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute right-3 top-3.5 text-emerald-600 dark:text-emerald-400"><Check size={18} aria-label="Looks good" /></motion.span>}
        </AnimatePresence>
      </div>
      <AnimatePresence>
        {error && <motion.p id={`${id}-e`} role="alert" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</motion.p>}
      </AnimatePresence>
    </div>
  )
}

export default function Contact() {
  const draft = useRef(load()).current
  const [v, setV] = useState(draft?.v || empty)
  const [topic, setTopic] = useState(draft?.topic || '')
  const [touched, setTouched] = useState({})
  const [tried, setTried] = useState(false)
  const [status, setStatus] = useState('idle') // idle | sending | sent | info | error
  const [note, setNote] = useState('')
  const [copied, setCopied] = useState('')
  const area = useRef(null)

  const errors = check(v)
  const show = (k) => (touched[k] || tried) && errors[k]
  const ok = (k) => v[k] && !errors[k]
  const words = v.message.trim() ? v.message.trim().split(/\s+/).length : 0

  // Grow the message box as the person types; scroll inside it only past 60% of the screen height.
  useLayoutEffect(() => {
    const el = area.current
    if (!el) return
    el.style.height = 'auto'
    const max = window.innerHeight * 0.6
    el.style.height = Math.min(el.scrollHeight + 2, max) + 'px'
    el.style.overflowY = el.scrollHeight > max ? 'auto' : 'hidden'
  }, [v.message, status])

  const update = (k) => (e) => { const next = { ...v, [k]: e.target.value }; setV(next); save({ v: next, topic }) }
  const pick = (t) => { const n = topic === t ? '' : t; setTopic(n); save({ v, topic: n }) }
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }))

  const copy = async (text, key) => {
    try { await navigator.clipboard.writeText(text); setCopied(key); setTimeout(() => setCopied(''), 1800); return true } catch { return false }
  }

  const submit = async (ev) => {
    ev.preventDefault(); setTried(true)
    const keys = Object.keys(errors)
    if (keys.length) { document.getElementById(keys[0])?.focus(); return }
    const text = `${v.message.trim()}\n\n— ${v.name.trim()} (${v.email.trim()})`
    const subject = `${topic || 'Portfolio message'} from ${v.name.trim()}`
    if (FORMSPREE) {
      setStatus('sending')
      try {
        const r = await fetch(`https://formspree.io/f/${FORMSPREE}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...v, topic }) })
        if (!r.ok) throw new Error()
        setStatus('sent'); setV(empty); setTopic(''); setTouched({}); setTried(false); save(null)
      } catch { setStatus('error'); setNote(`Couldn’t send the message. Your text is still here. You can also email ${profile.email}.`) }
      return
    }
    const mail = (body) => `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    const full = mail(text)
    if (full.length <= 1900) {
      window.location.href = full
      setNote('Your email app is opening with the message ready to send.')
    } else {
      const copiedOk = await copy(text, 'message')
      window.location.href = mail('Paste your message here.')
      setNote(copiedOk ? 'Your message is long, so it was copied to your clipboard. Paste it into the email that just opened.' : 'Your message is too long for an email link. Use “Copy message”, then paste it into a new email.')
    }
    setStatus('info')
  }

  const reset = () => { setStatus('idle'); setNote('') }
  const rows = [
    [Mail, profile.email, `mailto:${profile.email}`, 'email'],
    [Phone, profile.phone, profile.phoneHref, 'phone'],
  ]

  return (
    <Section id="contact" title="Contact" intro="Hiring for an internship or entry-level role, or want to talk about a project? Send a message of any length.">
      <div className="grid gap-10 md:grid-cols-5">
        <ul className="space-y-3 md:col-span-2">
          {rows.map(([Icon, label, href, key]) => (
            <li key={key} className="flex items-center gap-2 rounded-xl border border-line bg-card p-2 pl-4 transition hover:border-accent">
              <a href={href} className="flex min-w-0 flex-1 items-center gap-3 py-1.5 hover:text-accent"><Icon size={20} className="shrink-0" /><span className="truncate">{label}</span></a>
              <button type="button" onClick={() => copy(label, key)} aria-label={`Copy ${key}`} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-muted hover:bg-line/50 hover:text-accent">
                {copied === key ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </li>
          ))}
          {[[Linkedin, 'LinkedIn', profile.linkedin], [Github, 'GitHub', profile.github]].map(([Icon, label, href]) => (
            <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl border border-line bg-card px-4 py-3.5 transition hover:border-accent hover:text-accent"><Icon size={20} />{label}</a></li>
          ))}
          <li className="px-1 pt-1 text-sm text-muted" aria-live="polite">{copied && 'Copied to clipboard.'}</li>
        </ul>

        <div className="md:col-span-3">
          <AnimatePresence mode="wait">
            {status === 'sent' ? (
              <motion.div key="sent" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} role="status"
                className="rounded-2xl border border-line bg-card p-8 text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 16 }} className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent text-bg"><Check /></motion.div>
                <h3 className="mt-4 text-xl font-bold">Message sent</h3>
                <p className="mt-1 text-muted">Thank you. I’ll reply to your email soon.</p>
                <button onClick={reset} className="mt-5 rounded-full border border-line px-5 py-2 text-sm font-semibold hover:border-accent">Send another message</button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">
                <fieldset>
                  <legend className="mb-2 text-sm font-medium">What is this about? <span className="text-muted">(optional)</span></legend>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((t) => (
                      <button key={t} type="button" onClick={() => pick(t)} aria-pressed={topic === t}
                        className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${topic === t ? 'border-accent bg-accent text-bg' : 'border-line text-muted hover:border-accent hover:text-fg'}`}>{t}</button>
                    ))}
                  </div>
                </fieldset>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="name" label="Name" error={show('name')} ok={ok('name')}>
                    <input id="name" value={v.name} onChange={update('name')} onBlur={blur('name')} autoComplete="name" aria-invalid={!!show('name')} aria-describedby={show('name') ? 'name-e' : undefined} className={box(show('name'))} />
                  </Field>
                  <Field id="email" label="Email" error={show('email')} ok={ok('email')}>
                    <input id="email" type="email" value={v.email} onChange={update('email')} onBlur={blur('email')} autoComplete="email" aria-invalid={!!show('email')} aria-describedby={show('email') ? 'email-e' : undefined} className={box(show('email'))} />
                  </Field>
                </div>
                <Field id="message" label="Message" error={show('message')} ok={ok('message')}
                  hint={<span className="text-xs text-muted" aria-live="off">{words} {words === 1 ? 'word' : 'words'} · {v.message.length} characters</span>}>
                  <textarea ref={area} id="message" value={v.message} onChange={update('message')} onBlur={blur('message')} rows={5}
                    onKeyDown={(e) => { if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') submit(e) }}
                    placeholder="Write as much as you need. The box grows with your message."
                    aria-invalid={!!show('message')} aria-describedby={show('message') ? 'message-e' : undefined} className={`${box(show('message'))} min-h-[9rem] resize-none`} />
                </Field>
                <div className="flex flex-wrap items-center gap-3">
                  <button type="submit" disabled={status === 'sending'} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg transition hover:opacity-90 disabled:opacity-60">
                    {status === 'sending' ? <><Loader2 size={16} className="animate-spin" />Sending…</> : <><Send size={16} />Send message</>}
                  </button>
                  {v.message.trim() && (
                    <button type="button" onClick={() => copy(v.message, 'message')} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold hover:border-accent">
                      {copied === 'message' ? <><Check size={16} />Copied</> : <><Copy size={16} />Copy message</>}
                    </button>
                  )}
                  <span className="text-xs text-muted">Ctrl/Cmd + Enter to send{v.message && ' · Draft saved on this device'}</span>
                </div>
                <p role="status" aria-live="polite" className={`text-sm ${status === 'error' ? 'text-red-600 dark:text-red-400' : 'text-muted'}`}>{note}</p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  )
}
