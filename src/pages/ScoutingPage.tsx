import { Link } from 'react-router-dom'
import { KeyRound, Users, Eye, Lock, HandCoins, ShieldCheck, ExternalLink } from 'lucide-react'
import { HIRELING_SCOUT } from '../data/scouting'
import { BUILD_BY_ID } from '../data/builds'
import PageHeader from '../components/PageHeader'

export default function ScoutingPage() {
  const rat = BUILD_BY_ID['rivington-rat']
  return (
    <div>
      <PageHeader
        eyebrow="Scouting & thievery"
        title="You do not need a Rogue"
        description="Lockpicking, pickpocketing and scouting are skill checks, not class features. A Bard can take the skills, an Urchin monk can use Dexterity and background proficiencies, and a dedicated hireling can do it without costing a combat slot."
        actions={
          <Link to="/party" className="btn btn-primary">
            <Users size={16} /> Party Forge
          </Link>
        }
      />

      <section className="mb-10 grid gap-5 lg:grid-cols-3">
        {[
          {
            icon: Users,
            title: 'Any Bard can cover it',
            body: 'Bards have flexible skill proficiencies, so they can take Sleight of Hand and Stealth without giving up their combat role. Swords, Lore and Glamour Bards all count as scouting coverage in the Party Forge.',
          },
          {
            icon: Eye,
            title: 'An Urchin monk can cover it',
            body: 'Open Hand, Shadow, Drunken Master and Four Elements monks can use the Urchin background for Sleight of Hand and Stealth. Dexterity does the rest; this is why the Open Hand Monk is a valid lockpicker.',
          },
          {
            icon: HandCoins,
            title: 'A hireling is the efficient option',
            body: 'If you want your four combat slots fully optimized, a dedicated pickpocket/lockpick hireling is the best use of a respec. Bring them out for shopping trips and leave them at camp for combat.',
          },
        ].map((card) => (
          <div key={card.title} className="card p-6">
            <card.icon size={22} className="text-gold-500" />
            <h2 className="mt-3 font-display text-lg font-semibold text-parchment-100">
              {card.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-parchment-400">{card.body}</p>
          </div>
        ))}
      </section>

      <section className="card mb-10 p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="label mb-1">Optimized hireling setup</p>
            <h2 className="section-title">{HIRELING_SCOUT.name}</h2>
            <p className="mt-1 text-sm font-medium text-gold-400">{HIRELING_SCOUT.role}</p>
          </div>
          {rat && (
            <Link to={`/builds/${rat.id}`} className="btn shrink-0">
              View the build <KeyRound size={15} />
            </Link>
          )}
        </div>
        <p className="mt-4 max-w-4xl text-sm leading-relaxed text-parchment-300">
          {HIRELING_SCOUT.summary}
        </p>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div>
            <p className="label mb-3">Setup</p>
            <ol className="space-y-3">
              {HIRELING_SCOUT.setup.map((step, index) => (
                <li key={index} className="flex gap-3 text-sm leading-relaxed text-parchment-300">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-500/15 text-xs font-bold text-gold-400">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className="label mb-3">Emerald Grove routine</p>
            <ol className="space-y-3">
              {HIRELING_SCOUT.routine.map((step, index) => (
                <li key={index} className="flex gap-3 text-sm leading-relaxed text-parchment-300">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-500/15 text-xs font-bold text-gold-400">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="mt-6 rounded-lg border border-gold-700/20 bg-ink-900 p-4">
          <p className="label mb-2">Important limits</p>
          <ul className="space-y-2">
            {HIRELING_SCOUT.notes.map((note) => (
              <li key={note} className="flex gap-2 text-sm leading-relaxed text-parchment-400">
                <ShieldCheck size={15} className="mt-0.5 shrink-0 text-gold-600" />
                {note}
              </li>
            ))}
          </ul>
        </div>
        <a
          href={HIRELING_SCOUT.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-gold-500 hover:text-gold-300"
        >
          Pickpocket/lockpick reference <ExternalLink size={11} />
        </a>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <div className="card p-6">
          <Lock size={20} className="text-gold-500" />
          <h2 className="mt-3 font-display text-lg font-semibold text-parchment-100">
            What the Party Forge now checks
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-parchment-400">
            Scouting coverage is now separate from combat roles. A party with a Bard or Urchin
            monk already covers locks and pickpocketing; a party without either can enable the
            hireling scout option instead of being told to add a Rogue.
          </p>
        </div>
        <div className="card p-6">
          <HandCoins size={20} className="text-gold-500" />
          <h2 className="mt-3 font-display text-lg font-semibold text-parchment-100">
            Why it matters early
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-parchment-400">
            Emerald Grove is full of locked containers and valuable inventory. A dedicated thief
            turns that into early potions, arrows, scrolls and gold without spending a combat
            character’s feats or levels on a job they only do between fights.
          </p>
        </div>
      </section>
    </div>
  )
}
