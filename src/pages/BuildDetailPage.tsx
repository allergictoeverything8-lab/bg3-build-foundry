import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Check,
  Plus,
  ExternalLink,
  X,
  Sparkles,
  ShieldAlert,
  Users,
  FlaskConical,
  Swords,
} from 'lucide-react'
import { BUILDS, BUILD_BY_ID, TIER_META } from '../data/builds'
import { ACT_TIMELINE, FINITE_RESOURCES } from '../data/resources'
import { BUILD_VERDICTS } from '../data/methodology'
import { getGimmickLoadout } from '../data/gimmicks'
import { getMetaStatus, META_AUDIT } from '../data/meta'
import { analyzeParty } from '../lib/party'
import { useParty } from '../store/PartyContext'
import type { Act } from '../types'
import TierBadge from '../components/TierBadge'
import RatingBar from '../components/RatingBar'
import BuildCard from '../components/BuildCard'

const ACT_LABEL: Record<Act, string> = {
  1: 'Act 1',
  2: 'Act 2',
  3: 'Act 3',
}

export default function BuildDetailPage() {
  const { id } = useParams<{ id: string }>()
  const build = id ? BUILD_BY_ID[id] : undefined
  const { isInParty, toggleBuild, partyIds, partyBuilds } = useParty()

  const bestTeammates = useMemo(() => {
    if (!build) return []
    return BUILDS.filter((other) => other.id !== build.id)
      .map((other) => {
        const result = analyzeParty([build, other])
        return {
          build: other,
          score: result.synergyScore,
          combos: result.synergies.length,
        }
      })
      .sort((a, b) => b.score - a.score || b.combos - a.combos)
      .slice(0, 3)
  }, [build])

  const partySynergies = useMemo(() => {
    if (!build || !partyBuilds.some((b) => b.id === build.id)) return []
    return analyzeParty(partyBuilds).synergies.filter((s) => s.builds.includes(build.id))
  }, [build, partyBuilds])

  if (!build) {
    return (
      <div className="card p-10 text-center">
        <h1 className="font-display text-2xl text-parchment-100">Build not found</h1>
        <Link to="/builds" className="mt-4 inline-block text-gold-400 hover:text-gold-300">
          ← Back to the library
        </Link>
      </div>
    )
  }

  const inParty = isInParty(build.id)
  const partyFull = partyIds.length >= 4 && !inParty
  const tierMeta = TIER_META[build.tier]
  const verdict = BUILD_VERDICTS[build.id]
  const gimmickLoadout = getGimmickLoadout(build.id)
  const metaStatus = getMetaStatus(build.id)
  const metaAudit = META_AUDIT[build.id]

  return (
    <div className="space-y-10">
      <div>
        <Link
          to="/builds"
          className="mb-5 inline-flex items-center gap-1.5 text-sm text-parchment-400 hover:text-gold-300"
        >
          <ArrowLeft size={15} /> Back to library
        </Link>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-start gap-4">
            <TierBadge tier={build.tier} size="lg" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-3xl font-bold text-parchment-100 md:text-4xl">
                  {build.name}
                </h1>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                    metaStatus === 'Core meta'
                      ? 'border-gold-500/50 bg-gold-500/10 text-gold-300'
                      : metaStatus === 'Viable'
                        ? 'border-sky-400/40 bg-sky-500/10 text-sky-300'
                        : metaStatus === 'Off-meta'
                          ? 'border-parchment-400/25 bg-parchment-400/5 text-parchment-400'
                          : 'border-arcane-400/50 bg-arcane-500/10 text-arcane-400'
                  }`}
                >
                  {metaStatus}
                </span>
              </div>
              <p className="mt-1 font-medium text-gold-400">{build.split}</p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-parchment-400 md:text-base">
                {build.tagline}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <button
              type="button"
              onClick={() => toggleBuild(build.id)}
              disabled={partyFull}
              className={`btn ${inParty ? '' : 'btn-primary'} disabled:cursor-not-allowed disabled:opacity-40`}
            >
              {inParty ? <Check size={16} /> : <Plus size={16} />}
              {inParty ? 'In party' : partyFull ? 'Party full' : 'Add to party'}
            </button>
            <Link to="/party" className="btn">
              <Users size={16} /> Party Forge
            </Link>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-2">
          <h2 className="label mb-4">Build snapshot</h2>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm md:grid-cols-3">
            {[
              { label: 'Classes', value: build.classes.map((c) => `${c.className} ${c.levels}`).join(' / ') },
              { label: 'Subclasses', value: build.classes.map((c) => c.subclass).filter(Boolean).join(' / ') },
              { label: 'Race', value: build.race.join(', ') },
              { label: 'Background', value: build.background ?? 'Any' },
              { label: 'Companion', value: build.companion ?? 'Any' },
              { label: 'Difficulty', value: build.difficulty },
              { label: 'Primary stat', value: build.primaryAbility },
              { label: 'Secondary stat', value: build.secondaryAbility ?? '—' },
              { label: 'Damage', value: build.damageType },
            ].map((item) => (
              <div key={item.label}>
                <dt className="text-xs text-parchment-400">{item.label}</dt>
                <dd className="mt-0.5 font-medium text-parchment-100">{item.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {build.roles.map((role) => (
              <span key={role} className="chip">
                {role}
              </span>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h2 className="label mb-4">Power profile</h2>
          <div className="space-y-3">
            <RatingBar label="Damage" value={build.ratings.damage} color="blood" />
            <RatingBar label="Survivability" value={build.ratings.survivability} color="sky" />
            <RatingBar label="Party utility" value={build.ratings.utility} color="arcane" />
            <RatingBar label="Early game (1–4)" value={build.ratings.earlyGame} color="gold" />
          </div>
          <p className="mt-4 border-t border-gold-700/20 pt-3 text-xs text-parchment-400">
            {tierMeta.label} · Power score {build.power}/100
          </p>
        </div>
      </div>

      {verdict && (
        <div className="card border-gold-500/35 bg-gold-500/[0.03] p-6">
          <div className="flex items-start gap-3">
            <Sparkles size={19} className="mt-0.5 shrink-0 text-gold-400" />
            <div>
              <h2 className="label mb-1">Our verdict</h2>
              <p className="text-sm leading-relaxed text-parchment-200">{verdict}</p>
              <Link
                to="/methodology"
                className="mt-2 inline-block text-xs font-medium text-gold-400 hover:text-gold-300"
              >
                How the grades are decided →
              </Link>
            </div>
          </div>
        </div>
      )}

      {metaAudit && (
        <section className="card p-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="label mb-1">Meta check</p>
              <h2 className="section-title">{metaStatus}</h2>
            </div>
            <span className="text-xs text-parchment-400">
              Based on published Patch 8 builds and community discussion
            </span>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-gold-700/20 bg-ink-900 p-4">
              <p className="label mb-1">Optimized split / variant</p>
              <p className="text-sm leading-relaxed text-parchment-200">
                {metaAudit.optimizedSplit}
              </p>
            </div>
            <div className="rounded-lg border border-gold-700/20 bg-ink-900 p-4">
              <p className="label mb-1">Research note</p>
              <p className="text-sm leading-relaxed text-parchment-300">{metaAudit.note}</p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {metaAudit.sources.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-gold-500 hover:text-gold-300"
              >
                {source.label} <ExternalLink size={11} />
              </a>
            ))}
          </div>
        </section>
      )}

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="section-title mb-4">Why it works</h2>
          <p className="text-sm leading-relaxed text-parchment-300">{build.overview}</p>
          <ul className="mt-5 space-y-3">
            {build.mechanics.map((mechanic, index) => (
              <li key={index} className="flex gap-3 text-sm leading-relaxed text-parchment-400">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                {mechanic}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="label mb-4">Point buy (before racial)</h2>
            <div className="grid grid-cols-3 gap-3">
              {(['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'] as const).map((ability) => (
                <div
                  key={ability}
                  className={`rounded-lg border p-3 text-center ${
                    ability === build.primaryAbility
                      ? 'border-gold-500/50 bg-gold-500/10'
                      : 'border-gold-700/20 bg-ink-900'
                  }`}
                >
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-parchment-400">
                    {ability}
                  </p>
                  <p className="font-display text-2xl font-bold text-parchment-100">
                    {build.pointBuy[ability]}
                  </p>
                  {ability === build.primaryAbility && (
                    <p className="text-[10px] text-gold-400">Primary</p>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-1.5 text-xs text-parchment-400">
              {build.feats.map((feat) => (
                <p key={feat} className="flex gap-2">
                  <Swords size={13} className="mt-0.5 shrink-0 text-gold-600" /> {feat}
                </p>
              ))}
              {build.dailyStatOverrides?.map((override) => (
                <p key={override.ability} className="flex gap-2 text-sky-300">
                  <Swords size={13} className="mt-0.5 shrink-0 text-sky-400" />
                  Daily: {override.ability} set to {override.value} by {override.source}
                </p>
              ))}
            </div>
          </div>

          <div className="card p-6">
            <h2 className="label mb-4">Key combos</h2>
            <div className="space-y-4">
              {build.combos.map((combo) => (
                <div key={combo.name}>
                  <h3 className="font-display text-sm font-semibold text-gold-300">{combo.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-parchment-400">
                    {combo.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="card overflow-hidden">
        <div className="border-b border-gold-700/20 px-6 py-5">
          <p className="label mb-1">Level 1–12</p>
          <h2 className="section-title">Exact leveling order</h2>
        </div>
        <div className="divide-y divide-gold-700/10">
          {build.leveling.map((step) => (
            <div
              key={step.level}
              className="grid gap-3 px-6 py-4 md:grid-cols-[70px_210px_1fr] md:items-start"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-md border border-gold-700/40 bg-ink-800 font-display text-sm font-bold text-gold-300">
                  {step.level}
                </span>
              </div>
              <p className="text-sm font-semibold text-parchment-100">{step.title}</p>
              <div>
                <div className="flex flex-wrap gap-1.5">
                  {step.picks.map((pick) => (
                    <span key={pick} className="chip">
                      {pick}
                    </span>
                  ))}
                </div>
                {step.note && (
                  <p className="mt-2 text-xs leading-relaxed text-parchment-400">{step.note}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="card p-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label mb-1">Before the build comes online</p>
            <h2 className="section-title">Early game plan (levels 1–4)</h2>
          </div>
          <span className="chip">Early-game rating: {build.ratings.earlyGame}/100</span>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-parchment-300">{build.earlyGame.summary}</p>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div>
            <h3 className="label mb-3">What to actually do</h3>
            <ul className="space-y-3">
              {build.earlyGame.tips.map((tip, index) => (
                <li key={index} className="flex gap-3 text-sm leading-relaxed text-parchment-400">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-500/15 text-[10px] font-bold text-gold-400">
                    {index + 1}
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="label mb-3">Power spikes</h3>
            <div className="space-y-2">
              {build.earlyGame.powerSpikes.map((spike) => (
                <div
                  key={spike.level}
                  className="flex items-start gap-3 rounded-lg border border-gold-700/20 bg-ink-900 p-3"
                >
                  <span className="shrink-0 rounded-md bg-gold-500/15 px-2 py-1 font-display text-xs font-bold text-gold-300">
                    L{spike.level}
                  </span>
                  <p className="text-sm leading-relaxed text-parchment-400">{spike.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5">
          <p className="label mb-1">Story availability</p>
          <h2 className="section-title">Gear by act</h2>
          <p className="mt-2 max-w-3xl text-sm text-parchment-400">
            Items are grouped by when they become available, not by how good they are in the
            abstract. The Act 1 section is what actually keeps the build alive.
          </p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {([1, 2, 3] as Act[]).map((act) => {
            const items = build.gear.filter((item) => item.act === act)
            if (items.length === 0) return null
            return (
              <div key={act} className="card p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold text-gold-300">
                    {ACT_LABEL[act]}
                  </h3>
                  <span className="text-[11px] text-parchment-400">
                    {ACT_TIMELINE[act - 1].levels}
                  </span>
                </div>
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={`${item.name}-${item.slot}`} className="border-l-2 border-gold-700/30 pl-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-parchment-100">{item.name}</span>
                        <span className="chip">{item.slot}</span>
                        {item.optional && (
                          <span className="text-[10px] uppercase tracking-wide text-parchment-400">
                            Optional
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-gold-500/90">{item.source}</p>
                      {item.note && (
                        <p className="mt-1 text-xs leading-relaxed text-parchment-400">{item.note}</p>
                      )}
                      {item.alternatives && (
                        <p className="mt-1 text-[11px] text-parchment-400/80">
                          Alternatives: {item.alternatives.join(', ')}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="section-title mb-4 flex items-center gap-2">
            <Users size={20} className="text-gold-500" /> Party fit
          </h2>
          <div className="space-y-4">
            <div>
              <p className="label mb-2">Provides to the party</p>
              {build.provides.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {build.provides.map((item) => (
                    <span key={item} className="chip text-gold-300">
                      {item}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-parchment-400">
                  No unique party-wide auras — its contribution is personal damage and control.
                </p>
              )}
            </div>
            <div>
              <p className="label mb-2">Wants from teammates</p>
              <div className="flex flex-wrap gap-1.5">
                {build.wants.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            {partySynergies.length > 0 && (
              <div className="rounded-lg border border-gold-500/30 bg-gold-500/5 p-3">
                <p className="label mb-2">With your current party</p>
                <ul className="space-y-2">
                  {partySynergies.map((synergy) => {
                    const partnerId = synergy.builds.find((b) => b !== build.id)
                    const partner = partnerId ? BUILD_BY_ID[partnerId] : undefined
                    return (
                      <li key={`${synergy.rule.id}-${partnerId}`} className="text-sm text-parchment-300">
                        <span className="font-semibold text-gold-300">{synergy.rule.title}</span>
                        {partner && <span className="text-parchment-400"> · with {partner.name}</span>}
                        <p className="mt-1 text-xs leading-relaxed text-parchment-400">
                          {synergy.rule.mechanics}
                        </p>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="card p-6">
          <h2 className="section-title mb-4">Best teammates for this build</h2>
          <p className="mb-4 text-sm text-parchment-400">
            Pairwise score using the same role-coverage and synergy rules as the Party Forge.
          </p>
          <div className="space-y-3">
            {bestTeammates.map(({ build: teammate, score, combos }) => (
              <Link
                key={teammate.id}
                to={`/builds/${teammate.id}`}
                className="flex items-center gap-3 rounded-lg border border-gold-700/20 bg-ink-900 p-3 transition-colors hover:border-gold-500/50"
              >
                <TierBadge tier={teammate.tier} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-parchment-100">
                    {teammate.name}
                  </p>
                  <p className="text-xs text-parchment-400">
                    {combos} synergy combo{combos === 1 ? '' : 's'} detected
                  </p>
                </div>
                <span className="font-display text-lg font-bold text-gold-300">{score}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="card p-6">
        <div className="flex items-center gap-2">
          <FlaskConical size={20} className="text-gold-500" />
          <h2 className="section-title">Finite resource fit</h2>
        </div>
        <p className="mt-2 max-w-3xl text-sm text-parchment-400">
          How much this build wants each one-per-playthrough stat boost. The Party Forge resolves
          the actual assignment when four builds are competing for the same resource.
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {FINITE_RESOURCES.map((resource) => {
            const fit = build.resourceFit[resource.id]
            return (
              <div key={resource.id} className="rounded-lg border border-gold-700/20 bg-ink-900 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-semibold text-parchment-100">
                    {resource.name}
                  </h3>
                  <span className="text-xs font-semibold text-gold-400">
                    {fit.ability ?? build.primaryAbility}
                  </span>
                </div>
                <div className="mt-2 flex gap-1">
                  {[1, 2, 3, 4, 5].map((pip) => (
                    <span
                      key={pip}
                      className={`h-1.5 flex-1 rounded-full ${
                        pip <= fit.value ? 'bg-gold-500' : 'bg-ink-700'
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-parchment-400">{fit.why}</p>
              </div>
            )
          })}
        </div>
      </section>

      {gimmickLoadout.length > 0 && (
        <section className="card p-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-2">
              <FlaskConical size={20} className="text-gold-500" />
              <h2 className="section-title">Gimmick loadout</h2>
            </div>
            <Link to="/gimmicks" className="text-sm font-medium text-gold-400 hover:text-gold-300">
              Open Gimmick Lab →
            </Link>
          </div>
          <p className="mt-2 max-w-3xl text-sm text-parchment-400">
            One primary elixir per character. Potions, arrows, scrolls and items can be used
            alongside it; alternative elixirs are listed for different fights.
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {gimmickLoadout.map((entry) => (
              <div
                key={`${entry.gimmickId}-${entry.slot}`}
                className="rounded-lg border border-gold-700/20 bg-ink-900 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="chip">{entry.slot}</span>
                  <span className="text-[11px] text-parchment-400">
                    Act {entry.gimmick.act}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-sm font-semibold text-parchment-100">
                  {entry.gimmick.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-gold-400">{entry.gimmick.effect}</p>
                <p className="mt-2 text-sm leading-relaxed text-parchment-300">{entry.note}</p>
                <p className="mt-2 text-xs leading-relaxed text-parchment-400">
                  <span className="label">Cost: </span>
                  {entry.gimmick.actionCost}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-parchment-400">
                  <span className="label">Rules: </span>
                  {entry.gimmick.mechanics}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-parchment-400">
                  {entry.gimmick.minMax}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="grid gap-6 md:grid-cols-2">
        <div className="card border-emerald-700/30 p-6">
          <h2 className="label mb-4 text-emerald-400">Strengths</h2>
          <ul className="space-y-3">
            {build.pros.map((pro) => (
              <li key={pro} className="flex gap-2 text-sm leading-relaxed text-parchment-300">
                <Check size={16} className="mt-0.5 shrink-0 text-emerald-500" /> {pro}
              </li>
            ))}
          </ul>
        </div>
        <div className="card border-blood-500/30 p-6">
          <h2 className="label mb-4 text-blood-500">Weaknesses</h2>
          <ul className="space-y-3">
            {build.cons.map((con) => (
              <li key={con} className="flex gap-2 text-sm leading-relaxed text-parchment-300">
                <X size={16} className="mt-0.5 shrink-0 text-blood-500" /> {con}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {build.sources && build.sources.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 text-xs text-parchment-400">
          <span className="label">Reference points</span>
          {build.sources.map((source) => (
            <a
              key={source.url}
              href={source.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-gold-500 hover:text-gold-300"
            >
              {source.label} <ExternalLink size={11} />
            </a>
          ))}
        </div>
      )}

      <div className="flex items-start gap-3 rounded-xl border border-arcane-400/20 bg-arcane-500/5 p-5 text-sm text-parchment-400">
        <ShieldAlert size={18} className="mt-0.5 shrink-0 text-arcane-400" />
        <p>
          Patch 8 mechanics can change with balance hotfixes. If a spell, item or subclass
          interaction differs in your version, use the Party Forge to re-check the synergy rather
          than following the page blindly.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {BUILDS.filter((other) => other.id !== build.id)
          .slice(0, 4)
          .map((other) => (
            <BuildCard key={other.id} build={other} compact />
          ))}
      </div>
    </div>
  )
}
