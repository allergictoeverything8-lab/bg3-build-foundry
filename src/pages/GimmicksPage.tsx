import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { FlaskConical, ArrowRight, ScrollText, Crosshair, Bomb, Wine, Package } from 'lucide-react'
import { GIMMICKS, GIMMICK_RULES, getGimmickLoadout } from '../data/gimmicks'
import { BUILD_BY_ID } from '../data/builds'
import { useParty } from '../store/PartyContext'
import type { GimmickKind } from '../types'
import PageHeader from '../components/PageHeader'
import TierBadge from '../components/TierBadge'

const KIND_ICONS: Record<GimmickKind, typeof FlaskConical> = {
  Elixir: FlaskConical,
  Potion: Wine,
  Arrow: Crosshair,
  Scroll: ScrollText,
  Bomb: Bomb,
  Item: Package,
}

export default function GimmicksPage() {
  const { partyBuilds } = useParty()
  const [kind, setKind] = useState<GimmickKind | 'All'>('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return GIMMICKS.filter((gimmick) => {
      if (kind !== 'All' && gimmick.kind !== kind) return false
      if (!q) return true
      const haystack = [
        gimmick.name,
        gimmick.effect,
        gimmick.description,
        gimmick.minMax,
        ...gimmick.tags,
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [kind, query])

  return (
    <div>
      <PageHeader
        eyebrow="Gimmick Lab"
        title="Consumables are a build slot"
        description="Elixirs, potions, arrows, scrolls and throwables create some of the best min/max breakpoints in the game. This is where a dumped stat becomes a weapon and a 3-turn potion becomes a boss kill."
        actions={
          <Link to="/party" className="btn btn-primary">
            Party loadouts <ArrowRight size={16} />
          </Link>
        }
      />

      <section className="mb-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {GIMMICK_RULES.map((rule) => (
          <div key={rule.title} className="card p-5">
            <FlaskConical size={18} className="text-gold-500" />
            <h2 className="mt-3 font-display text-base font-semibold text-parchment-100">
              {rule.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-parchment-400">{rule.body}</p>
          </div>
        ))}
      </section>

      {partyBuilds.length > 0 && (
        <section className="card mb-10 p-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label mb-1">Your party</p>
              <h2 className="section-title">Recommended daily loadout</h2>
            </div>
            <p className="text-xs text-parchment-400">
              One primary elixir per character. Potions, arrows, scrolls and items do not conflict.
            </p>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {partyBuilds.map((build) => {
              const loadout = getGimmickLoadout(build.id)
              const primary = loadout.find((entry) => entry.slot === 'Primary elixir')
              const others = loadout.filter((entry) => entry.gimmick.kind !== 'Elixir')
              return (
                <div key={build.id} className="rounded-lg border border-gold-700/20 bg-ink-900 p-4">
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
                      <p className="text-xs font-medium text-gold-400">{primary.gimmick.name}</p>
                      <p className="mt-1 text-xs leading-relaxed text-parchment-400">
                        {primary.note}
                      </p>
                    </div>
                  ) : (
                    <p className="mt-3 text-xs text-parchment-400">No daily elixir needed.</p>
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
      )}

      <div className="mb-6 flex flex-col gap-3 rounded-xl border border-gold-700/20 bg-ink-900/70 p-4 md:flex-row md:items-center">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search elixirs, STR, Haste, arrows…"
          className="flex-1 rounded-lg border border-gold-700/30 bg-ink-850 px-3 py-2 text-sm text-parchment-100 placeholder:text-parchment-400/60 focus:border-gold-500/60 focus:outline-none"
        />
        <select
          value={kind}
          onChange={(e) => setKind(e.target.value as GimmickKind | 'All')}
          className="rounded-lg border border-gold-700/30 bg-ink-850 px-3 py-2 text-sm text-parchment-200 focus:border-gold-500/60 focus:outline-none"
        >
          <option value="All">All types</option>
          {(['Elixir', 'Potion', 'Arrow', 'Scroll', 'Bomb', 'Item'] as GimmickKind[]).map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {filtered.map((gimmick) => {
          const Icon = KIND_ICONS[gimmick.kind]
          return (
            <article key={gimmick.id} className="card flex flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gold-700/30 bg-gold-500/10 text-gold-400">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-semibold text-parchment-100">
                      {gimmick.name}
                    </h2>
                    <p className="mt-0.5 text-sm font-medium text-gold-400">{gimmick.effect}</p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <span className="chip">{gimmick.kind}</span>
                  <span className="chip">Act {gimmick.act}</span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-parchment-300">
                {gimmick.description}
              </p>

              <div className="mt-4 rounded-lg border border-gold-500/25 bg-gold-500/5 p-4">
                <p className="label mb-1">The min/max trick</p>
                <p className="text-sm leading-relaxed text-parchment-200">{gimmick.minMax}</p>
              </div>

              <div className="mt-4 rounded-lg border border-gold-700/20 bg-ink-900 p-4">
                <p className="label mb-1">Exact mechanics</p>
                <p className="text-sm leading-relaxed text-parchment-300">{gimmick.mechanics}</p>
              </div>

              <div className="mt-4 grid gap-3 text-xs text-parchment-400 sm:grid-cols-3">
                <div>
                  <p className="label mb-1">Duration</p>
                  <p>{gimmick.duration}</p>
                </div>
                <div>
                  <p className="label mb-1">Action / cost</p>
                  <p>{gimmick.actionCost}</p>
                </div>
                <div>
                  <p className="label mb-1">Source</p>
                  <p>{gimmick.source}</p>
                </div>
              </div>

              <div className="mt-4">
                <p className="label mb-2">Best on</p>
                <div className="flex flex-wrap gap-1.5">
                  {gimmick.bestFor.map((buildId) => {
                    const build = BUILD_BY_ID[buildId]
                    if (!build) return null
                    return (
                      <Link
                        key={buildId}
                        to={`/builds/${buildId}`}
                        className="chip transition-colors hover:border-gold-500/60 hover:text-gold-300"
                      >
                        {build.name}
                      </Link>
                    )
                  })}
                </div>
              </div>

              <div className="mt-4 border-t border-gold-700/15 pt-4">
                <p className="label mb-2">Caveats</p>
                <ul className="space-y-1.5">
                  {gimmick.caveats.map((caveat) => (
                    <li key={caveat} className="flex gap-2 text-xs leading-relaxed text-parchment-400">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold-600" />
                      {caveat}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div className="card p-10 text-center text-parchment-400">
          No gimmicks match those filters.
        </div>
      )}
    </div>
  )
}
