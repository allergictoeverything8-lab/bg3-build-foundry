import { Link } from 'react-router-dom'
import { ArrowRight, Users, Sparkles, ShieldAlert, Trophy, ScrollText, FlaskConical } from 'lucide-react'
import { BUILDS } from '../data/builds'
import { useParty } from '../store/PartyContext'
import { analyzeParty } from '../lib/party'
import BuildCard from '../components/BuildCard'

const TOP_BUILDS = BUILDS.filter((b) => b.tier === 'S')

export default function DashboardPage() {
  const { partyBuilds, partyIds, hirelingScout } = useParty()
  const analysis = analyzeParty(partyBuilds, { hirelingScout })

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-2xl border border-gold-700/25 bg-gradient-to-br from-ink-850 via-ink-900 to-ink-950 p-8 md:p-12">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-500/5 blur-3xl" />
        <div className="relative max-w-3xl">
          <p className="label mb-3">Patch 8 · Tactician & Honour Mode</p>
          <h1 className="font-display text-4xl font-bold leading-tight text-parchment-100 md:text-6xl">
            Min/max the <span className="gold-text">whole party</span>, not just one hero.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-parchment-400 md:text-lg">
            Detailed level-by-level builds, team composition analysis, and the finite decisions
            that matter: Hag’s Hair, Potion of Everlasting Vigour and the Mirror of Loss. Know
            when each build comes online and who should carry Act 1.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/party" className="btn btn-primary">
              <Users size={16} /> Build your party <ArrowRight size={16} />
            </Link>
            <Link to="/builds" className="btn">
              <Sparkles size={16} /> Browse {BUILDS.length} builds
            </Link>
            <Link to="/gimmicks" className="btn">
              <FlaskConical size={16} /> Gimmick Lab
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { value: BUILDS.length, label: 'Complete 1–12 builds', icon: ScrollText },
          { value: '4', label: 'Party slots with synergy scoring', icon: Users },
          { value: '3', label: 'Finite stat resources to assign', icon: Sparkles },
          { value: '3', label: 'Acts of gear & power-spike planning', icon: Trophy },
        ].map((stat) => (
          <div key={stat.label} className="card flex items-center gap-4 p-5">
            <stat.icon size={24} className="shrink-0 text-gold-500" />
            <div>
              <p className="font-display text-2xl font-bold text-parchment-100">{stat.value}</p>
              <p className="text-xs text-parchment-400">{stat.label}</p>
            </div>
          </div>
        ))}
      </section>

      {partyIds.length > 0 && (
        <section className="card border-gold-500/40 p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="label mb-1">Current party</p>
              <h2 className="font-display text-2xl font-semibold text-parchment-100">
                Encounter-clear score: <span className="gold-text">{analysis.synergyScore}</span>/100
              </h2>
              <p className="mt-1 text-sm text-parchment-400">
                {partyBuilds.map((b) => b.name).join(' · ')}
              </p>
            </div>
            <Link to="/party" className="btn btn-primary shrink-0">
              Open Party Forge <ArrowRight size={16} />
            </Link>
          </div>
          {analysis.warnings.length > 0 && (
            <div className="mt-4 flex items-start gap-2 rounded-lg border border-blood-500/30 bg-blood-500/5 p-3 text-sm text-parchment-300">
              <ShieldAlert size={17} className="mt-0.5 shrink-0 text-blood-500" />
              <span>{analysis.warnings[0]}</span>
            </div>
          )}
        </section>
      )}

      <section>
        <div className="mb-5 flex items-end justify-between">
          <div>
            <p className="label mb-1">Top of the meta</p>
            <h2 className="section-title">S-tier build-around picks</h2>
          </div>
          <Link to="/tiers" className="hidden text-sm text-gold-400 hover:text-gold-300 sm:block">
            Full rankings →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {TOP_BUILDS.map((build) => (
            <BuildCard key={build.id} build={build} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {[
          {
            step: '01',
            title: 'Draft four builds',
            body: 'Pick four characters from the library. Every build includes exact class order, feats, early-game instructions and gear by act.',
            link: '/builds',
            cta: 'Open the library',
          },
          {
            step: '02',
            title: 'Check the party math',
            body: 'The Party Forge scores encounter-clear efficiency, finds pair synergies like Wet → Lightning, and flags overlapping buffs such as two Bless sources.',
            link: '/party',
            cta: 'Analyze a party',
          },
          {
            step: '03',
            title: 'Assign the finite resources',
            body: 'Hag’s Hair, Everlasting Vigour and the Mirror of Loss each have one best home. See why a resource should go to a carry — or why a Druid does not want it.',
            link: '/resources',
            cta: 'Read the resource guide',
          },
        ].map((card) => (
          <div key={card.step} className="card flex flex-col p-6">
            <span className="font-display text-3xl font-bold text-gold-700">{card.step}</span>
            <h3 className="mt-3 font-display text-xl font-semibold text-parchment-100">
              {card.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-parchment-400">{card.body}</p>
            <Link to={card.link} className="mt-4 text-sm font-medium text-gold-400 hover:text-gold-300">
              {card.cta} →
            </Link>
          </div>
        ))}
      </section>
    </div>
  )
}
