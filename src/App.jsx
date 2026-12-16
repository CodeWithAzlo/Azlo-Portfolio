import { useEffect, useState } from 'react'
import { team, services, projects, techStack, links } from './data.js'

function useTheme() {
  const [dark, setDark] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark'),
  )
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch { /* ignore */ }
  }, [dark])
  return [dark, setDark]
}

const navLinks = [
  ['Home', '#home'],
  ['Services', '#services'],
  ['Team', '#team'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
]

function Navbar({ dark, setDark }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/80">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="flex items-center gap-2.5 font-bold text-slate-900 dark:text-white">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/30">A</span>
          Azlan <span className="bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent">&amp; Team</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} className="text-sm font-medium text-slate-600 transition hover:text-indigo-600 dark:text-slate-300 dark:hover:text-cyan-400">
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setDark(!dark)}
            aria-label="Toggle light and dark theme"
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-lg transition hover:scale-105 dark:border-white/15 dark:bg-white/5"
          >
            {dark ? '☀️' : '🌙'}
          </button>
          <a href="#contact" className="hidden rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:scale-[1.03] sm:block">
            Hire Us
          </a>
          <button onClick={() => setOpen(!open)} aria-label="Menu" className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-700 dark:border-white/15 dark:text-slate-200 md:hidden">
            {open ? '✕' : '☰'}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-slate-200/60 px-5 py-3 dark:border-white/10 md:hidden">
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="block py-2 font-medium text-slate-700 dark:text-slate-200">
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <span className="rounded-full bg-indigo-50 px-4 py-1.5 text-xs font-bold tracking-widest text-indigo-600 uppercase dark:bg-indigo-500/10 dark:text-cyan-400">
        {eyebrow}
      </span>
      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">{title}</h2>
      {text && <p className="mt-3 text-slate-500 dark:text-slate-400">{text}</p>}
    </div>
  )
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-36 pb-20">
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-400/30 blur-3xl dark:bg-indigo-600/20" />
      <div className="pointer-events-none absolute -right-32 top-40 h-96 w-96 rounded-full bg-cyan-400/30 blur-3xl dark:bg-cyan-500/15" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2">
        <div className="animate-fade-up text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            Available for new projects
          </span>
          <h1 className="mt-6 text-4xl leading-tight font-extrabold tracking-tight text-slate-900 sm:text-6xl dark:text-white">
            We build{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-500 to-cyan-500 bg-clip-text text-transparent">
              web, AI &amp; mobile
            </span>{' '}
            products.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-slate-500 lg:mx-0 dark:text-slate-400">
            I&apos;m <strong className="text-slate-800 dark:text-slate-100">Muhammad Azlan Shah</strong>, a full-stack
            &amp; AI engineer with 5+ years of experience — working with a small, focused team covering frontend,
            backend, AI and Flutter mobile.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href="#team" className="rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-7 py-3.5 font-semibold text-white shadow-xl shadow-indigo-500/30 transition hover:scale-[1.03]">
              Meet the Team →
            </a>
            <a href="#projects" className="rounded-full border border-slate-300 bg-white px-7 py-3.5 font-semibold text-slate-800 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:text-cyan-400">
              View Projects
            </a>
          </div>
          <div className="mt-10 flex justify-center gap-10 lg:justify-start">
            {[['5+', 'Years experience'], ['4', 'Team members'], ['3', 'Platforms: web · AI · mobile']].map(([n, label]) => (
              <div key={label}>
                <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{n}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-fade-up">
          <div className="absolute inset-0 rotate-6 rounded-[2rem] bg-gradient-to-br from-indigo-500 to-cyan-500 opacity-90" />
          <div className="relative rounded-[2rem] border border-slate-200 bg-white p-7 shadow-2xl dark:border-white/10 dark:bg-slate-900">
            <div className="flex items-center gap-4">
              <img src={team[0].photo} alt="Muhammad Azlan Shah" className="h-20 w-20 rounded-2xl object-cover object-top ring-4 ring-indigo-100 dark:ring-indigo-500/20" />
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Muhammad Azlan Shah</h3>
                <p className="font-medium text-indigo-600 dark:text-cyan-400">Full-Stack &amp; AI Engineer</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {['React', 'Node.js', 'FastAPI', 'AI / LLMs', 'SQL', 'NoSQL'].map((s) => (
                <span key={s} className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700 dark:bg-white/10 dark:text-slate-200">{s}</span>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {team.slice(1).map((m) => (
                <div key={m.name} className="rounded-2xl bg-slate-50 p-3 dark:bg-white/5">
                  <div className={`mx-auto grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br ${m.gradient} font-bold text-white`}>
                    {m.initials}
                  </div>
                  <p className="mt-2 text-xs leading-tight font-semibold text-slate-800 dark:text-slate-100">{m.name}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{m.tag}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute -right-3 -bottom-5 animate-float rounded-2xl bg-white px-4 py-3 shadow-xl dark:bg-slate-800">
            <p className="text-sm font-bold text-slate-900 dark:text-white">⚡ Web · AI · Mobile</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">One team, complete product</p>
          </div>
        </div>
      </div>

      <div className="relative mt-20 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="flex w-max animate-marquee gap-3 pr-3">
          {[...techStack, ...techStack].map((t, i) => (
            <span key={i} className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold whitespace-nowrap text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="What we do" title="Services" text="Everything you need to launch — designed, built and shipped by one team." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div key={s.title} className="group rounded-3xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/10 dark:border-white/10 dark:bg-slate-900 dark:hover:border-indigo-500/40">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-indigo-50 to-cyan-50 text-3xl transition group-hover:scale-110 dark:from-indigo-500/15 dark:to-cyan-500/15">
                {s.icon}
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Team() {
  return (
    <section id="team" className="scroll-mt-20 bg-slate-50 py-20 dark:bg-white/[0.02]">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="The people" title="Meet the Team" text="Four friends, four specialties — one complete product team." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <article key={m.name} className="group rounded-3xl border border-slate-200 bg-white p-6 text-center transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-indigo-500/10 dark:border-white/10 dark:bg-slate-900">
              {m.photo ? (
                <img src={m.photo} alt={m.name} className="mx-auto h-24 w-24 rounded-full object-cover ring-4 ring-indigo-100 transition group-hover:scale-105 dark:ring-indigo-500/20" />
              ) : (
                <div className={`mx-auto grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br ${m.gradient} text-3xl font-extrabold text-white shadow-lg transition group-hover:scale-105`}>
                  {m.initials}
                </div>
              )}
              <span className="mt-4 inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-600 dark:bg-indigo-500/10 dark:text-cyan-400">
                {m.tag}
              </span>
              <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">{m.name}</h3>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{m.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{m.bio}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                {m.skills.map((s) => (
                  <span key={s} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">{s}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Selected work" title="Projects" text="Real AI and full-stack products we have built." />
        <div className="grid gap-5 md:grid-cols-3">
          {projects.map((p) => (
            <article key={p.title} className="group overflow-hidden rounded-3xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-indigo-500/10 dark:border-white/10 dark:bg-slate-900">
              <div className={`grid h-40 place-items-center bg-gradient-to-br ${p.gradient}`}>
                <span className="text-6xl drop-shadow-lg transition duration-300 group-hover:scale-125">{p.icon}</span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{p.text}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span key={s} className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/10 dark:text-cyan-400">{s}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)
  const inputCls =
    'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 dark:border-white/10 dark:bg-white/5 dark:text-white'

  const onSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.target)
    if (links.email) {
      const subject = encodeURIComponent(`Project inquiry from ${data.get('name')}`)
      const body = encodeURIComponent(`${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`)
      window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`
    }
    setSent(true)
  }

  return (
    <section id="contact" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 p-8 sm:p-12">
          <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/15 blur-3xl" />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div className="text-white">
              <h2 className="text-3xl font-extrabold sm:text-4xl">Have a project in mind?</h2>
              <p className="mt-3 max-w-md text-white/85">
                Tell us what you want to build — a website, an AI feature, or a mobile app. We reply fast and keep it simple.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={links.github} target="_blank" rel="noreferrer" className="rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 transition hover:scale-[1.03]">
                  GitHub ↗
                </a>
                <a href={links.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-white/50 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
                  LinkedIn ↗
                </a>
              </div>
            </div>
            <form onSubmit={onSubmit} className="rounded-3xl bg-white p-6 shadow-2xl dark:bg-slate-900">
              {sent ? (
                <div className="py-10 text-center">
                  <p className="text-5xl">✅</p>
                  <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">Thank you!</h3>
                  <p className="mt-2 text-slate-500 dark:text-slate-400">Your message is ready — we will get back to you soon.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <input name="name" required placeholder="Your name" className={inputCls} />
                  <input name="email" type="email" required placeholder="Your email" className={inputCls} />
                  <textarea name="message" required rows={4} placeholder="Tell us about your project…" className={`${inputCls} resize-none`} />
                  <button className="w-full rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 py-3.5 font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:scale-[1.01]">
                    Send Message →
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [dark, setDark] = useTheme()
  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-white">
      <Navbar dark={dark} setDark={setDark} />
      <main>
        <Hero />
        <Services />
        <Team />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-slate-200 py-8 dark:border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm text-slate-500 sm:flex-row dark:text-slate-400">
          <p>© {new Date().getFullYear()} Muhammad Azlan Shah &amp; Team. All rights reserved.</p>
          <div className="flex gap-5">
            <a href={links.github} target="_blank" rel="noreferrer" className="font-medium transition hover:text-indigo-600 dark:hover:text-cyan-400">GitHub</a>
            <a href={links.linkedin} target="_blank" rel="noreferrer" className="font-medium transition hover:text-indigo-600 dark:hover:text-cyan-400">LinkedIn</a>
            <a href="#home" className="font-medium transition hover:text-indigo-600 dark:hover:text-cyan-400">Back to top ↑</a>
          </div>
        </div>
        <p className="mx-auto mt-5 max-w-6xl px-5 text-center text-sm text-slate-500 dark:text-slate-400">
          Built for Sir Ihsan from{' '}
          <a href={links.portfolio} target="_blank" rel="noreferrer" className="font-semibold text-indigo-600 transition hover:text-indigo-500 dark:text-cyan-400 dark:hover:text-cyan-300">
            CodeWithAzlo
          </a>
          {' · '}
          <a href={links.portfolio} target="_blank" rel="noreferrer" className="font-medium transition hover:text-indigo-600 dark:hover:text-cyan-400">Portfolio</a>
          {' · '}
          <a href={links.github} target="_blank" rel="noreferrer" className="font-medium transition hover:text-indigo-600 dark:hover:text-cyan-400">GitHub</a>
        </p>
      </footer>
    </div>
  )
}
