import { motion } from 'framer-motion'
import { caseStudies, personalProjects, type CaseStudy, type PersonalProject } from '../data/content'
import { Badge, Section } from './Section'

function Architecture({ steps }: { steps: CaseStudy['architecture'] }) {
  return (
    <div
      className="flex flex-col items-stretch gap-2 rounded-xl border border-line bg-ink/60 p-3 sm:p-4 md:flex-row md:items-center"
      role="img"
      aria-label={`Architecture: ${steps.map((s) => s.label).join(' to ')}`}
    >
      {steps.map((s, i) => (
        <div key={s.label} className="flex flex-1 flex-col items-stretch gap-2 md:flex-row md:items-center">
          <div className="flex-1 rounded-lg border border-line bg-panel-2 px-3 py-2.5">
            <p className="font-mono text-xs text-fg">{s.label}</p>
            {s.sub && <p className="mt-0.5 text-[11px] text-muted">{s.sub}</p>}
          </div>
          {i < steps.length - 1 && (
            <svg viewBox="0 0 40 12" className="mx-auto h-3 w-10 shrink-0 rotate-90 md:rotate-0" aria-hidden="true">
              <line x1="0" y1="6" x2="34" y2="6" stroke="#5eead4" strokeWidth="1.5" className="flow-line" />
              <path d="M30 2 L38 6 L30 10" fill="none" stroke="#818cf8" strokeWidth="1.5" />
            </svg>
          )}
        </div>
      ))}
    </div>
  )
}

function CaseStudyCard({ c, index }: { c: CaseStudy; index: number }) {
  return (
    <motion.article
      id={c.id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55 }}
      className="glass scroll-mt-24 overflow-hidden rounded-2xl"
    >
      <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_220px] lg:gap-10">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
            <span className="text-teal">
              {String(index + 1).padStart(2, '0')} · {c.client}
            </span>
            <span className="text-muted">{c.period}</span>
          </div>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{c.name}</h3>
          <p className="mt-1 text-sm text-muted">{c.tag}</p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-fg/85 sm:text-base">{c.summary}</p>
        </div>
        <div className="flex flex-row items-center gap-4 rounded-xl border border-line bg-panel-2/70 p-4 lg:flex-col lg:items-start lg:justify-center lg:p-5">
          <p className="font-display text-2xl font-semibold tracking-tight text-gradient sm:text-3xl">{c.highlight.value}</p>
          <p className="text-xs leading-snug text-muted">{c.highlight.label}</p>
        </div>
      </div>

      <div className="px-6 sm:px-8">
        <Architecture steps={c.architecture} />
      </div>

      <div className="p-6 sm:p-8">
        <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">What I did</h4>
        <ul className="mt-4 grid gap-x-10 gap-y-5 md:grid-cols-2">
          {c.work.map((w) => (
            <li key={w.lead} className="text-sm leading-relaxed">
              <p className="font-medium text-fg">{w.lead}</p>
              <p className="mt-1 text-muted">{w.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-2 border-t border-line pt-6" aria-label="Technologies used">
          {c.stack.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>
      </div>
    </motion.article>
  )
}


function ProjectCard({ p }: { p: PersonalProject }) {
  const linkClass =
    'inline-flex items-center gap-2 rounded-lg border border-line bg-panel-2 px-4 py-2 text-sm font-medium text-fg transition hover:border-teal hover:text-teal'
  return (
    <motion.article
      id={p.id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55 }}
      className="glass scroll-mt-24 overflow-hidden rounded-2xl"
    >
      <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_220px] lg:gap-10">
        <div className="min-w-0">
          <div className="font-mono text-xs text-teal">Personal project</div>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{p.name}</h3>
          <p className="mt-1 text-sm text-muted">{p.tag}</p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-fg/85 sm:text-base">{p.summary}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={p.liveUrl} className={linkClass}>
              Live dashboard
            </a>
            <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Code on GitHub
            </a>
          </div>
        </div>
        <div className="flex flex-row items-center gap-4 rounded-xl border border-line bg-panel-2/70 p-4 lg:flex-col lg:items-start lg:justify-center lg:p-5">
          <p className="font-display text-2xl font-semibold tracking-tight text-gradient sm:text-3xl">{p.highlight.value}</p>
          <p className="text-xs leading-snug text-muted">{p.highlight.label}</p>
        </div>
      </div>

      <div className="px-6 sm:px-8">
        <Architecture steps={p.architecture} />
      </div>

      <div className="p-6 sm:p-8">
        <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">What it shows</h4>
        <ul className="mt-4 grid gap-x-10 gap-y-5 md:grid-cols-2">
          {p.points.map((w) => (
            <li key={w.lead} className="text-sm leading-relaxed">
              <p className="font-medium text-fg">{w.lead}</p>
              <p className="mt-1 text-muted">{w.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-2 border-t border-line pt-6" aria-label="Technologies used">
          {p.stack.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export function WorkSection() {
  return (
    <Section
      id="work"
      eyebrow="Featured work"
      title="Production platforms I work on"
      intro="Two client engagements at LTIMindtree. Client details are kept general to respect confidentiality."
    >
      <div className="space-y-8">
        {caseStudies.map((c, i) => (
          <CaseStudyCard key={c.id} c={c} index={i} />
        ))}
      </div>
      <h3 className="mb-4 mt-14 font-mono text-xs uppercase tracking-[0.16em] text-teal">Personal project</h3>
      <div className="space-y-8">
        {personalProjects.map((p) => (
          <ProjectCard key={p.id} p={p} />
        ))}
      </div>
    </Section>
  )
}
