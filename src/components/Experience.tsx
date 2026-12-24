import { motion } from 'framer-motion'
import { ArrowUpRight, Trophy } from 'lucide-react'
import { awards, experience } from '../data/content'
import { Section } from './Section'

export function ExperienceSection() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="glass rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-xl font-semibold sm:text-2xl">{experience.role}</h3>
              <p className="mt-1 text-sm text-muted">
                {experience.company} · {experience.location}
              </p>
            </div>
            <p className="rounded-full border border-line bg-panel-2 px-3 py-1 font-mono text-xs text-muted">
              {experience.period}
            </p>
          </div>

          <ol className="relative mt-7 space-y-6 border-l border-line pl-6">
            {experience.engagements.map((e) => (
              <li key={e.project} className="relative">
                <span
                  className="absolute -left-[29.5px] top-1.5 h-2.5 w-2.5 rounded-full bg-teal ring-4 ring-panel"
                  aria-hidden="true"
                />
                <a href={e.link} className="group block rounded-md">
                  <p className="font-mono text-xs text-teal">{e.client}</p>
                  <p className="mt-1 flex items-center gap-1 font-medium transition-colors group-hover:text-teal">
                    {e.project}
                    <ArrowUpRight size={14} className="opacity-60" aria-hidden="true" />
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-muted">{e.period}</p>
                </a>
              </li>
            ))}
          </ol>
        </motion.article>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.07 }}
          className="glass rounded-2xl p-6 sm:p-8"
        >
          <Trophy className="h-6 w-6 text-teal" aria-hidden="true" />
          <h3 className="mt-4 font-display text-xl font-semibold">Awards</h3>
          <ul className="mt-5 space-y-4">
            {awards.map((a) => (
              <li key={a.name} className="flex items-start justify-between gap-3">
                <span>
                  <span className="block font-medium">{a.name}</span>
                  <span className="text-sm text-muted">{a.issuer}</span>
                </span>
                <span className="shrink-0 rounded-md border border-line bg-panel-2 px-2 py-0.5 font-mono text-xs text-muted">
                  {a.year}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </Section>
  )
}
