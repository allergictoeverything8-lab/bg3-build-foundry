import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { BUILDS, TIER_ORDER } from '../data/builds'
import { getMetaStatus, META_STATUS_ORDER } from '../data/meta'
import type { MetaStatus } from '../data/meta'
import type { Role, Tier } from '../types'
import BuildCard from '../components/BuildCard'
import PageHeader from '../components/PageHeader'

const ROLES: Role[] = [
  'Frontline',
  'Tank',
  'Melee DPS',
  'Ranged DPS',
  'Caster DPS',
  'Controller',
  'Support',
  'Healer',
  'Face',
  'Scout',
]

export default function BuildsPage() {
  const [query, setQuery] = useState('')
  const [tier, setTier] = useState<Tier | 'All'>('All')
  const [role, setRole] = useState<Role | 'All'>('All')
  const [metaStatus, setMetaStatus] = useState<MetaStatus | 'All'>('All')
  const [sort, setSort] = useState<'power' | 'name' | 'early'>('power')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return BUILDS.filter((build) => {
      if (tier !== 'All' && build.tier !== tier) return false
      if (role !== 'All' && !build.roles.includes(role)) return false
      if (metaStatus !== 'All' && getMetaStatus(build.id) !== metaStatus) return false
      if (!q) return true
      const haystack = [
        build.name,
        build.split,
        build.tagline,
        build.companion ?? '',
        ...build.classes.map((c) => `${c.className} ${c.subclass ?? ''}`),
        ...build.roles,
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    }).sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name)
      if (sort === 'early') return b.ratings.earlyGame - a.ratings.earlyGame
      return b.power - a.power
    })
  }, [query, tier, role, metaStatus, sort])

  return (
    <div>
      <PageHeader
        eyebrow="Build library"
        title="Every build, leveled 1–12"
        description="Class order, feats, gear by act, early-game plans and team synergies. Filter by tier or party role, then add four builds to the Party Forge."
      />

      <div className="mb-6 flex flex-col gap-3 rounded-xl border border-gold-700/20 bg-ink-900/70 p-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-parchment-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search builds, classes, companions…"
            className="w-full rounded-lg border border-gold-700/30 bg-ink-850 py-2 pl-9 pr-3 text-sm text-parchment-100 placeholder:text-parchment-400/60 focus:border-gold-500/60 focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            value={tier}
            onChange={(e) => setTier(e.target.value as Tier | 'All')}
            className="rounded-lg border border-gold-700/30 bg-ink-850 px-3 py-2 text-sm text-parchment-200 focus:border-gold-500/60 focus:outline-none"
          >
            <option value="All">All tiers</option>
            {TIER_ORDER.map((t) => (
              <option key={t} value={t}>
                {t} tier
              </option>
            ))}
          </select>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as Role | 'All')}
            className="rounded-lg border border-gold-700/30 bg-ink-850 px-3 py-2 text-sm text-parchment-200 focus:border-gold-500/60 focus:outline-none"
          >
            <option value="All">All roles</option>
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <select
            value={metaStatus}
            onChange={(e) => setMetaStatus(e.target.value as MetaStatus | 'All')}
            className="rounded-lg border border-gold-700/30 bg-ink-850 px-3 py-2 text-sm text-parchment-200 focus:border-gold-500/60 focus:outline-none"
          >
            <option value="All">All meta statuses</option>
            {META_STATUS_ORDER.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as 'power' | 'name' | 'early')}
            className="rounded-lg border border-gold-700/30 bg-ink-850 px-3 py-2 text-sm text-parchment-200 focus:border-gold-500/60 focus:outline-none"
          >
            <option value="power">Sort: Power</option>
            <option value="early">Sort: Early game</option>
            <option value="name">Sort: Name</option>
          </select>
        </div>
      </div>

      <p className="mb-4 text-xs text-parchment-400">
        Showing {filtered.length} of {BUILDS.length} builds
      </p>

      {filtered.length === 0 ? (
        <div className="card p-10 text-center text-parchment-400">
          No builds match those filters. Try clearing the search or role filter.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((build) => (
            <BuildCard key={build.id} build={build} />
          ))}
        </div>
      )}
    </div>
  )
}
