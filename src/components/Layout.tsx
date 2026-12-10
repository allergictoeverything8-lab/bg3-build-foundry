import { NavLink, Outlet } from 'react-router-dom'
import { Anvil, LayoutDashboard, Library, Users, Trophy, ScrollText, FlaskConical, KeyRound } from 'lucide-react'
import { useParty } from '../store/PartyContext'

const NAV = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/builds', label: 'Build Library', icon: Library, end: false },
  { to: '/party', label: 'Party Forge', icon: Users, end: false },
  { to: '/tiers', label: 'Power Rankings', icon: Trophy, end: false },
  { to: '/resources', label: 'Act & Resource Guide', icon: ScrollText, end: false },
  { to: '/gimmicks', label: 'Gimmick Lab', icon: FlaskConical, end: false },
  { to: '/scouting', label: 'Scouting Guide', icon: KeyRound, end: false },
]

function NavItem({ to, label, icon: Icon, end }: (typeof NAV)[number]) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
          isActive
            ? 'bg-gold-500/10 text-gold-300 ring-1 ring-inset ring-gold-500/30'
            : 'text-parchment-400 hover:bg-ink-800 hover:text-parchment-100'
        }`
      }
    >
      <Icon size={18} />
      {label}
    </NavLink>
  )
}

export default function Layout() {
  const { partyIds } = useParty()
  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-gold-700/20 bg-ink-950/95 px-4 py-6 lg:flex">
        <div className="mb-8 flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold-500/40 bg-gold-500/10 text-gold-400">
            <Anvil size={22} />
          </div>
          <div>
            <p className="font-display text-lg font-bold leading-tight text-parchment-100">
              Build Foundry
            </p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-gold-500/80">
              BG3 Min/Max Planner
            </p>
          </div>
        </div>
        <nav className="flex flex-1 flex-col gap-1">
          {NAV.map((item) => (
            <NavItem key={item.to} {...item} />
          ))}
        </nav>
        <div className="mt-6 rounded-lg border border-gold-700/20 bg-ink-900 p-3">
          <p className="label mb-1">Current party</p>
          <p className="text-sm text-parchment-300">
            {partyIds.length}/4 slots filled
          </p>
          <NavLink
            to="/party"
            className="mt-2 inline-block text-xs font-medium text-gold-400 hover:text-gold-300"
          >
            Open Party Forge →
          </NavLink>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-gold-700/20 bg-ink-950/90 backdrop-blur lg:hidden">
          <div className="flex items-center gap-2 px-4 py-3">
            <Anvil size={20} className="text-gold-400" />
            <span className="font-display font-bold text-parchment-100">Build Foundry</span>
            <span className="ml-auto text-xs text-parchment-400">{partyIds.length}/4 party</span>
          </div>
          <nav className="no-scrollbar flex gap-1 overflow-x-auto px-3 pb-2">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ${
                    isActive
                      ? 'bg-gold-500/15 text-gold-300'
                      : 'text-parchment-400 hover:text-parchment-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-10">
          <Outlet />
        </main>

        <footer className="mx-auto max-w-7xl px-4 pb-10 pt-4 text-xs text-parchment-400/60 md:px-8">
          Build Foundry is a fan-made planning tool. Baldur’s Gate 3 is a trademark of Larian
          Studios. Build data is based on Patch 8 mechanics; verify against your current patch.
        </footer>
      </div>
    </div>
  )
}
