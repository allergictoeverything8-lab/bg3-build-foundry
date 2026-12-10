import { Link } from 'react-router-dom'
import { ExternalLink, FlaskConical, Scale, ShieldAlert, CheckCheck } from 'lucide-react'
import {
  BUILD_VERDICTS,
  CONSENSUS_SOURCES,
  DIVERGENCE_NOTES,
  GRADE_CRITERIA,
  GRADE_THRESHOLDS,
  MECHANICS_AUDIT,
  METHODOLOGY_LIMITATIONS,
  PARTY_SCORE_MODEL,
} from '../data/methodology'
import { META_AUDIT_NOTE } from '../data/meta'
import { BUILD_BY_ID, TIER_META } from '../data/builds'
import type { Tier } from '../types'
import PageHeader from '../components/PageHeader'
import TierBadge from '../components/TierBadge'

export default function MethodologyPage() {
  const totalWeight = GRADE_CRITERIA.reduce((sum, c) => sum + c.weight, 0)
  return (
    <div>
      <PageHeader
        eyebrow="Methodology"
        title="How the letter grades were decided"
        description="The app is a synthesis, not a mirror of Gamestegy or any single Reddit thread. Sources were used as evidence, then re-graded against one rubric for a four-character, full-playthrough party."
        actions={
          <Link to="/tiers" className="btn">
            <Scale size={16} /> Back to rankings
          </Link>
        }
      />

      <section className="mb-12">
        <div className="mb-5 flex items-center gap-2">
          <Scale size={20} className="text-gold-500" />
          <h2 className="section-title">The rubric</h2>
        </div>
        <div className="mb-6 rounded-xl border border-gold-500/30 bg-gold-500/5 p-5">
          <p className="label mb-1">Meta audit</p>
          <p className="text-sm leading-relaxed text-parchment-300">{META_AUDIT_NOTE}</p>
          <Link
            to="/builds"
            className="mt-3 inline-block text-sm font-medium text-gold-400 hover:text-gold-300"
          >
            Filter the library by meta status →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {GRADE_CRITERIA.map((criterion) => (
            <div key={criterion.name} className="card flex flex-col p-5">
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl font-bold text-gold-500">
                  {criterion.weight}%
                </span>
                <span className="text-[10px] uppercase tracking-widest text-parchment-400">
                  weight
                </span>
              </div>
              <h3 className="mt-3 font-display text-base font-semibold text-parchment-100">
                {criterion.name}
              </h3>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-parchment-400">
                {criterion.description}
              </p>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-ink-700">
                <div
                  className="h-full rounded-full bg-gold-500"
                  style={{ width: `${(criterion.weight / totalWeight) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-4">
          {GRADE_THRESHOLDS.map((grade) => (
            <div
              key={grade.tier}
              className={`rounded-lg border p-4 ${TIER_META[grade.tier as Tier].ring}`}
            >
              <p className={`font-display font-semibold ${TIER_META[grade.tier as Tier].color}`}>
                {grade.tier} · {grade.range}
              </p>
              <p className="mt-1 text-xs text-parchment-400">{grade.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <div className="mb-5">
          <p className="label mb-1">Party Forge scoring</p>
          <h2 className="section-title">Clear efficiency, not a tank checklist</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-parchment-400">
            A party does not need a dedicated frontline, healer, face or support to score well.
            Burst parties can delete encounters before those roles matter. The score is an
            explainable planning heuristic, not a win-rate prediction or a claim that tanking is
            never useful.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {PARTY_SCORE_MODEL.map((part) => (
            <div key={part.name} className="card p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-base font-semibold text-parchment-100">
                  {part.name}
                </h3>
                <span className="font-display text-xl font-bold text-gold-400">
                  {part.max > 0 ? `+${part.max}` : part.max}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-parchment-400">
                {part.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <div className="mb-5">
          <p className="label mb-1">Where I disagree</p>
          <h2 className="section-title">Divergences from popular consensus</h2>
          <p className="mt-2 max-w-3xl text-sm text-parchment-400">
            These are the places where I looked at the same builds as other tier lists and came
            to a different grade. Agreement is documented on each build’s detail page; the
            disagreements are here because they are the useful part.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {DIVERGENCE_NOTES.map((note) => {
            const build = BUILD_BY_ID[note.buildId]
            if (!build) return null
            return (
              <div key={note.buildId} className="card p-6">
                <div className="flex items-center gap-3">
                  <TierBadge tier={build.tier} size="sm" />
                  <Link
                    to={`/builds/${build.id}`}
                    className="font-display text-lg font-semibold text-parchment-100 hover:text-gold-300"
                  >
                    {build.name}
                  </Link>
                </div>
                <div className="mt-4 space-y-3 text-sm">
                  <p className="text-parchment-400">
                    <span className="font-semibold text-parchment-200">Common take: </span>
                    {note.consensus}
                  </p>
                  <p className="text-parchment-300">
                    <span className="font-semibold text-gold-300">My grade: </span>
                    {note.ourGrade}
                  </p>
                  <p className="leading-relaxed text-parchment-400">{note.reasoning}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="mb-12">
        <div className="mb-5">
          <p className="label mb-1">Rules accuracy</p>
          <h2 className="section-title">Mechanics audit</h2>
          <p className="mt-2 max-w-3xl text-sm text-parchment-400">
            These are the places where the app was corrected after checking the actual BG3
            rules. Every synergy card now carries its exact action cost, prerequisites and
            limits; the entries below are the ones that most often get hand-waved.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {MECHANICS_AUDIT.map((note) => (
            <div key={note.title} className="card p-5">
              <h3 className="font-display text-base font-semibold text-gold-300">{note.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-parchment-300">{note.rule}</p>
              <a
                href={note.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block text-xs font-medium text-gold-500 hover:text-gold-300"
              >
                Rules reference ↗
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <div className="mb-5">
          <p className="label mb-1">Evidence base</p>
          <h2 className="section-title">Sources used — and what each one is good for</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {CONSENSUS_SOURCES.map((source) => (
            <a
              key={source.url}
              href={source.url}
              target="_blank"
              rel="noreferrer"
              className="card card-hover block p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-base font-semibold text-parchment-100">
                  {source.label}
                </h3>
                <ExternalLink size={14} className="shrink-0 text-gold-500" />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-parchment-400">
                {source.whatItAdds}
              </p>
            </a>
          ))}
        </div>
      </section>

      <section className="mb-12 grid gap-6 lg:grid-cols-2">
        <div className="card border-arcane-400/30 p-6">
          <div className="flex items-center gap-2">
            <FlaskConical size={20} className="text-arcane-400" />
            <h2 className="font-display text-xl font-semibold text-parchment-100">
              Original experimental builds
            </h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-parchment-400">
            These builds are custom or interpretation builds rather than transcriptions from a single
            guide. They are clearly marked Experimental everywhere they appear, and their grades
            are hypotheses rather than established community consensus.
          </p>
          <div className="mt-5 space-y-3">
            {['divination-wizard', 'twin-reaper', 'rimetender', 'storm-thief'].map((id) => {
              const build = BUILD_BY_ID[id]
              return (
                <Link
                  key={id}
                  to={`/builds/${id}`}
                  className="block rounded-lg border border-arcane-400/20 bg-ink-900 p-4 transition-colors hover:border-arcane-400/50"
                >
                  <p className="font-display font-semibold text-parchment-100">{build.name}</p>
                  <p className="text-xs text-gold-400">{build.split}</p>
                  <p className="mt-2 text-xs leading-relaxed text-parchment-400">
                    {BUILD_VERDICTS[id]}
                  </p>
                </Link>
              )
            })}
          </div>
        </div>

        <div className="card border-blood-500/30 p-6">
          <div className="flex items-center gap-2">
            <ShieldAlert size={20} className="text-blood-500" />
            <h2 className="font-display text-xl font-semibold text-parchment-100">
              Limitations & honesty
            </h2>
          </div>
          <ul className="mt-4 space-y-3">
            {METHODOLOGY_LIMITATIONS.map((limitation, index) => (
              <li key={index} className="flex gap-2 text-sm leading-relaxed text-parchment-300">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blood-500" />
                {limitation}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-start gap-2 rounded-lg border border-gold-700/20 bg-ink-900 p-3 text-xs leading-relaxed text-parchment-400">
            <CheckCheck size={15} className="mt-0.5 shrink-0 text-gold-500" />
            If you have a specific Reddit thread, video or combat log that contradicts a grade,
            treat it as new evidence. The build pages and Party Forge are structured data so the
            grades can be revised without rewriting the app.
          </div>
        </div>
      </section>
    </div>
  )
}
