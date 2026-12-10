import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { FlaskConical, Scale } from 'lucide-react'
import { BUILDS, TIER_META, TIER_ORDER } from '../data/builds'
import { GRADE_THRESHOLDS } from '../data/methodology'
import type { Tier } from '../types'
import PageHeader from '../components/PageHeader'
import TierBadge from '../components/TierBadge'
import BuildCard from '../components/BuildCard'

export default function TiersPage() {
  const [mode, setMode] = useState<'power' | 'early'>('power')

  const grouped = useMemo(() => {
    return TIER_ORDER.map((tier) => ({
      tier,
      builds: BUILDS.filter((b) => b.tier === tier).sort((a, b) =>
        mode === 'power' ? b.power - a.power : b.ratings.earlyGame - a.ratings.earlyGame,
      ),
    }))
  }, [mode])

  return (
    <div>
      <PageHeader
        eyebrow="Power rankings"
        title="Our tier list, not a copy of one"
        description="Grades synthesise build guides, Honour Mode party reports, Steam community testing and the in-game mechanics, weighted by our own rubric. Experimental builds are marked as hypotheses, not established facts."
        actions={
          <Link to="/methodology" className="btn btn-primary">
            <Scale size={16} /> How I grade
          </Link>
        }
      />

      <div className="mb-8 grid gap-4 md:grid-cols-4">
        {GRADE_THRESHOLDS.map((grade) => {
          const meta = TIER_META[grade.tier as Tier]
          return (
            <div key={grade.tier} className={`card p-4 ${meta.ring}`}>
              <div className="flex items-center gap-3">
                <TierBadge tier={grade.tier as Tier} size="sm" />
                <div>
                  <p className={`font-display font-semibold ${meta.color}`}>{grade.range}</p>
                  <p className="text-xs text-parchment-400">{grade.note}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mb-6 flex flex-col gap-3 rounded-xl border border-gold-700/20 bg-ink-900/70 p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-parchment-400">
          A high tier means the build is a strong individual pick. The{' '}
          <Link to="/party" className="text-gold-400 hover:text-gold-300">
            Party Forge
          </Link>{' '}
          measures whether four picks actually fit together.
        </p>
        <div className="flex shrink-0 rounded-lg border border-gold-700/30 p-1">
          <button
            type="button"
            onClick={() => setMode('power')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              mode === 'power' ? 'bg-gold-500/15 text-gold-300' : 'text-parchment-400'
            }`}
          >
            Full-run power
          </button>
          <button
            type="button"
            onClick={() => setMode('early')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              mode === 'early' ? 'bg-gold-500/15 text-gold-300' : 'text-parchment-400'
            }`}
          >
            Early game
          </button>
        </div>
      </div>

      <div className="space-y-10">
        {grouped.map(({ tier, builds }) => {
          const meta = TIER_META[tier]
          if (builds.length === 0) return null
          return (
            <section key={tier}>
              <div className="mb-4 flex items-center gap-4">
                <TierBadge tier={tier} size="lg" />
                <div>
                  <h2 className={`font-display text-2xl font-semibold ${meta.color}`}>
                    {meta.label}
                  </h2>
                  <p className="text-sm text-parchment-400">{meta.description}</p>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {builds.map((build) => (
                  <BuildCard key={build.id} build={build} />
                ))}
              </div>
            </section>
          )
        })}
      </div>

      <div className="mt-12 flex items-start gap-3 rounded-xl border border-arcane-400/20 bg-arcane-500/5 p-6">
        <FlaskConical size={20} className="mt-0.5 shrink-0 text-arcane-400" />
        <div>
          <h2 className="font-display text-lg font-semibold text-parchment-100">
            Experimental builds are not hidden recommendations
          </h2>
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-parchment-400">
            The Divination Controller, Twin Reaper, Rimetender and Storm Thief are experimental
            builds. Their grades are hypotheses, not established community consensus. The
            Rivington Rat has been corrected to a 12 Eldritch Knight archer after direct
            feedback; the earlier Thief/Cleric version was a misinterpretation. If the exact
            Reddit thread is supplied, its feats, gear and level choices can be matched. The
            Rimetender and Storm Thief are original Mage Hand/cold-weather theorycraft. The
            Rakish Duelist is a published, viable build; its level order has been updated to
            the community-recommended Rogue-first sequence. Test experimental builds on a save
            before committing a no-reload run, and respec at Withers if they underperform.
          </p>
        </div>
      </div>
    </div>
  )
}
