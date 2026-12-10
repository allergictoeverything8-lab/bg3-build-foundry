import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  Plus,
  Trash2,
  Users,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Wand2,
  FlaskConical,
  ArrowRight,
} from 'lucide-react'
import { BUILDS, BUILD_BY_ID, compareBuildsByRank } from '../data/builds'
import { FINITE_RESOURCES } from '../data/resources'
import { getGimmickLoadout } from '../data/gimmicks'
import { analyzeParty, PARTY_SCORE_WEIGHTS, PARTY_SIZE } from '../lib/party'
import { breakpointNote, formatModifier, projectedScore } from '../lib/stats'
import { useParty } from '../store/PartyContext'
import type { Ability } from '../types'
import PageHeader from '../components/PageHeader'
import TierBadge from '../components/TierBadge'

export default function PartyPage() {
  const {
    partyIds,
    partyBuilds,
    assignments,
    hirelingScout,
    setHirelingScout,
    addBuild,
    removeBuild,
    clearParty,
    setAssignment,
    clearAssignment,
    effectiveAssignment,
  } = useParty()

  const analysis = useMemo(
    () => analyzeParty(partyBuilds, { hirelingScout }),
    [partyBuilds, hirelingScout],
  )

  const scoreRows = useMemo(() => {
    const b = analysis.scoreBreakdown
    return [
      {
        label: 'Clear speed',
        detail: 'Top-three damage, build power, early-game tempo',
        value: b.offense + b.power + b.tempo,
        max:
          PARTY_SCORE_WEIGHTS.offense + PARTY_SCORE_WEIGHTS.power + PARTY_SCORE_WEIGHTS.tempo,
      },
      {
        label: 'Control & action economy',
        detail: 'Controllers, extra attacks, Action Surge, Haste, surprise',
        value: b.control + b.actionEconomy,
        max: PARTY_SCORE_WEIGHTS.control + PARTY_SCORE_WEIGHTS.actionEconomy,
      },
      {
        label: 'Combo setup',
        detail: 'Documented pairwise mechanics, not just role overlap',
        value: b.combos,
        max: PARTY_SCORE_WEIGHTS.combos,
      },
      {
        label: 'Consistency',
        detail: 'Average survivability, not a required healer/tank',
        value: b.consistency,
        max: PARTY_SCORE_WEIGHTS.consistency,
      },
      {
        label: 'Utility',
        detail: 'Average utility across the party',
        value: b.utility,
        max: PARTY_SCORE_WEIGHTS.utility,
      },
    ]
  }, [analysis])

  const rankedBuilds = useMemo(() => [...BUILDS].sort(compareBuildsByRank), [])

  const suggestions = useMemo(() => {
    if (partyBuilds.length === 0 || partyBuilds.length >= PARTY_SIZE) return []
    return BUILDS.filter((b) => !partyIds.includes(b.id))
      .map((candidate) => ({
        build: candidate,
        score: analyzeParty([...partyBuilds, candidate]).synergyScore,
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
  }, [partyBuilds, partyIds])

  const emptySlots = PARTY_SIZE - partyBuilds.length

  const resourceBoost = (buildId: string, ability: Ability): number => {
    let total = 0
    for (const resource of FINITE_RESOURCES) {
      const assignment = effectiveAssignment(resource.id)
      if (
        assignment &&
        assignment.buildId === buildId &&
        assignment.ability === ability &&
        resource.allowedAbilities.includes(ability)
      ) {
        total += resource.amount
      }
    }
    return total
  }

  return (
    <div>
      <PageHeader
        eyebrow="Party Forge"
        title="Four characters, one shared economy"
        description="Draft a party, measure encounter-clear efficiency, inspect real combo synergies, then decide who deserves Hag’s Hair, Everlasting Vigour and the Mirror of Loss."
        actions={
          partyBuilds.length > 0 ? (
            <button type="button" onClick={clearParty} className="btn">
              <Trash2 size={15} /> Clear party
            </button>
          ) : undefined
        }
      />

      <section className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: PARTY_SIZE }).map((_, index) => {
          const build = partyBuilds[index]
          if (!build) {
            return (
              <div
                key={index}
                className="flex min-h-[180px] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-gold-700/30 bg-ink-900/40 p-5 text-center"
              >
                <Plus size={22} className="text-gold-700" />
                <p className="text-sm text-parchment-400">Empty slot {index + 1}</p>
                <select
                  value=""
                  onChange={(e) => e.target.value && addBuild(e.target.value)}
                  className="w-full rounded-lg border border-gold-700/30 bg-ink-850 px-3 py-2 text-xs text-parchment-200 focus:border-gold-500/60 focus:outline-none"
                >
                  <option value="">Add a build…</option>
                  {rankedBuilds.filter((b) => !partyIds.includes(b.id)).map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.tier} · {b.power} · {b.name}
                    </option>
                  ))}
                </select>
              </div>
            )
          }

          return (
            <div key={build.id} className="card relative flex flex-col p-5">
              <button
                type="button"
                onClick={() => removeBuild(build.id)}
                className="absolute right-3 top-3 rounded-md p-1 text-parchment-400 transition-colors hover:bg-blood-500/15 hover:text-blood-500"
                title="Remove"
              >
                <XCircle size={17} />
              </button>
              <div className="flex items-start gap-3 pr-6">
                <TierBadge tier={build.tier} />
                <div className="min-w-0">
                  <Link
                    to={`/builds/${build.id}`}
                    className="block truncate font-display font-semibold text-parchment-100 hover:text-gold-300"
                  >
                    {build.name}
                  </Link>
                  <p className="mt-0.5 text-xs text-gold-500/90">{build.split}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {build.roles.slice(0, 3).map((role) => (
                  <span key={role} className="chip">
                    {role}
                  </span>
                ))}
              </div>
              <div className="mt-4 border-t border-gold-700/15 pt-3 text-xs text-parchment-400">
                {build.companion ?? 'Any character'} · {build.primaryAbility} primary
              </div>
            </div>
          )
        })}
      </section>

      {partyBuilds.length === 0 ? (
        <div className="card flex flex-col items-center p-12 text-center">
          <Users size={40} className="text-gold-700" />
          <h2 className="mt-4 font-display text-2xl text-parchment-100">Your party is empty</h2>
          <p className="mt-2 max-w-md text-sm text-parchment-400">
            Add four builds above, or start with one of the S-tier picks from the library. The
            Party Forge will then measure clear speed, control, action economy, combo setup and
            buff overlap.
          </p>
          <Link to="/builds" className="btn btn-primary mt-6">
            Browse builds <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          <section className="grid gap-6 lg:grid-cols-3">
            <div className="card p-6">
              <p className="label mb-2">Encounter-clear score</p>
              <div className="flex items-end gap-2">
                <span className="font-display text-6xl font-bold gold-text">
                  {analysis.synergyScore}
                </span>
                <span className="pb-2 text-sm text-parchment-400">/ 100</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-parchment-400">
                Clear speed, control and action economy dominate. No dedicated tank or healer is
                required; a burst shell wins by ending the fight before those roles matter.
              </p>
              <div className="mt-5 space-y-3">
                {scoreRows.map((row) => (
                  <div key={row.label}>
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="font-medium text-parchment-200">{row.label}</span>
                      <span className="text-parchment-400">
                        {row.value.toFixed(1)} / {row.max}
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-ink-700">
                      <div
                        className="h-full rounded-full bg-gold-500"
                        style={{ width: `${Math.min(100, (row.value / row.max) * 100)}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-parchment-400">
                      {row.detail}
                    </p>
                  </div>
                ))}
                {analysis.scoreBreakdown.overlapPenalty > 0 && (
                  <p className="text-xs text-blood-500">
                    Buff overlap penalty: −{analysis.scoreBreakdown.overlapPenalty.toFixed(1)}
                  </p>
                )}
              </div>
            </div>

            <div className="card p-6 lg:col-span-2">
              <p className="label mb-3">Warnings & checks</p>
              {analysis.warnings.length === 0 ? (
                <div className="flex items-center gap-2 text-sm text-emerald-400">
                  <CheckCircle2 size={17} /> No obvious gaps or buff conflicts. The shell is solid.
                </div>
              ) : (
                <ul className="space-y-3">
                  {analysis.warnings.map((warning, index) => (
                    <li key={index} className="flex gap-3 text-sm leading-relaxed text-parchment-300">
                      <AlertTriangle size={16} className="mt-0.5 shrink-0 text-gold-500" />
                      {warning}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <section className="card p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="label mb-1">Scouting & thievery</p>
                <h2 className="font-display text-lg font-semibold text-parchment-100">
                  {analysis.roleCoverage.Scout
                    ? hirelingScout
                      ? 'Covered by your hireling scout'
                      : 'Covered by the party'
                    : 'No lockpicking / pickpocketing coverage'}
                </h2>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-parchment-400">
                  A Rogue is not required. Any Bard can take the skills, an Urchin monk can use
                  Dexterity and background proficiencies, and an optimized hireling can handle
                  locks and stealing without taking a combat slot.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-2">
                <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-gold-700/30 bg-ink-900 px-3 py-2 text-sm text-parchment-200">
                  <input
                    type="checkbox"
                    checked={hirelingScout}
                    onChange={(e) => setHirelingScout(e.target.checked)}
                    className="accent-gold-500"
                  />
                  Use hireling scout
                </label>
                <Link
                  to="/scouting"
                  className="text-xs font-medium text-gold-400 hover:text-gold-300"
                >
                  Scouting & hireling guide →
                </Link>
              </div>
            </div>
          </section>

          {suggestions.length > 0 && (
            <section className="card border-arcane-400/25 p-6">
              <div className="flex items-center gap-2">
                <Wand2 size={18} className="text-arcane-400" />
                <h2 className="font-display text-lg font-semibold text-parchment-100">
                  Best {emptySlots > 1 ? 'additions' : 'addition'} for this shell
                </h2>
              </div>
              <p className="mt-1 text-sm text-parchment-400">
                Ranked by the Party Forge score when the candidate is added to your current party.
              </p>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {suggestions.map(({ build, score }) => (
                  <button
                    key={build.id}
                    type="button"
                    onClick={() => addBuild(build.id)}
                    className="flex items-center gap-3 rounded-lg border border-gold-700/20 bg-ink-900 p-3 text-left transition-colors hover:border-gold-500/60"
                  >
                    <TierBadge tier={build.tier} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-parchment-100">
                        {build.name}
                      </p>
                      <p className="text-xs text-parchment-400">Projected score {score}</p>
                    </div>
                    <Plus size={16} className="text-gold-400" />
                  </button>
                ))}
              </div>
            </section>
          )}

          <section>
            <div className="mb-4 flex items-center gap-2">
              <Sparkles size={20} className="text-gold-500" />
              <h2 className="section-title">Detected synergies</h2>
            </div>
            {analysis.synergies.length === 0 ? (
              <div className="card p-6 text-sm text-parchment-400">
                No cross-build combos detected yet. Try pairing a controller with a smite/archer,
                a druid’s Create Water with lightning/cold, or a thrower with Haste.
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {analysis.synergies.map((synergy) => (
                  <div
                    key={`${synergy.rule.id}-${synergy.builds.join('-')}`}
                    className="card p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-base font-semibold text-gold-300">
                          {synergy.rule.title}
                        </h3>
                        <p className="mt-1 text-xs text-parchment-400">
                          {synergy.builds.map((id) => BUILD_BY_ID[id]?.name ?? id).join(' + ')}
                        </p>
                      </div>
                      <div className="flex gap-0.5">
                        {[1, 2, 3].map((pip) => (
                          <span
                            key={pip}
                            className={`h-2 w-2 rounded-full ${
                              pip <= synergy.rule.strength ? 'bg-gold-400' : 'bg-ink-700'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-parchment-400">
                      {synergy.rule.description}
                    </p>
                    <div className="mt-4 space-y-3 rounded-lg border border-gold-700/20 bg-ink-900 p-4">
                      <div>
                        <p className="label mb-1">Exact mechanics</p>
                        <p className="text-xs leading-relaxed text-parchment-300">
                          {synergy.rule.mechanics}
                        </p>
                      </div>
                      <div>
                        <p className="label mb-1">Action / resource cost</p>
                        <p className="text-xs leading-relaxed text-parchment-300">
                          {synergy.rule.actionCost}
                        </p>
                      </div>
                      <div>
                        <p className="label mb-1">Prerequisites & limits</p>
                        <ul className="space-y-1">
                          {synergy.rule.requirements.map((requirement) => (
                            <li
                              key={requirement}
                              className="flex gap-2 text-xs leading-relaxed text-parchment-400"
                            >
                              <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold-600" />
                              {requirement}
                            </li>
                          ))}
                        </ul>
                      </div>
                      {synergy.rule.sourceUrl && (
                        <a
                          href={synergy.rule.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-block text-xs font-medium text-gold-500 hover:text-gold-300"
                        >
                          Rules reference ↗
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section>
            <div className="mb-4 flex items-center gap-2">
              <FlaskConical size={20} className="text-gold-500" />
              <h2 className="section-title">Finite resource allocation</h2>
            </div>
            <p className="mb-5 max-w-3xl text-sm text-parchment-400">
              These are one-per-playthrough decisions. The recommendation uses each build’s
              resource fit, its early-game value (for Hag’s Hair) and its damage role. You can
              override any assignment manually.
            </p>
            <div className="grid gap-5 xl:grid-cols-3">
              {FINITE_RESOURCES.map((resource) => {
                const recommendation = analysis.recommendations.find(
                  (r) => r.resourceId === resource.id,
                )
                const effective = effectiveAssignment(resource.id)
                const assignedBuild = effective ? BUILD_BY_ID[effective.buildId] : undefined
                const manual = assignments[resource.id]
                const isManual = Boolean(
                  manual && partyIds.includes(manual.buildId) && effective,
                )

                return (
                  <div key={resource.id} className="card flex flex-col p-5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base font-semibold text-parchment-100">
                          {resource.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-gold-400">{resource.bonus}</p>
                      </div>
                      <span className="chip">Act {resource.act}</span>
                    </div>
                    <p className="mt-2 text-xs text-parchment-400">{resource.location}</p>

                    <div className="mt-4 rounded-lg border border-gold-500/25 bg-gold-500/5 p-3">
                      <p className="label mb-1">{isManual ? 'Manual assignment' : 'Recommendation'}</p>
                      {effective && assignedBuild ? (
                        <p className="text-sm font-semibold text-parchment-100">
                          {assignedBuild.name}{' '}
                          <span className="text-gold-300">· {effective.ability}</span>
                        </p>
                      ) : (
                        <p className="text-sm text-parchment-400">No good home in this party.</p>
                      )}
                      {!isManual && recommendation && (
                        <p className="mt-1.5 text-xs leading-relaxed text-parchment-400">
                          {recommendation.reason}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 space-y-2">
                      <label className="block text-[11px] font-medium uppercase tracking-wide text-parchment-400">
                        Assign to
                      </label>
                      <select
                        value={isManual ? manual!.buildId : 'auto'}
                        onChange={(e) => {
                          if (e.target.value === 'auto') {
                            clearAssignment(resource.id)
                            return
                          }
                          const build = BUILD_BY_ID[e.target.value]
                          const fit = build.resourceFit[resource.id]
                          setAssignment(resource.id, {
                            buildId: build.id,
                            ability:
                              fit.ability ??
                              (resource.allowedAbilities.includes(build.primaryAbility)
                                ? build.primaryAbility
                                : resource.allowedAbilities[0]),
                          })
                        }}
                        className="w-full rounded-lg border border-gold-700/30 bg-ink-850 px-3 py-2 text-xs text-parchment-200 focus:border-gold-500/60 focus:outline-none"
                      >
                        <option value="auto">Auto (best fit)</option>
                        {partyBuilds.map((build) => (
                          <option key={build.id} value={build.id}>
                            {build.name}
                          </option>
                        ))}
                      </select>

                      {effective && assignedBuild && (
                        <select
                          value={effective.ability}
                          onChange={(e) =>
                            setAssignment(resource.id, {
                              buildId: effective.buildId,
                              ability: e.target.value as Ability,
                            })
                          }
                          className="w-full rounded-lg border border-gold-700/30 bg-ink-850 px-3 py-2 text-xs text-parchment-200 focus:border-gold-500/60 focus:outline-none"
                        >
                          {resource.allowedAbilities.map((ability) => (
                            <option key={ability} value={ability}>
                              +{resource.amount} {ability}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>

                    {effective && assignedBuild && (
                      <div className="mt-4 border-t border-gold-700/15 pt-3">
                        <p className="text-xs text-parchment-300">
                          {breakpointNote(assignedBuild, effective.ability, resource.id)}
                        </p>
                        <p className="mt-1 text-[11px] leading-relaxed text-parchment-400/80">
                          Assumes a +2/+1 racial assignment and no ASI/feats; use it to judge the
                          breakpoint, not the final character sheet.
                        </p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </section>

          <section className="card p-6">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-2">
                <FlaskConical size={20} className="text-gold-500" />
                <h2 className="section-title">Daily consumable loadout</h2>
              </div>
              <Link to="/gimmicks" className="text-sm font-medium text-gold-400 hover:text-gold-300">
                Open Gimmick Lab →
              </Link>
            </div>
            <p className="mt-2 max-w-3xl text-sm text-parchment-400">
              One primary elixir per character. Potions, arrows, scrolls and items can be used
              alongside it; alternative elixirs are listed for different fights.
            </p>
            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {partyBuilds.map((build) => {
                const loadout = getGimmickLoadout(build.id)
                const primary = loadout.find((entry) => entry.slot === 'Primary elixir')
                const alternatives = loadout.filter(
                  (entry) => entry.slot === 'Alternative elixir',
                )
                const others = loadout.filter((entry) => entry.gimmick.kind !== 'Elixir')
                return (
                  <div
                    key={build.id}
                    className="rounded-lg border border-gold-700/20 bg-ink-900 p-4"
                  >
                    <div className="flex items-center gap-2">
                      <TierBadge tier={build.tier} size="sm" />
                      <Link
                        to={`/builds/${build.id}`}
                        className="truncate text-sm font-semibold text-parchment-100 hover:text-gold-300"
                      >
                        {build.name}
                      </Link>
                    </div>
                    {primary ? (
                      <div className="mt-3">
                        <p className="text-xs font-medium text-gold-400">
                          {primary.gimmick.name}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-parchment-400">
                          {primary.note}
                        </p>
                      </div>
                    ) : (
                      <p className="mt-3 text-xs text-parchment-400">No daily elixir needed.</p>
                    )}
                    {alternatives.length > 0 && (
                      <p className="mt-2 text-[11px] text-parchment-400">
                        Alternative: {alternatives.map((entry) => entry.gimmick.name).join(', ')}
                      </p>
                    )}
                    {others.length > 0 && (
                      <div className="mt-3 space-y-1 border-t border-gold-700/15 pt-3">
                        {others.map((entry) => (
                          <p key={entry.gimmickId} className="text-xs text-parchment-300">
                            <span className="text-gold-500">{entry.gimmick.name}</span>
                            <span className="text-parchment-400"> — {entry.note}</span>
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </section>

          <section className="card overflow-hidden">
            <div className="border-b border-gold-700/20 px-6 py-5">
              <p className="label mb-1">Projected stats</p>
              <h2 className="section-title">Where the resources land</h2>
              <p className="mt-1 text-sm text-parchment-400">
                Base point buy + assumed +2/+1 racial assignment + assigned permanent boosts. ASIs
                and feats are shown on each build’s detail page.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm">
                <thead>
                  <tr className="border-b border-gold-700/20 text-left text-xs uppercase tracking-wide text-parchment-400">
                    <th className="px-6 py-3 font-medium">Build</th>
                    {(['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'] as const).map((ability) => (
                      <th key={ability} className="px-3 py-3 text-center font-medium">
                        {ability}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold-700/10">
                  {partyBuilds.map((build) => (
                    <tr key={build.id}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <TierBadge tier={build.tier} size="sm" />
                          <span className="font-medium text-parchment-100">{build.name}</span>
                        </div>
                      </td>
                      {(['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'] as const).map((ability) => {
                        const override = build.dailyStatOverrides?.find(
                          (entry) => entry.ability === ability,
                        )
                        const boost = resourceBoost(build.id, ability)
                        const score = override
                          ? override.value
                          : projectedScore(build, ability) + boost
                        const primary = ability === build.primaryAbility
                        return (
                          <td key={ability} className="px-3 py-4 text-center">
                            <span
                              className={`font-display text-lg font-bold ${
                                boost > 0
                                  ? 'text-gold-300'
                                  : primary
                                    ? 'text-parchment-100'
                                    : 'text-parchment-300'
                              }`}
                            >
                              {score}
                            </span>
                            <span className="ml-1 text-xs text-parchment-400">
                              {formatModifier(score)}
                            </span>
                            {override ? (
                              <span className="block text-[10px] text-sky-300">
                                set by {override.source.replace('Elixir of ', '')}
                              </span>
                            ) : (
                              boost > 0 && (
                                <span className="block text-[10px] text-gold-500">
                                  +{boost} perm.
                                </span>
                              )
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
