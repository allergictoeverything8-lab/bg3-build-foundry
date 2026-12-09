import { Link } from 'react-router-dom'
import {
  Sprout,
  Mountain,
  FlaskConical,
  Crosshair,
  Tent,
  MessagesSquare,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
} from 'lucide-react'
import { ACT_TIMELINE, EARLY_GAME_TIPS, FINITE_RESOURCES } from '../data/resources'
import { BUILDS } from '../data/builds'
import { getMetaStatus } from '../data/meta'
import PageHeader from '../components/PageHeader'

const ICONS = {
  Sprout,
  Mountain,
  FlaskConical,
  Crosshair,
  Tent,
  MessagesSquare,
  RefreshCw,
}

function onlineAct(level: number): string {
  if (level <= 5) return 'Act 1'
  if (level <= 9) return 'Act 2'
  return 'Act 3'
}

export default function ResourcesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Act & resource guide"
        title="When the build comes online — and who gets the loot"
        description="Early-game survival, act-by-act unlocks, and the finite stat decisions that create real party-wide trade-offs."
      />

      <section className="mb-12">
        <div className="mb-5 flex items-center gap-2">
          <Sprout size={20} className="text-gold-500" />
          <h2 className="section-title">The early game is a different game</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {EARLY_GAME_TIPS.map((tip) => {
            const Icon = ICONS[tip.icon as keyof typeof ICONS] ?? Sprout
            return (
              <div key={tip.title} className="card p-5">
                <Icon size={20} className="text-gold-500" />
                <h3 className="mt-3 font-display text-base font-semibold text-parchment-100">
                  {tip.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-parchment-400">{tip.body}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="mb-12">
        <div className="mb-5">
          <p className="label mb-1">Story availability</p>
          <h2 className="section-title">What unlocks in each act</h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {ACT_TIMELINE.map((act) => (
            <div key={act.act} className="card flex flex-col p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-3xl font-bold text-gold-700">Act {act.act}</span>
                <span className="chip">{act.levels}</span>
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-parchment-100">
                {act.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-parchment-400">{act.summary}</p>
              <ul className="mt-4 flex-1 space-y-2">
                {act.unlocks.map((unlock) => (
                  <li key={unlock} className="flex gap-2 text-xs leading-relaxed text-parchment-300">
                    <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-gold-600" />
                    {unlock}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <div className="mb-5">
          <p className="label mb-1">Power curve</p>
          <h2 className="section-title">When every build switches on</h2>
          <p className="mt-2 max-w-3xl text-sm text-parchment-400">
            “First spike” is the first meaningful power jump. “Fully online” is the last major
            engine piece in the build’s 1–12 progression. The act is an approximation of a normal
            playthrough — over-levelling or rushing content shifts it.
          </p>
        </div>
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-sm">
              <thead>
                <tr className="border-b border-gold-700/20 text-left text-xs uppercase tracking-wide text-parchment-400">
                  <th className="px-6 py-3 font-medium">Build</th>
                  <th className="px-4 py-3 font-medium">First spike</th>
                  <th className="px-4 py-3 font-medium">Fully online</th>
                  <th className="px-4 py-3 font-medium">Expected act</th>
                  <th className="px-4 py-3 font-medium">Early rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold-700/10">
                {BUILDS.map((build) => {
                  const spikes = build.earlyGame.powerSpikes
                  const first = spikes[0]
                  const last = spikes[spikes.length - 1]
                  return (
                    <tr key={build.id} className="hover:bg-ink-800/40">
                      <td className="px-6 py-4">
                        <Link
                          to={`/builds/${build.id}`}
                          className="font-medium text-parchment-100 hover:text-gold-300"
                        >
                          {build.name}
                        </Link>
                        {getMetaStatus(build.id) === 'Experimental' && (
                          <span className="ml-2 text-[10px] uppercase tracking-wide text-arcane-400">
                            Experimental
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-parchment-300">
                        L{first.level} <span className="text-parchment-400">({onlineAct(first.level)})</span>
                      </td>
                      <td className="px-4 py-4 text-parchment-300">
                        L{last.level} <span className="text-parchment-400">({onlineAct(last.level)})</span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="chip">{onlineAct(last.level)}</span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="font-display font-semibold text-gold-300">
                          {build.ratings.earlyGame}
                        </span>
                        <span className="text-xs text-parchment-400">/100</span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <div className="mb-5 flex items-center gap-2">
          <FlaskConical size={20} className="text-gold-500" />
          <h2 className="section-title">The three finite stat resources</h2>
        </div>
        <div className="space-y-5">
          {FINITE_RESOURCES.map((resource) => (
            <div key={resource.id} className="card p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-xl font-semibold text-parchment-100">
                      {resource.name}
                    </h3>
                    <span className="chip">Act {resource.act}</span>
                    {resource.missable && <span className="chip text-blood-500">Missable</span>}
                  </div>
                  <p className="mt-1 text-sm font-medium text-gold-400">{resource.bonus}</p>
                  <p className="mt-1 text-sm text-parchment-400">{resource.location}</p>
                </div>
                <Link to="/party" className="btn shrink-0">
                  Assign in Party Forge
                </Link>
              </div>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div>
                  <p className="label mb-2">How to get it</p>
                  <ol className="space-y-2">
                    {resource.howTo.map((step, index) => (
                      <li key={index} className="flex gap-2 text-sm text-parchment-300">
                        <span className="text-gold-500">{index + 1}.</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <p className="label mb-2">Min/max notes</p>
                  <ul className="space-y-2">
                    {resource.notes.map((note, index) => (
                      <li key={index} className="flex gap-2 text-sm text-parchment-300">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        <div className="card border-blood-500/30 p-6">
          <div className="flex items-center gap-2">
            <AlertTriangle size={19} className="text-blood-500" />
            <h2 className="font-display text-lg font-semibold text-parchment-100">
              Common resource mistakes
            </h2>
          </div>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-parchment-300">
            <li className="flex gap-2">
              <span className="text-blood-500">•</span>
              The Necromancy of Thay is not a +1 ability-score item. Its reward improves Wisdom
              saving throws, so it is deliberately excluded from the allocator.
            </li>
            <li className="flex gap-2">
              <span className="text-blood-500">•</span>
              Do not give Hag’s Hair to a character whose stat is already even. 18 → 19 does
              nothing until another +1 arrives.
            </li>
            <li className="flex gap-2">
              <span className="text-blood-500">•</span>
              Do not give Everlasting Vigour to a wild-shape Druid, a Hexblade or a pure caster —
              it is +2 STR for a character that does not attack with STR.
            </li>
            <li className="flex gap-2">
              <span className="text-blood-500">•</span>
              The Mirror of Loss arrives in Act 3. If a build needs stats to survive Act 1, it
              needs Hag’s Hair or a better early-game plan, not a late-game promise.
            </li>
          </ul>
        </div>

        <div className="card border-arcane-400/30 p-6">
          <div className="flex items-center gap-2">
            <BookOpen size={19} className="text-arcane-400" />
            <h2 className="font-display text-lg font-semibold text-parchment-100">
              A simple allocation rule
            </h2>
          </div>
          <ol className="mt-4 space-y-4 text-sm leading-relaxed text-parchment-300">
            <li>
              <span className="font-semibold text-gold-300">1. Hag’s Hair → early carry.</span>{' '}
              Give +1 to the character with an odd primary stat who will do the most work in
              levels 4–6. A Throwzerker is the default; a party face is the alternative.
            </li>
            <li>
              <span className="font-semibold text-gold-300">2. Vigour → STR carry.</span>{' '}
              Give +2 STR to the Tavern Brawler thrower or Great Weapon Master. If the party has
              neither, do not force it.
            </li>
            <li>
              <span className="font-semibold text-gold-300">3. Mirror → late-game carry.</span>{' '}
              Use +2 on the character who will still be taking the most important turns in Act 3,
              or even out an odd CON/DEX on a character who needs the survivability.
            </li>
          </ol>
        </div>
      </section>
    </div>
  )
}
