import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useAnimationControls, useMotionValue, useSpring } from 'framer-motion'

// Adjust these colours to fine-tune the look.
const C = { skin: '#B8795A', skinLight: '#D99C74', skinDark: '#8F5A40', hair: '#0C0C10', lens: '#EDE6EA',
  jacket: '#8D909B', jacketDark: '#6C6F7B', tee: '#E8E3DA', jeans: '#3F4B68', jeansLight: '#5A6A8C', belt: '#3A2A22', boot: '#6A4430' }

const LINES = [
  'Hi, I’m Abhinav!',
  'I build AI-powered apps and full-stack sites.',
  'Ask me about AgriSense, my IoT irrigation project.',
  'I’m open to internships and entry-level roles.',
  'Right now I’m learning Full Stack Python.',
]

export default function Avatar() {
  const ref = useRef(null)
  const timers = useRef({})
  const line = useRef(0)
  const [waving, setWaving] = useState(false)
  const [happy, setHappy] = useState(false)
  const [bubble, setBubble] = useState(null)
  const nod = useAnimationControls()
  const glass = useAnimationControls()
  const px = useSpring(useMotionValue(0), { stiffness: 90, damping: 16 })
  const py = useSpring(useMotionValue(0), { stiffness: 90, damping: 16 })
  const tilt = useSpring(useMotionValue(0), { stiffness: 60, damping: 14 })

  useEffect(() => {
    const move = (e) => {
      const r = ref.current?.getBoundingClientRect()
      if (!r) return
      const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 450))
      const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height * 0.3)) / 350))
      px.set(dx * 4); py.set(dy * 3); tilt.set(dx * 4)
    }
    window.addEventListener('pointermove', move)
    const t = timers.current
    return () => { window.removeEventListener('pointermove', move); Object.values(t).forEach(clearTimeout) }
  }, [px, py, tilt])

  const later = (k, fn, ms) => { clearTimeout(timers.current[k]); timers.current[k] = setTimeout(fn, ms) }
  const talk = () => { setBubble(LINES[line.current]); line.current = (line.current + 1) % LINES.length; later('b', () => setBubble(null), 3400) }
  const wave = () => { setWaving(true); later('w', () => setWaving(false), 2200) }
  const clickHead = () => { nod.start({ y: [0, 4, 0, 3, 0], transition: { duration: 0.7 } }); talk() }
  const clickGlasses = (e) => { e.stopPropagation(); glass.start({ y: [0, -4, 0], transition: { duration: 0.5 } }) }
  const clickHand = (e) => { e.stopPropagation(); wave() }
  const sayHi = () => { wave(); talk() }

  const arm = (m) => ({ opacity: 1, transform: `scaleX(${m})` })
  return (
    <div ref={ref} className="pointer-events-auto relative mx-auto w-[230px] sm:w-[270px] lg:mx-0 lg:w-[290px]"
      onPointerEnter={() => setHappy(true)} onPointerLeave={() => setHappy(false)}>
      <div className="absolute -top-10 left-1/2 z-10 -translate-x-1/2" aria-live="polite">
        <AnimatePresence>
          {bubble && (
            <motion.p key={bubble} initial={{ opacity: 0, y: 8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 4 }}
              className="w-max max-w-[260px] rounded-2xl border border-line bg-card px-4 py-2 text-center text-sm font-medium shadow-lg">{bubble}</motion.p>
          )}
        </AnimatePresence>
      </div>

      <svg viewBox="0 0 300 600" role="img" aria-label="3D-style cartoon of Abhinav in a grey jacket and jeans, with black swept-up hair and clear glasses" className="block w-full overflow-visible">
        <defs>
          <radialGradient id="skin" cx="38%" cy="32%" r="75%"><stop offset="0" stopColor={C.skinLight} /><stop offset="0.55" stopColor={C.skin} /><stop offset="1" stopColor={C.skinDark} /></radialGradient>
          <linearGradient id="jacket" x1="0" x2="1"><stop offset="0" stopColor="#A3A6B1" /><stop offset="1" stopColor={C.jacketDark} /></linearGradient>
          <linearGradient id="jeans" x1="0" x2="1"><stop offset="0" stopColor={C.jeansLight} /><stop offset="1" stopColor={C.jeans} /></linearGradient>
          <linearGradient id="tee" x1="0" x2="1"><stop offset="0" stopColor="#F4F0E8" /><stop offset="1" stopColor="#CFC8BC" /></linearGradient>
          <radialGradient id="hair" cx="40%" cy="25%" r="80%"><stop offset="0" stopColor="#2E2E3A" /><stop offset="0.6" stopColor={C.hair} /><stop offset="1" stopColor="#050507" /></radialGradient>
          <radialGradient id="eye" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#E9E4E4" /></radialGradient>
        </defs>
        <ellipse cx="150" cy="580" rx="92" ry="9" fill="rgb(0 0 0 / .2)" />

        {/* legs, rolled cuffs, boots */}
        <path d="M104 392 L149 392 L145 536 L112 536 Z" fill="url(#jeans)" stroke="url(#jeans)" strokeWidth="6" strokeLinejoin="round" />
        <path d="M151 392 L196 392 L188 536 L155 536 Z" fill="url(#jeans)" stroke="url(#jeans)" strokeWidth="6" strokeLinejoin="round" />
        <path d="M126 410 L124 520 M174 410 L172 520" stroke="#fff" strokeOpacity=".1" strokeWidth="3" strokeLinecap="round" />
        <rect x="108" y="520" width="42" height="20" rx="7" fill={C.jeansLight} /><rect x="152" y="520" width="42" height="20" rx="7" fill={C.jeansLight} />
        <rect x="114" y="540" width="32" height="16" fill={C.boot} /><rect x="156" y="540" width="32" height="16" fill={C.boot} />
        <ellipse cx="124" cy="562" rx="30" ry="14" fill={C.boot} /><ellipse cx="178" cy="562" rx="30" ry="14" fill={C.boot} />
        <ellipse cx="118" cy="557" rx="12" ry="4" fill="#fff" fillOpacity=".14" /><ellipse cx="172" cy="557" rx="12" ry="4" fill="#fff" fillOpacity=".14" />

        <motion.g animate={{ y: [0, -1.5, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}>
          {/* torso: tee, open jacket, belt */}
          <rect x="104" y="278" width="92" height="118" rx="30" fill="url(#tee)" />
          <line x1="150" y1="296" x2="150" y2="342" stroke="#BDB5A8" strokeWidth="2" /><circle cx="150" cy="308" r="2.6" fill="#A39B8E" /><circle cx="150" cy="324" r="2.6" fill="#A39B8E" />
          <path d="M112 280 L139 288 L135 394 L100 394 C94 352 98 312 112 280 Z" fill="url(#jacket)" />
          <path d="M188 280 L161 288 L165 394 L200 394 C206 352 202 312 188 280 Z" fill="url(#jacket)" />
          <rect x="106" y="318" width="22" height="24" rx="3" fill="none" stroke={C.jacketDark} strokeWidth="2" /><rect x="172" y="318" width="22" height="24" rx="3" fill="none" stroke={C.jacketDark} strokeWidth="2" />
          <rect x="102" y="388" width="96" height="10" rx="3" fill={C.belt} /><rect x="142" y="386" width="16" height="14" rx="2" fill="none" stroke="#C4C4CC" strokeWidth="2.5" />

          {/* left arm, hand on hip */}
          <path d="M68 366 Q78 384 104 390" stroke={C.skin} strokeWidth="24" strokeLinecap="round" fill="none" />
          <path d="M108 298 Q64 316 66 356" stroke={C.jacket} strokeWidth="32" strokeLinecap="round" fill="none" />
          <path d="M66 350 Q67 360 72 368" stroke={C.jacketDark} strokeWidth="35" fill="none" />
          <circle cx="106" cy="391" r="14" fill={C.skin} />

          {/* right arm: hand on hip, or raised to wave */}
          <motion.g animate={{ opacity: waving ? 0 : 1 }} transition={{ duration: 0.25 }} onClick={clickHand} style={{ cursor: 'pointer' }}>
            <path d="M232 366 Q222 384 196 390" stroke={C.skin} strokeWidth="24" strokeLinecap="round" fill="none" />
            <path d="M192 298 Q236 316 234 356" stroke={C.jacket} strokeWidth="32" strokeLinecap="round" fill="none" />
            <path d="M234 350 Q233 360 228 368" stroke={C.jacketDark} strokeWidth="35" fill="none" />
            <circle cx="194" cy="391" r="14" fill={C.skin} />
          </motion.g>
          <motion.g animate={{ opacity: waving ? 1 : 0 }} transition={{ duration: 0.25 }} style={{ pointerEvents: waving ? 'auto' : 'none' }}>
            <path d="M192 298 Q244 296 252 252" stroke={C.jacket} strokeWidth="32" strokeLinecap="round" fill="none" />
            <g transform="translate(252 252)">
              <motion.g style={{ originX: 0.457, originY: 0.951 }} animate={waving ? { rotate: [0, -14, 10, -14, 10, 0] } : { rotate: 0 }} transition={{ duration: 1.4 }}>
                <path d="M0 0 L4 -52" stroke={C.skin} strokeWidth="22" strokeLinecap="round" />
                <circle cx="5" cy="-64" r="14" fill={C.skin} /><ellipse cx="-9" cy="-62" rx="5" ry="8" fill={C.skin} />
                <rect x="-16" y="-8" width="32" height="12" rx="4" fill={C.jacketDark} />
              </motion.g>
            </g>
          </motion.g>

          {/* neck + collars */}
          <rect x="136" y="252" width="28" height="42" rx="12" fill={C.skinDark} />
          <path d="M138 268 L118 262 L110 284 L139 296 Z" fill="#9DA0AB" stroke="#000" strokeOpacity=".25" /><path d="M162 268 L182 262 L190 284 L161 296 Z" fill="#9DA0AB" stroke="#000" strokeOpacity=".25" />

          {/* head: click to chat */}
          <motion.g animate={nod} onClick={clickHead} style={{ cursor: 'pointer' }}>
            <motion.g style={{ rotate: tilt, originX: 0.5, originY: 0.95 }}>
              <ellipse cx="80" cy="196" rx="11" ry="18" fill={C.skin} /><ellipse cx="220" cy="196" rx="11" ry="18" fill={C.skin} />
              <ellipse cx="150" cy="192" rx="71" ry="80" fill="url(#skin)" />
              <path d="M76 178 C60 120 92 66 152 62 C214 58 238 108 224 180 C214 142 196 124 168 120 C140 116 112 128 100 162 C94 172 84 180 76 178 Z" fill="url(#hair)" />
              <path d="M84 104 C70 84 88 66 108 76 C96 80 92 92 96 104 Z" fill="url(#hair)" />
              <path d="M110 92 C130 70 176 66 204 90" stroke="#fff" strokeOpacity=".28" strokeWidth="5" strokeLinecap="round" fill="none" />
              <path d="M102 158 Q122 148 142 157" stroke={C.hair} strokeWidth="7" strokeLinecap="round" fill="none" />
              <path d="M158 157 Q178 148 198 158" stroke={C.hair} strokeWidth="7" strokeLinecap="round" fill="none" />
              <motion.g animate={{ scaleY: [1, 1, 0.08, 1] }} transition={{ duration: 5, times: [0, 0.93, 0.97, 1], repeat: Infinity }}>
                {[122, 178].map((x) => (
                  <g key={x}>
                    <ellipse cx={x} cy="180" rx="17" ry="14" fill="url(#eye)" />
                    <motion.g style={{ x: px, y: py }}>
                      <circle cx={x} cy="180" r="9.5" fill="#4A2E1E" /><circle cx={x} cy="180" r="5" fill="#050505" /><circle cx={x - 3} cy="176" r="2.6" fill="#fff" />
                    </motion.g>
                  </g>
                ))}
              </motion.g>
              <motion.g animate={glass} onClick={clickGlasses} style={{ cursor: 'pointer' }}>
                <rect x="96" y="160" width="54" height="42" rx="15" fill="#fff" fillOpacity=".1" stroke={C.lens} strokeWidth="4" />
                <rect x="150" y="160" width="54" height="42" rx="15" fill="#fff" fillOpacity=".1" stroke={C.lens} strokeWidth="4" />
                <path d="M147 175 Q150 170 153 175" stroke={C.lens} strokeWidth="4" fill="none" strokeLinecap="round" />
                <path d="M97 172 L82 176 M203 172 L218 176" stroke={C.lens} strokeWidth="4" strokeLinecap="round" />
                <path d="M104 166 L118 166" stroke="#fff" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" />
              </motion.g>
              <ellipse cx="150" cy="212" rx="11" ry="7" fill="rgb(90 40 20 / .28)" /><ellipse cx="148" cy="206" rx="5" ry="3" fill="#fff" fillOpacity=".18" />
              <circle cx="104" cy="214" r="12" fill="#E0735A" fillOpacity=".16" /><circle cx="196" cy="214" r="12" fill="#E0735A" fillOpacity=".16" />
              <ellipse cx="150" cy="228" rx="26" ry="6" fill="rgb(30 18 14 / .22)" />
              {waving
                ? <><path d="M128 232 Q150 258 172 232 Z" fill="#5A1F1A" stroke="#4A1713" strokeWidth="2" strokeLinejoin="round" /><path d="M134 235 Q150 241 166 235" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" /></>
                : <path d={happy ? 'M131 234 Q150 252 169 234' : 'M136 236 Q150 244 164 236'} stroke="#6B2F25" strokeWidth="4" strokeLinecap="round" fill="none" />}
            </motion.g>
          </motion.g>
        </motion.g>
      </svg>
      <div className="mt-2 flex flex-col items-center gap-1">
        <button onClick={sayHi} className="rounded-full border border-line px-4 py-1.5 text-xs font-semibold transition hover:border-accent hover:text-accent">Say hi</button>
        <p className="text-xs text-muted">Or click my head, glasses or hand.</p>
      </div>
    </div>
  )
}
