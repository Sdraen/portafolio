"use client"

import {
  ArrowDownRight, ArrowUpRight, Asterisk, Braces, Download, FileText, Github,
  Layers3, Linkedin, Mail, MapPin, Menu, MousePointer2, Sparkles, X, Zap,
} from "lucide-react"
import {
  LazyMotion, MotionConfig, domAnimation, m, useMotionValue, useReducedMotion,
  useScroll, useSpring, type MotionValue,
} from "framer-motion"
import Image from "next/image"
import { useCallback, useEffect, useRef, useState, type MouseEvent, type MutableRefObject, type ReactNode } from "react"
import { ContactForm } from "@/components/contact-form"
import { DocumentLanguage } from "@/components/document-language"
import { LanguageSwitcher } from "@/components/language-switcher"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  caseStudyHref, homeCopy, homeSectionHref, type CvDownloadCopy, type HomeProject, type Locale,
} from "@/lib/i18n"

const stack = ["REACT", "NEXT.JS", "TYPESCRIPT", "NODE.JS", "EXPRESS", "WORDPRESS", "POSTGRESQL", "SUPABASE", "DOCKER", "GIT"]
function MagneticLink({ href, children, className = "", external = false, download, onClick }: {
  href: string; children: ReactNode; className?: string; external?: boolean; download?: string
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void
}) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 280, damping: 22 })
  const springY = useSpring(y, { stiffness: 280, damping: 22 })
  const reduced = useReducedMotion()
  function move(event: MouseEvent<HTMLAnchorElement>) {
    if (reduced) return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - rect.left - rect.width / 2) * 0.14)
    y.set((event.clientY - rect.top - rect.height / 2) * 0.14)
  }
  return (
    <m.a href={href} className={className} style={{ x: springX, y: springY }} onMouseMove={move} onClick={onClick}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...(download ? { download } : {})}>
      {children}
    </m.a>
  )
}

function CvDownloadDialog({ open, copy, href, filename, onClose, returnFocusRef }: {
  open: boolean
  copy: CvDownloadCopy
  href: string
  filename: string
  onClose: () => void
  returnFocusRef: MutableRefObject<HTMLElement | null>
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const cancelRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!open || !dialog) return

    const body = document.body
    const root = document.documentElement
    const previousOverflow = body.style.overflow
    const previousPaddingRight = body.style.paddingRight
    const previousCompensation = root.style.getPropertyValue("--scrollbar-compensation")
    const previousScrollLocked = body.dataset.scrollLocked
    const scrollbarWidth = Math.max(0, window.innerWidth - root.clientWidth)
    const currentPaddingRight = Number.parseFloat(window.getComputedStyle(body).paddingRight) || 0

    root.style.setProperty("--scrollbar-compensation", `${scrollbarWidth}px`)
    body.dataset.scrollLocked = "true"
    body.style.overflow = "hidden"
    if (scrollbarWidth > 0) body.style.paddingRight = `${currentPaddingRight + scrollbarWidth}px`
    dialog.showModal()
    cancelRef.current?.focus({ preventScroll: true })

    return () => {
      dialog.close()
      body.style.overflow = previousOverflow
      body.style.paddingRight = previousPaddingRight
      if (previousCompensation) root.style.setProperty("--scrollbar-compensation", previousCompensation)
      else root.style.removeProperty("--scrollbar-compensation")
      if (previousScrollLocked === undefined) delete body.dataset.scrollLocked
      else body.dataset.scrollLocked = previousScrollLocked
      returnFocusRef.current?.focus({ preventScroll: true })
    }
  }, [open, returnFocusRef])

  return (
        <dialog
          ref={dialogRef}
          className="cv-dialog-backdrop"
          data-cv-dialog
          aria-labelledby="cv-dialog-title"
          aria-describedby="cv-dialog-description"
          onCancel={event => { event.preventDefault(); onClose() }}
          onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}
          onKeyDown={event => {
            if (event.key !== "Tab") return
            const controls = event.currentTarget.querySelectorAll<HTMLElement>("button:not(:disabled), a[href]")
            const first = controls[0]
            const last = controls[controls.length - 1]
            if (event.shiftKey && document.activeElement === first) {
              event.preventDefault()
              last.focus()
            } else if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault()
              first.focus()
            }
          }}
        >
          <div className="cv-dialog">
            <span className="cv-dialog-glow" aria-hidden="true" />
            <button className="cv-dialog-close" type="button" onClick={onClose} aria-label={copy.close}><X /></button>
            <div className="cv-dialog-icon" aria-hidden="true"><FileText /></div>
            <p className="cv-dialog-eyebrow">{copy.eyebrow}</p>
            <h2 id="cv-dialog-title">{copy.title}</h2>
            <p id="cv-dialog-description" className="cv-dialog-description">{copy.body}</p>
            <div className="cv-dialog-actions">
              <button ref={cancelRef} type="button" onClick={onClose}>{copy.cancel}</button>
              <a href={href} download={filename} onClick={onClose} data-cv-download-confirm>
                <Download /> {copy.confirm}
              </a>
            </div>
          </div>
        </dialog>
  )
}

function ProjectVisual({ color, preview, publicDemo, illustration }: {
  color: HomeProject["color"]
  preview?: HomeProject["preview"]
  publicDemo: string
  illustration: string
}) {
  if (preview) return (
    <div className={`project-art art-${color} art-site-preview`} aria-hidden="true">
      <div className="commerce-browser">
        <div className="commerce-browser-top"><i /><i /><i /><span>{preview.domain}</span></div>
        <div className="commerce-screenshot">
          <Image src={preview.image} alt="" fill sizes="(max-width: 680px) 80vw, (max-width: 1100px) 40vw, 520px" />
        </div>
      </div>
    </div>
  )
  if (color === "cyan") return (
    <div className="project-art art-cyan" aria-hidden="true">
      <div className="commerce-browser">
        <div className="commerce-browser-top"><i /><i /><i /><span>industrial-commerce-web.vercel.app</span></div>
        <div className="commerce-screenshot"><Image src="/projects/industrial-commerce.png" alt="" fill sizes="(max-width: 680px) 88vw, 1040px" /></div>
      </div>
      <div className="commerce-live"><i /> {publicDemo}</div>
    </div>
  )
  if (color === "lime") return (
    <div className="project-art art-lime" aria-hidden="true">
      <div className="dashboard-shell">
        <div className="dashboard-side"><span /><span /><span /></div>
        <div className="dashboard-main">
          <div className="dash-head"><i /><i /></div>
          <div className="dash-metric"><b>IECI</b></div>
          <div className="illustration-rows"><i /><i /><i /></div>
        </div>
      </div>
      <div className="float-chip chip-one illustration-badge">{illustration}</div>
    </div>
  )
  if (color === "violet") return (
    <div className="project-art art-violet" aria-hidden="true">
      <div className="vision-grid" /><div className="scan-box"><span /><span /><span /><span /></div>
      <div className="vision-label">{illustration}</div><div className="vision-orb" />
    </div>
  )
  return (
    <div className="project-art art-orange" aria-hidden="true">
      <div className="browser-card">
        <div className="browser-top"><i /><i /><i /><span /></div>
        <div className="browser-content"><div className="browser-copy"><i /><i /><i /></div><div className="browser-photo"><Asterisk /></div></div>
      </div>
      <div className="orange-ring ring-a" /><div className="orange-ring ring-b" />
      <div className="float-chip chip-one illustration-badge">{illustration}</div>
    </div>
  )
}

function ProjectCard({ project, locale, viewCase, exploreAdmin, publicDemo, illustration }: {
  project: HomeProject
  locale: Locale
  viewCase: string
  exploreAdmin: string
  publicDemo: string
  illustration: string
}) {
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const smoothX = useSpring(rotateX, { stiffness: 180, damping: 22 })
  const smoothY = useSpring(rotateY, { stiffness: 180, damping: 22 })
  const reduced = useReducedMotion()
  function tilt(event: MouseEvent<HTMLElement>) {
    if (reduced) return
    const rect = event.currentTarget.getBoundingClientRect()
    rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * 7)
    rotateX.set(((event.clientY - rect.top) / rect.height - 0.5) * -7)
  }
  const primaryHref = project.caseSlug ? caseStudyHref(locale, project.caseSlug) : project.href
  const primaryAction = project.caseSlug ? viewCase : project.action
  return (
    <m.article className={`project-card project-${project.color}`} style={{ rotateX: smoothX, rotateY: smoothY, transformPerspective: 1200 }}
      onMouseMove={tilt} onMouseLeave={() => { rotateX.set(0); rotateY.set(0) }}>
      <a className="project-primary-link" href={primaryHref}
        {...(!project.caseSlug ? { target: "_blank", rel: "noreferrer" } : {})}
        aria-label={`${primaryAction}: ${project.title}`}>
        <div className="project-meta"><span>{project.number}</span><span>{project.label}</span><ArrowUpRight /></div>
        <ProjectVisual color={project.color} preview={project.preview} publicDemo={publicDemo} illustration={illustration} />
        <div className="project-copy"><h3>{project.title}</h3><p>{project.description}</p><div className="project-copy-footer"><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><span className="project-action">{primaryAction} <ArrowUpRight /></span></div></div>
      </a>
      {project.adminHref && <a className="project-admin-link" href={project.adminHref} target="_blank" rel="noreferrer"><span><Layers3 /> {exploreAdmin}</span><ArrowUpRight /></a>}
    </m.article>
  )
}

function CursorGlow({ mouseX, mouseY }: { mouseX: MotionValue<number>; mouseY: MotionValue<number> }) {
  return <m.div className="cursor-glow" style={{ x: useSpring(mouseX, { stiffness: 55, damping: 18 }), y: useSpring(mouseY, { stiffness: 55, damping: 18 }) }} aria-hidden="true" />
}

export function Portfolio({ locale }: { locale: Locale }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [cvDialogOpen, setCvDialogOpen] = useState(false)
  const cvTriggerRef = useRef<HTMLElement | null>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeCv = useCallback(() => setCvDialogOpen(false), [])
  const content = homeCopy[locale]
  const cvHref = locale === "es" ? "/cv-andres-torres.pdf" : "/cv-andres-torres-en.pdf"
  const cvFilename = locale === "es" ? "Andres-Torres-CV.pdf" : "Andres-Torres-CV-EN.pdf"
  const mouseX = useMotionValue(-400)
  const mouseY = useMotionValue(-400)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 })

  function requestCvDownload(event: MouseEvent<HTMLAnchorElement>) {
    if (typeof HTMLDialogElement === "undefined" || !HTMLDialogElement.prototype.showModal ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    cvTriggerRef.current = event.currentTarget.closest(".mobile-menu") ? menuButtonRef.current : event.currentTarget
    setMenuOpen(false)
    setCvDialogOpen(true)
  }

  return (
    <MotionConfig reducedMotion="user">
    <LazyMotion features={domAnimation}>
      <div className="site-shell" data-locale={locale} onMouseMove={event => { mouseX.set(event.clientX - 250); mouseY.set(event.clientY - 250) }}>
        <DocumentLanguage locale={locale} />
        <m.div className="scroll-progress" style={{ scaleX }} />
        <CursorGlow mouseX={mouseX} mouseY={mouseY} /><div className="noise" aria-hidden="true" />

        <header className="topbar-wrap">
          <nav className="topbar" aria-label={content.nav.aria}>
            <a className="brand" href={homeSectionHref(locale, "inicio")} aria-label={content.nav.home}><span>AT</span><i /></a>
            <div className="nav-links"><a href="#sobre-mi">{content.nav.about}</a><a href="#proyectos">{content.nav.projects}</a><a href={cvHref} download={cvFilename} onClick={requestCvDownload}>{content.nav.cv}</a><a href="#contacto">{content.nav.contact}</a></div>
            <div className="topbar-actions">
              <a className="nav-status" href="#contacto"><i /> {content.nav.available}</a>
              <LanguageSwitcher locale={locale} label={content.languageLabel} />
              <ThemeToggle locale={locale} />
              <button type="button" ref={menuButtonRef} className="menu-button" onClick={() => setMenuOpen(open => !open)} aria-label={menuOpen ? content.nav.closeMenu : content.nav.openMenu} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
            </div>
          </nav>
          {menuOpen && <m.div className="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            {[[content.nav.about, "#sobre-mi"], [content.nav.projects, "#proyectos"], [content.hero.downloadCv, cvHref], [content.nav.contact, "#contacto"]].map(([label, href]) => <a key={href} href={href} download={href === cvHref ? cvFilename : undefined} onClick={event => href === cvHref ? requestCvDownload(event) : setMenuOpen(false)}>{label}<ArrowDownRight /></a>)}
          </m.div>}
        </header>

        <CvDownloadDialog open={cvDialogOpen} copy={content.cvDownload} href={cvHref} filename={cvFilename} onClose={closeCv} returnFocusRef={cvTriggerRef} />

        <main>
          <section id="inicio" className="hero-section">
            <div className="hero-orb orb-one" aria-hidden="true" /><div className="hero-orb orb-two" aria-hidden="true" />
            <div className="hero-content">
              <div className="hero-kicker">
                <Sparkles /> {content.hero.kicker} <span>{content.hero.location}</span>
              </div>
              <h1 className="hero-title" aria-label={content.hero.aria}>
                <span>{content.hero.line1}</span>
                <span className="title-shift">{content.hero.line2} <i>{content.hero.emphasis}</i></span>
              </h1>
              <div className="hero-bottom">
                <div className="hero-intro"><span className="intro-line" /><p>{content.hero.introBefore} <strong>Andrés Torres</strong>, {content.hero.introAfter}</p></div>
                <div className="hero-actions">
                  <MagneticLink href="#proyectos" className="button button-primary">{content.hero.explore} <ArrowDownRight /></MagneticLink>
                  <MagneticLink href={cvHref} download={cvFilename} className="button button-ghost" onClick={requestCvDownload}>{content.hero.downloadCv} <span>↓</span></MagneticLink>
                </div>
              </div>
            </div>
            <div className="hero-sticker" aria-hidden="true"><MousePointer2 /><span>{content.hero.sticker[0]}<br />{content.hero.sticker[1]}</span></div>
          </section>

          <div className="ticker" aria-label={content.tickerAria}><div className="ticker-track">{[...stack, ...stack].map((item, index) => <span key={`${item}-${index}`}>{item}<Asterisk /></span>)}</div></div>

          <section id="sobre-mi" className="section about-section">
            <div className="section-heading"><span className="section-index">{content.about.eyebrow}</span><h2>{content.about.title} <em>{content.about.emphasis}</em></h2></div>
            <div className="about-grid">
              <article className="bento bento-story">
                <div className="bento-icon"><Braces /></div>
                <p className="large-copy">{content.about.large} <span>{content.about.largeEmphasis}</span></p>
                <div className="story-footer">
                  <div>
                    <p>{content.about.bio}</p>
                    <p className="story-client">{content.about.clientWork} <a href="https://vasalchile.cl/">VASAL SpA</a>.</p>
                  </div>
                  <span>ANDRÉS<br />TORRES</span>
                </div>
              </article>
              <article className="bento bento-code">
                <div className="code-top"><span>andres.ts</span><i /><i /><i /></div>
                <div className="code-lines" aria-hidden="true"><p><b>const</b> developer = &#123;</p><p>&nbsp;&nbsp;mindset: <i>&quot;{content.about.codeMindset}&quot;</i>,</p><p>&nbsp;&nbsp;focus: <i>&quot;{content.about.codeFocus}&quot;</i>,</p><p>&nbsp;&nbsp;detail: <i>true</i>,</p><p>&nbsp;&nbsp;learning: <i>&quot;{content.about.codeLearning}&quot;</i></p><p>&#125;</p></div>
                <div className="code-status"><i /> {content.about.codeStatus}</div>
              </article>
              <article className="bento bento-skill skill-yellow"><Layers3 /><div><span>{content.about.skills[0].number}</span><h3>{content.about.skills[0].title}</h3><p>{content.about.skills[0].description}</p></div></article>
              <article className="bento bento-skill skill-pink"><Sparkles /><div><span>{content.about.skills[1].number}</span><h3>{content.about.skills[1].title}</h3><p>{content.about.skills[1].description}</p></div></article>
              <article className="bento bento-skill skill-blue"><Zap /><div><span>{content.about.skills[2].number}</span><h3>{content.about.skills[2].title}</h3><p>{content.about.skills[2].description}</p></div></article>
            </div>
          </section>

          <section id="proyectos" className="section projects-section">
            <div className="section-heading projects-heading"><span className="section-index">{content.work.eyebrow}</span><h2>{content.work.title}<br /><em>{content.work.emphasis}</em></h2><a href="https://github.com/sdraen" target="_blank" rel="noreferrer">{content.work.github} <ArrowUpRight /></a></div>
            <div className="projects-grid">{content.work.projects.map(project => <ProjectCard key={project.title} project={project} locale={locale} viewCase={content.work.viewCase} exploreAdmin={content.work.exploreAdmin} publicDemo={content.work.publicDemo} illustration={content.work.illustration} />)}</div>
          </section>

          <section className="section process-section">
            <div className="section-heading"><span className="section-index">{content.process.eyebrow}</span><h2>{content.process.title}<br />{content.process.connector} <em>{content.process.emphasis}</em></h2></div>
            <div className="process-list">{content.process.items.map(item => <article key={item.title}><span>{item.number}</span><h3>{item.title}</h3><p>{item.description}</p><i>{item.label}</i><ArrowUpRight /></article>)}</div>
          </section>

          <section id="contacto" className="contact-section">
            <div className="contact-orbit orbit-a" aria-hidden="true" /><div className="contact-orbit orbit-b" aria-hidden="true" />
            <div className="contact-inner contact-layout">
              <div className="contact-copy">
                <span className="contact-kicker"><i /> {content.contact.kicker}</span>
                <h2>{content.contact.title}<br /><em>{content.contact.emphasis}</em></h2>
                <p>{content.contact.body}</p>
                <a className="contact-email" href="mailto:andrestorresdev@gmail.com"><Mail /> {content.contact.email}</a>
              </div>
              <ContactForm copy={content.contact.form} />
            </div>
            <div className="contact-footer"><span><MapPin /> {content.contact.location}</span><span>© {new Date().getFullYear()} Andrés Torres</span><div><a href="https://github.com/sdraen" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a><a href="https://www.linkedin.com/in/andr%C3%A9s-felipe-torres-castro-016587327/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a><a href="mailto:andrestorresdev@gmail.com" aria-label="Email"><Mail /></a></div></div>
          </section>
        </main>
      </div>
    </LazyMotion>
    </MotionConfig>
  )
}
