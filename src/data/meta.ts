import type { BuildSource } from '../types'

export type MetaStatus = 'Core meta' | 'Viable' | 'Off-meta' | 'Experimental'

export interface MetaAudit {
  buildId: string
  status: MetaStatus
  /** The split the research points to, even if the app keeps a variant. */
  optimizedSplit: string
  /** Short, build-specific note on what is optimal and what is contested. */
  note: string
  sources: BuildSource[]
}

const m = (
  buildId: string,
  status: MetaStatus,
  optimizedSplit: string,
  note: string,
  sources: BuildSource[],
): MetaAudit => ({ buildId, status, optimizedSplit, note, sources })

/**
 * Meta audit for every build in the library. This is deliberately separate
 * from the build data so a build can be marked off-meta without pretending
 * the class/subclass itself is bad. Sources were checked against Patch 8
 * guides and community discussion; direct Reddit access was limited.
 */
export const META_AUDIT: Record<string, MetaAudit> = {
  throwzerker: m(
    'throwzerker',
    'Core meta',
    'Berserker 5 / Thief 4 / Fighter 3',
    'The standard TB thrower remains core meta. Battle Master is the app’s control-oriented Fighter pick; Champion is the common alternative for crit range.',
    [
      { label: 'PC Gamer', url: 'https://www.pcgamer.com/baldurs-gate-3-multiclass-builds/' },
      { label: 'Gamestegy', url: 'https://gamestegy.com/post/bg3/976/barbarian-berserker-thrower-build' },
    ],
  ),
  sorlock: m(
    'sorlock',
    'Core meta',
    'Fiend Warlock 2 → Draconic Sorcerer 10',
    'Take Warlock 2 first so Agonizing/Repelling Blast arrive at level 2. The app has been updated to that order; 7/5 Shadow Sorlock is the melee/Darkness alternative.',
    [
      { label: 'Hack the Minotaur', url: 'https://hacktheminotaur.com/baldurs-gate-3/best-bg3-sorlock-build-multiclass-guide/' },
      { label: 'Gamestegy', url: 'https://gamestegy.com/post/bg3/885/sorlock-sorcerer-warlock-build' },
    ],
  ),
  sorcadin: m(
    'sorcadin',
    'Core meta',
    'Vengeance Paladin 6 / Sorcerer 6',
    '6/6 is a published core-meta shell for Extra Attack + Aura of Protection. Paladin 2/Sorcerer 10 is the slot/nova alternative.',
    [
      { label: 'PC Gamer', url: 'https://www.pcgamer.com/baldurs-gate-3-multiclass-builds/' },
      { label: 'Gamestegy', url: 'https://gamestegy.com/post/bg3/881/sorcadin-sorcerer-paladin-build' },
    ],
  ),
  'gloomstalker-assassin': m(
    'gloomstalker-assassin',
    'Core meta',
    'Gloomstalker 5 / Assassin 4 / Battle Master 3',
    'Ranger first for Extra Attack, Assassin at 8, Action Surge at 11. S-tier for opening rounds; sustained damage is closer to A-tier.',
    [
      { label: 'Gamestegy', url: 'https://gamestegy.com/post/bg3/864/assassin-rogue-build-stalker' },
      { label: 'AlcastHQ', url: 'https://alcasthq.com/bg3-ranger-rogue-fighter-multiclass-build/' },
    ],
  ),
  'swords-bard': m(
    'swords-bard',
    'Core meta',
    'Swords Bard 10 / Fighter 2',
    'The app uses the Action Surge variant: Magical Secrets at 10, then Fighter 2 for a second full attack sequence. Swords 6/Paladin 6 is the melee smite alternative.',
    [
      { label: 'PC Gamer', url: 'https://www.pcgamer.com/baldurs-gate-3-multiclass-builds/' },
      { label: 'Hack the Minotaur', url: 'https://hacktheminotaur.com/baldurs-gate-3/best-bg3-bard-build-ranking/' },
    ],
  ),
  'open-hand-monk': m(
    'open-hand-monk',
    'Core meta',
    'Open Hand 6 → Thief 3 → Open Hand 3',
    'The optimized version is Tavern Brawler + Hill/Cloud Giant Strength, not DEX-only. The app now uses 6/3/3, Thief at 9, and Ki Resonation at 12.',
    [
      { label: 'Gamestegy', url: 'https://gamestegy.com/post/bg3/981/open-hand-monk-build' },
      { label: 'Switchblade', url: 'https://www.switchbladegaming.com/baldurs-gate-3/open-hand-monk-build/' },
      { label: 'bg3.wiki — Tavern Brawler', url: 'https://bg3.wiki/wiki/Tavern_Brawler' },
    ],
  ),
  'eldritch-knight-archer': m(
    'eldritch-knight-archer',
    'Viable',
    'Eldritch Knight 12 for Archer; EK Thrower/Tank for meta',
    'The Archer is powerful and consumable-heavy, but the consensus EK meta is the Tavern Brawler Thrower/tank. The app keeps the Archer as a distinct viable variant.',
    [
      { label: 'Gamestegy', url: 'https://gamestegy.com/post/bg3/1731/eldritch-knight-archer-build' },
      { label: 'Hack the Minotaur', url: 'https://hacktheminotaur.com/baldurs-gate-3/best-bg3-fighter-builds/' },
    ],
  ),
  'life-cleric': m(
    'life-cleric',
    'Core meta',
    'Life Cleric 12',
    'Core meta as a support, not personal DPS. The healing-trigger item package (Wapira’s Crown, Hellrider’s Pride, Boots of Aid and Comfort, Whispering Promise) is the optimized setup.',
    [
      { label: 'Hack the Minotaur', url: 'https://hacktheminotaur.com/baldurs-gate-3/ultimate-bg3-life-domain-cleric-build/' },
      { label: 'Switchblade', url: 'https://www.switchbladegaming.com/baldurs-gate-3/life-cleric-build/' },
    ],
  ),
  'moon-druid': m(
    'moon-druid',
    'Core meta',
    'Moon Druid 12 with Tavern Brawler',
    'The damage meta is Tavern Brawler + Wild Shape, not a no-TB utility Druid. The app now takes TB at 4, War Caster at 8, and uses Earth Myrmidon for grounded Thunder Strike.',
    [
      { label: 'Switchblade', url: 'https://www.switchbladegaming.com/baldurs-gate-3/moon-druid-build/' },
      { label: 'bg3.wiki — Grounded Thunder Strike', url: 'https://bg3.wiki/wiki/Grounded_Thunder_Strike' },
    ],
  ),
  'evocation-wizard': m(
    'evocation-wizard',
    'Viable',
    'Evocation Wizard 12',
    'Strong party-safe AoE and scroll coverage, but not the highest-ceiling meta. Sorlock has better action economy; Divination has better boss control.',
    [
      { label: 'Switchblade', url: 'https://www.switchbladegaming.com/baldurs-gate-3/evocation-wizard-build/' },
      { label: 'AlcastHQ', url: 'https://alcasthq.com/baldurs-gate-3-wizard-build/' },
    ],
  ),
  'wild-magic-sorcerer': m(
    'wild-magic-sorcerer',
    'Off-meta',
    'Wild Magic Sorcerer 12',
    'Playable and fun, but uncontrolled surges are the opposite of reliable optimization. Ring of Feywild Sparks is the build-defining item.',
    [
      { label: 'Hack the Minotaur', url: 'https://hacktheminotaur.com/baldurs-gate-3/ultimate-bg3-wild-magic-sorcerer-build/' },
      { label: 'Switchblade', url: 'https://www.switchbladegaming.com/baldurs-gate-3/sorcerer-build/' },
    ],
  ),
  'rakish-duelist': m(
    'rakish-duelist',
    'Viable',
    'Rogue 4 → Hexblade 5 → Swashbuckler 3',
    'The 5/7 Hexblade/Swashbuckler shell is published. Rogue first supplies early feats; Hexblade 5 supplies Extra Attack. It is no longer labelled as unpublished theorycraft.',
    [
      { label: 'PC Gamer', url: 'https://www.pcgamer.com/baldurs-gate-3-multiclass-builds/' },
      { label: 'EIP', url: 'https://eip.gg/bg3/builds/hexblade-5-swashbuckler-7/' },
    ],
  ),
  'twin-reaper': m(
    'twin-reaper',
    'Experimental',
    'Death Cleric 1 / Necromancy Wizard 11',
    'Reaper really does enable two-target single-target Necromancy cantrips, but the exact 1/11 shell is unvalidated. Death Cleric does not grant heavy armour.',
    [
      { label: 'bg3.wiki — Reaper', url: 'https://bg3.wiki/wiki/Reaper' },
      { label: 'EIP Necromancer comparison', url: 'https://eip.gg/bg3/builds/cleric-wizard-necromancer/' },
    ],
  ),
  lockadin: m(
    'lockadin',
    'Core meta',
    'Oathbreaker Paladin 7 / Warlock 5',
    'Core meta on Balanced/Tactician, where the triple-attack interaction works. On Honour Mode use Paladin 1–7 → Warlock 1–5 and do not plan around that interaction.',
    [
      { label: 'Gamestegy', url: 'https://gamestegy.com/post/bg3/874/lockadin-paladin-warlock-build' },
      { label: 'bg3.wiki — Deepened Pact', url: 'https://bg3.wiki/wiki/Deepened_Pact' },
    ],
  ),
  bardadin: m(
    'bardadin',
    'Core meta',
    'Swords Bard 6 → Vengeance Paladin 2 → Swords Bard 10',
    'The app now uses the published Gamestegy 2 Paladin / 10 Swords Bard build: Bard 6 for early Extra Attack, Paladin 2 for smites/heavy armour, then Bard 10 for Magical Secrets. The old 6/6 Aura of Protection version is a different Bardadin variant.',
    [
      { label: 'Gamestegy — Bardadin', url: 'https://gamestegy.com/post/bg3/886/bardadin-bard-paladin-build' },
      { label: 'bg3.wiki — Divine Smite', url: 'https://bg3.wiki/wiki/Divine_Smite_(reaction)' },
    ],
  ),
  'giant-barbarian': m(
    'giant-barbarian',
    'Core meta',
    'Giant Barbarian 10 / Fighter 2, or 6 / Thief 4 / Fighter 2',
    'The 10/2 version preserves Mighty Impel; 6/4/2 offers more bonus-action throws. Both are published, and both are Tavern Brawler + Strength-elixir builds.',
    [
      { label: 'PC Gamer', url: 'https://www.pcgamer.com/baldurs-gate-3-multiclass-builds/' },
      { label: 'Hack the Minotaur', url: 'https://hacktheminotaur.com/baldurs-gate-3/ultimate-bg3-giant-barbarian-build/' },
    ],
  ),
  'tempest-storm-sorcerer': m(
    'tempest-storm-sorcerer',
    'Viable',
    'Tempest Cleric 2 → Storm Sorcerer 10 (Cleric start for armour)',
    'S-tier burst ceiling with Wet + maximized lightning, but setup and Channel Divinity limits keep it below the most consistent picks. The app uses the Cleric-start armour variant; Sorcerer 1 first is the CON-save alternative.',
    [
      { label: 'Hack the Minotaur', url: 'https://hacktheminotaur.com/baldurs-gate-3/ultimate-bg3-storm-sorcery-sorcerer-build/' },
      { label: 'Gamestegy', url: 'https://gamestegy.com/post/bg3/1559/the-talos-dragonling-build' },
    ],
  ),
  bladesinger: m(
    'bladesinger',
    'Viable',
    'Bladesinger 12, or Bladesinger 10 / Paladin 2',
    'Pure 12 is a valid wizard interpretation. Weapon attacks remain DEX-based; Bladesong does not make them INT attacks. The app has been corrected to a DEX attack stat.',
    [
      { label: 'GameRant', url: 'https://gamerant.com/baldurs-gate-3-bg3-best-bladesinging-wizard-build-guide/' },
      { label: 'PC Gamer', url: 'https://www.pcgamer.com/baldurs-gate-3-multiclass-builds/' },
    ],
  ),
  'stars-druid': m(
    'stars-druid',
    'Viable',
    'Light Cleric 1 → Stars Druid 11',
    'Light Cleric 1 is the optimized 11/1 support shell; Life Cleric 1 is the safer heavy-armour alternative. Stars 7/Light 5 is the more Cleric-heavy variant.',
    [
      { label: 'AlcastHQ', url: 'https://alcasthq.com/best-bg3-circle-of-stars-build-guide/' },
      { label: 'Steam discussion', url: 'https://steamcommunity.com/app/1086940/discussions/0/598519418380672409/' },
    ],
  ),
  'light-cleric': m(
    'light-cleric',
    'Core meta',
    'Light Cleric 12',
    'Core meta as a radiant/debuff support. Warding Flare, Radiating Orbs and Spirit Guardians are the engine; it is not a personal-DPS S-tier.',
    [
      { label: 'Hack the Minotaur', url: 'https://hacktheminotaur.com/baldurs-gate-3/ultimate-bg3-light-cleric-build/' },
      { label: 'Switchblade', url: 'https://www.switchbladegaming.com/baldurs-gate-3/light-cleric-build/' },
    ],
  ),
  'divination-wizard': m(
    'divination-wizard',
    'Experimental',
    'Divination Wizard 8 / Sorcerer 4',
    'Portent is excellent, but the exact 8/4 shell is a custom optimization rather than a published consensus build. Treat the grade as a hypothesis.',
    [
      { label: 'Gamestegy', url: 'https://gamestegy.com/post/bg3/1822/divination-wizard-control-build' },
      { label: 'AlcastHQ', url: 'https://alcasthq.com/bg3-divination-school-wizard-build-guide/' },
    ],
  ),
  'ancients-paladin': m(
    'ancients-paladin',
    'Viable',
    'Ancients Paladin 12, or Ancients 10 / Hexblade 2',
    'A defensive support paladin, not a damage meta pick. The 10/2 variant adds Shield and short-rest slots; pure 12 keeps Improved Divine Smite.',
    [
      { label: 'Gamestegy', url: 'https://gamestegy.com/post/bg3/876/paladin-oath-of-ancients-build' },
      { label: 'Hack the Minotaur', url: 'https://hacktheminotaur.com/baldurs-gate-3/bg3-oath-of-the-ancients-paladin-build/' },
    ],
  ),
  'wild-magic-barbarian': m(
    'wild-magic-barbarian',
    'Viable',
    'Wild Magic Barbarian 8 / Thief 4, or pure 12',
    '8/4 is the action-economy version; pure 12 keeps the full Barbarian feature set. It is viable, but less consistent than Giant or Berserker.',
    [
      { label: 'Hack the Minotaur', url: 'https://hacktheminotaur.com/baldurs-gate-3/ultimate-bg3-wild-magic-barbarian-build/' },
      { label: 'AlcastHQ', url: 'https://alcasthq.com/bg3-wild-magic-barbarian-build/' },
    ],
  ),
  'lore-bard': m(
    'lore-bard',
    'Viable',
    'Lore Bard 12, or Hexblade 2 / Lore Bard 10',
    'Pure 12 is the support/scroll version; Hexblade 2 gives early Eldritch Blast, Shield and armour. It is a force multiplier, not a damage meta pick.',
    [
      { label: 'Gamestegy', url: 'https://gamestegy.com/post/bg3/986/lore-bard-build' },
      { label: 'Hack the Minotaur', url: 'https://hacktheminotaur.com/baldurs-gate-3/ultimate-bg3-college-of-lore-bard-build/' },
    ],
  ),
  'shadow-monk': m(
    'shadow-monk',
    'Viable',
    'Shadow Monk 6 → Thief 3 → Shadow Monk 3',
    'Excellent stealth/control, but not Open Hand’s damage. The optimized unarmed version uses Tavern Brawler + Hill/Cloud Giant Strength; the DEX weapon version is the alternative.',
    [
      { label: 'Gamestegy', url: 'https://gamestegy.com/post/bg3/983/way-of-shadow-monk-build' },
      { label: 'Game-Rack', url: 'https://game-rack.com/en/articles/en-bg3-monk-subclasses-compared-1339' },
    ],
  ),
  'glamour-bard': m(
    'glamour-bard',
    'Viable',
    'Glamour Bard 12, or Glamour 6 / Hexblade 6',
    'A support niche with temporary HP and bonus-action Command. Pure 12 sacrifices personal damage; the 6/6 variant adds a damage engine.',
    [
      { label: 'GameRant', url: 'https://gamerant.com/baldurs-gate-3-best-college-of-glamour-bard-build/' },
      { label: 'Hack the Minotaur', url: 'https://hacktheminotaur.com/baldurs-gate-3/best-bg3-bard-build-ranking/' },
    ],
  ),
  'hunter-ranger': m(
    'hunter-ranger',
    'Viable',
    'Hunter 11 / War Cleric 1 for the archer; Barbarian 1 only for Minsc flavour',
    'The app uses War Cleric 1 for the archer. The 11/1 Barbarian version is a melee Minsc build, not an optimized bow build. War Priest supplies bonus-action attacks.',
    [
      { label: 'Gamestegy archer', url: 'https://gamestegy.com/post/bg3/1607/hunter-ranger-archer-build' },
      { label: 'Gamestegy Minsc', url: 'https://gamestegy.com/post/bg3/1801/minsc-build-the-stone-berserker' },
    ],
  ),
  'arcane-archer': m(
    'arcane-archer',
    'Viable',
    'Arcane Archer 11 / War Cleric 1',
    'War Priest supplies bonus-action attacks and is generally preferred to the level-12 Fighter feat. Pure 12 remains the simple alternative.',
    [
      { label: 'PC Gamer', url: 'https://www.pcgamer.com/baldurs-gate-3-multiclass-builds/' },
      { label: 'Gamestegy', url: 'https://gamestegy.com/post/bg3/1587/arcane-archer-build' },
    ],
  ),
  'draconic-sorcerer': m(
    'draconic-sorcerer',
    'Viable',
    'Draconic Sorcerer 12',
    'A durable pure-class Sorcerer with high-level spells, but Sorlock is more efficient over a full day. Red/Gold fire ancestry is the straightforward damage choice.',
    [
      { label: 'Hack the Minotaur', url: 'https://hacktheminotaur.com/baldurs-gate-3/ultimate-bg3-draconic-bloodline-sorcerer-build/' },
      { label: 'Switchblade', url: 'https://www.switchbladegaming.com/baldurs-gate-3/sorcerer-build/' },
    ],
  ),
  'tank-rogue': m(
    'tank-rogue',
    'Off-meta',
    'Thief 11 / Tempest Cleric 1',
    'The dedicated Tank Rogue is a STR/Heavy Armour Master defensive niche, not a DEX/Life build. The app has been corrected to that published setup.',
    [
      { label: 'Gamestegy', url: 'https://gamestegy.com/post/bg3/1788/tank-rogue' },
      { label: 'bg3.wiki — Heavy Armour Master', url: 'https://bg3.wiki/wiki/Heavy_Armour_Master' },
    ],
  ),
  'drunken-master': m(
    'drunken-master',
    'Off-meta',
    'Drunken Master 9 / Thief 3 for TB; 8 / Thief 4 for weapon version',
    'Open Hand and Shadow are stronger. The TB/unarmed version uses Hill/Cloud Giant Strength; the weapon version is DEX-based and uses Crimson Mischief.',
    [
      { label: 'Gamestegy', url: 'https://gamestegy.com/post/bg3/1818/bg3-drunken-master-monk-build' },
      { label: 'Hack the Minotaur', url: 'https://hacktheminotaur.com/baldurs-gate-3/best-subclasses-baldurs-gate-3/' },
    ],
  ),
  'beast-master-ranger': m(
    'beast-master-ranger',
    'Off-meta',
    'Ranger 11 / War Cleric 1',
    'The companion is useful, but published Beast Master builds favor a Cleric dip over Fighter. The app has been updated to War Cleric 1; pure Ranger 12 is the third-feat alternative.',
    [
      { label: 'Gamestegy', url: 'https://gamestegy.com/post/bg3/1008/ranger-beast-master-build' },
      { label: 'AlcastHQ', url: 'https://alcasthq.com/bg3-beast-master-ranger-build-guide/' },
    ],
  ),
  swashbuckler: m(
    'swashbuckler',
    'Viable',
    'Swashbuckler 4 / Battle Master 8, or Swashbuckler 7 / Hexblade 5',
    'Pure Rogue 12 is comfortable but not the ceiling. The app keeps a pure-Rogue version for simplicity and marks it viable rather than meta.',
    [
      { label: 'AlcastHQ', url: 'https://alcasthq.com/bg3-swashbuckler-rogue-build-guide/' },
      { label: 'PC Gamer', url: 'https://www.pcgamer.com/baldurs-gate-3-multiclass-builds/' },
    ],
  ),
  'trickery-cleric': m(
    'trickery-cleric',
    'Off-meta',
    'Trickery Cleric 12',
    'A roleplay/Shadowheart pick with Invoke Duplicity utility. Life and Light are stronger min/max choices.',
    [
      { label: 'Hack the Minotaur', url: 'https://hacktheminotaur.com/baldurs-gate-3/best-bg3-cleric-builds/' },
      { label: 'AlcastHQ', url: 'https://alcasthq.com/bg3-trickery-domain-cleric-build-guide/' },
    ],
  ),
  'champion-fighter': m(
    'champion-fighter',
    'Viable',
    'Champion Fighter 12, or Berserker 5 / Thief 4 / Champion 3',
    'Pure Champion is viable but not top meta; its best use is often the three-level dip in the Throwzerker. A Tavern Brawler pure-Champion thrower is strong but lacks bonus-action throws.',
    [
      { label: 'Hack the Minotaur', url: 'https://hacktheminotaur.com/baldurs-gate-3/ultimate-bg3-champion-fighter-build/' },
      { label: 'PC Gamer', url: 'https://www.pcgamer.com/baldurs-gate-3-multiclass-builds/' },
    ],
  ),
  'four-elements-monk': m(
    'four-elements-monk',
    'Off-meta',
    'Four Elements 9 / Thief 3',
    'The optimized version uses Tavern Brawler + Hill/Cloud Giant Strength and Thief’s bonus action, but the subclass remains below Open Hand and Shadow.',
    [
      { label: 'Gamestegy', url: 'https://gamestegy.com/post/bg3/982/four-elements-monk-build' },
      { label: 'Hack the Minotaur', url: 'https://hacktheminotaur.com/baldurs-gate-3/best-subclasses-baldurs-gate-3/' },
    ],
  ),
  'arcane-trickster': m(
    'arcane-trickster',
    'Viable',
    'Arcane Trickster 12',
    'A water-bottle/Mage Hand control build: the hand flanks for Sneak Attack and throws bottles to apply Wet, then cold cantrips and scrolls exploit the doubled damage. It is a utility pick, not a top DPS build.',
    [
      { label: 'Switchblade', url: 'https://www.switchbladegaming.com/baldurs-gate-3/arcane-trickster-build/' },
      { label: 'bg3.wiki — Mage Hand Legerdemain', url: 'https://bg3.wiki/wiki/Mage_Hand_Legerdemain' },
      { label: 'Gamestegy', url: 'https://gamestegy.com/post/bg3/860/arcane-trickster-build' },
    ],
  ),
  'rivington-rat': m(
    'rivington-rat',
    'Viable',
    'Eldritch Knight 12 (archer)',
    'Corrected from an inaccurate Thief/Cleric interpretation: the Rivington Rat is a 12 Eldritch Knight archer. The exact Reddit thread is still unmatched, so this is a clean implementation of the corrected split rather than a transcription of the original post.',
    [
      { label: 'Gamestegy — Eldritch Knight Archer', url: 'https://gamestegy.com/post/bg3/1731/eldritch-knight-archer-build' },
      { label: 'bg3.wiki — Eldritch Knight', url: 'https://bg3.wiki/wiki/Eldritch_Knight' },
      { label: 'bg3.wiki — Extra Attack', url: 'https://bg3.wiki/wiki/Extra_Attack' },
    ],
  ),
  'rat-bat': m(
    'rat-bat',
    'Viable',
    'Hexblade 9 / Hunter 3',
    'A published build-around for the Rat Bat’s damage rider, Hexblade’s Curse and Horde Breaker. Strong with the right gear, but not a general-purpose meta shell.',
    [
      { label: 'Gamestegy — Rat Bat', url: 'https://gamestegy.com/post/bg3/1790/hexblade-hunter' },
      { label: 'bg3.wiki — Rat Bat', url: 'https://bg3.wiki/wiki/Rat_Bat' },
    ],
  ),
  'battle-master': m(
    'battle-master',
    'Viable',
    'Battle Master 12',
    'A strong, simple Fighter with Trip Attack, Precision and Action Surge. Pure 12 is viable; Battle Master is also a premium dip for other martial builds.',
    [
      { label: 'Gamestegy — Battle Master', url: 'https://gamestegy.com/post/bg3/971/battle-master-build-tactical-fighter' },
      { label: 'Switchblade — Battle Master', url: 'https://www.switchbladegaming.com/baldurs-gate-3/battle-master-fighter-build/' },
    ],
  ),
  'shadow-blade-bardadin': m(
    'shadow-blade-bardadin',
    'Viable',
    'Sorcerer 3 → Swords Bard 6 → Vengeance Paladin 2 → Sorcerer 4',
    'A published Shadow Blade variant. The weapon arrives at Sorcerer 3, Extra Attack at Bard 6 and the reaction smite at Paladin 2. It gives up Magical Secrets, Counterspell and Aura of Protection for metamagic, so it is viable rather than a replacement for the standard Bardadin.',
    [
      { label: 'Gamestegy — Shadow Blade Bardadin', url: 'https://gamestegy.com/post/bg3/1601/shadow-blade-bardadin-build' },
      { label: 'bg3.wiki — Shadow Blade', url: 'https://bg3.wiki/wiki/Shadow_Blade' },
    ],
  ),
  'nature-cleric': m(
    'nature-cleric',
    'Viable',
    'Storm Sorcerer 1 (respec first) → Nature Cleric 11',
    'A published Nature Domain shell with Shillelagh, Spike Growth and Spirit Guardians. Sorcerer 1 is a CON-save/concentration and mobility dip; pure Life/Light remain stronger general support picks, but this has real control and strong early weapons.',
    [
      { label: 'Gamestegy — Nature Cleric', url: 'https://gamestegy.com/post/bg3/1544/nature-cleric-build' },
      { label: 'bg3.wiki — Shillelagh', url: 'https://bg3.wiki/wiki/Shillelagh' },
      { label: 'bg3.wiki — Dampen Elements', url: 'https://bg3.wiki/wiki/Dampen_Elements' },
    ],
  ),
  'eldritch-charger': m(
    'eldritch-charger',
    'Viable',
    'Eldritch Knight 12',
    'The published two-handed Eldritch Knight uses Booming Blade + War Magic, Fighter 11 Extra Attack and Great Weapon Master. The app uses the Strength-elixir setup; the natural-STR version is the consumable-free alternative. EK thrower/tank remains the broader consensus shell.',
    [
      { label: 'Gamestegy — Two-Hander Eldritch Knight', url: 'https://gamestegy.com/post/bg3/1605/two-handed-eldritch-knight-build' },
      { label: 'bg3.wiki — War Magic', url: 'https://bg3.wiki/wiki/War_Magic' },
      { label: 'bg3.wiki — Booming Blade', url: 'https://bg3.wiki/wiki/Booming_Blade' },
    ],
  ),
  'double-ambusher': m(
    'double-ambusher',
    'Viable',
    'Gloomstalker 5 → Thief 4 → Battle Master 3',
    'A published dual hand-crossbow build. The extra Thief bonus action and Action Surge produce a strong opening volley without Assassin’s surprise dependency. It is below the Assassin shell in first-round deletion but more consistent after the opener.',
    [
      { label: 'Gamestegy — Dual Hand Crossbow', url: 'https://gamestegy.com/post/bg3/863/thief-sharpshooter-rogue-build' },
      { label: 'bg3.wiki — Extra Attack', url: 'https://bg3.wiki/wiki/Extra_Attack' },
    ],
  ),
  rimetender: m(
    'rimetender',
    'Experimental',
    'Arcane Trickster 4 → Evocation Wizard 8',
    'Original theorycraft: Mage Hand delivers water bottles, then Sculpt Spells makes Ice Storm safe for the party. The mechanics are real, but the exact 8/4 shell is unvalidated and Ice Storm does not arrive until level 11.',
    [
      { label: 'bg3.wiki — Mage Hand Legerdemain', url: 'https://bg3.wiki/wiki/Mage_Hand_Legerdemain' },
      { label: 'bg3.wiki — Sculpt Spells', url: 'https://bg3.wiki/wiki/Sculpt_Spells' },
      { label: 'bg3.wiki — Ice Storm', url: 'https://bg3.wiki/wiki/Ice_Storm' },
    ],
  ),
  'storm-thief': m(
    'storm-thief',
    'Experimental',
    'Arcane Trickster 3 → Storm Sorcerer 1 → Arcane Trickster 9 → Storm Sorcerer 3',
    'Original theorycraft: Mage Hand applies Wet, then Twinned/Quickened Ray of Frost exploits it. The metamagic is real but arrives at levels 11–12; the exact 9/3 shell is unproven and its DEX/CHA/INT split costs consistency.',
    [
      { label: 'bg3.wiki — Twinned Spell', url: 'https://bg3.wiki/wiki/Metamagic:_Twinned_Spell' },
      { label: 'bg3.wiki — Storm Sorcery', url: 'https://bg3.wiki/wiki/Storm_Sorcery' },
      { label: 'bg3.wiki — Mage Hand Legerdemain', url: 'https://bg3.wiki/wiki/Mage_Hand_Legerdemain' },
    ],
  ),
  'storm-acuity-controller': m(
    'storm-acuity-controller',
    'Viable',
    'Storm Sorcerer 11 / Hexblade 1',
    'A published Gamestegy build credited to Grousedrum. It has an S-tier ceiling but depends on contested item triggers and can damage/debuff its own frontline, so the meta label stays Viable rather than Core meta.',
    [
      { label: 'Gamestegy — Storm Acuity Controller', url: 'https://gamestegy.com/post/bg3/1722/storm-acuity-controller' },
      { label: 'bg3.wiki — Gloves of Battlemage’s Power', url: 'https://bg3.wiki/wiki/Gloves_of_Battlemage%27s_Power' },
      { label: 'bg3.wiki — Hat of Storm Scion’s Power', url: 'https://bg3.wiki/wiki/Hat_of_Storm_Scion%27s_Power' },
    ],
  ),
  'abjuration-tank': m(
    'abjuration-tank',
    'Viable',
    'Draconic Sorcerer 1 → Tempest Cleric 1 → Abjuration Wizard 10',
    'A published Gamestegy defensive shell. Arcane Ward, Projected Ward, Armour of Agathys and Fire Shield are real mechanics; the build does not require the Arcane Ward duplication exploit, but it is a party-support tank rather than a general damage pick.',
    [
      { label: 'Gamestegy — Abjuration Wizard: Ultimate Tank', url: 'https://gamestegy.com/post/bg3/995/abjuration-wizard-build' },
      { label: 'bg3.wiki — Arcane Ward', url: 'https://bg3.wiki/wiki/Arcane_Ward' },
      { label: 'bg3.wiki — Projected Ward', url: 'https://bg3.wiki/wiki/Projected_Ward' },
    ],
  ),
  'cold-sorcerer': m(
    'cold-sorcerer',
    'Viable',
    'Tempest Cleric 1 → Draconic Sorcerer 11 (12 Sorcerer if Wet is supplied)',
    'A published Gamestegy cold cantrip build. Create Water, Twinned/Quickened Ray of Frost and cantrip-damage gear give it efficient damage; it is strong but attack-roll and item dependent.',
    [
      { label: 'Gamestegy — Best Cold Sorcerer Build', url: 'https://gamestegy.com/post/bg3/998/cold-sorcerer-build' },
      { label: 'bg3.wiki — Gemini Gloves', url: 'https://bg3.wiki/wiki/Gemini_Gloves' },
      { label: 'bg3.wiki — Potent Robe', url: 'https://bg3.wiki/wiki/Potent_Robe' },
    ],
  ),
  'fire-sorlock': m(
    'fire-sorlock',
    'Viable',
    'Red Draconic Sorcerer 6 → Fiend Warlock 1 → Sorcerer 11',
    'A published Honour Mode guide by Prestigious_Juice341. Scorching Ray, Hat of Fire Acuity, Extended Command and a contested item package give it an S-tier ceiling, but the hat and several Act 3 items are mandatory enough to keep it out of Core meta.',
    [
      { label: 'Reddit — Honor Mode 11/1 Fire Sorlock', url: 'https://www.reddit.com/r/BG3Builds/comments/196mpii/honor_mode_111_fire_sorlock_complete_build_guide/' },
      { label: 'bg3.wiki — Hat of Fire Acuity', url: 'https://bg3.wiki/wiki/Hat_of_Fire_Acuity' },
    ],
  ),
  'frostbite-trickster': m(
    'frostbite-trickster',
    'Viable',
    'Rogue 5 → Fighter 1 → Arcane Trickster 9 → Divination Wizard 2',
    'A published Patch 8 Arcane Trickster guide. The 1/9/2 split, Frozen vulnerability and Mage Hand interactions are real, but several interactions are unusual/buggy and the build needs a cold partner for its best burst.',
    [
      { label: 'Reddit — Frostbite Trickster (Patch 8)', url: 'https://www.reddit.com/r/BG3Builds/comments/1jyvtkq/frostbite_trickster_an_arcane_trickster_patch_8/' },
      { label: 'bg3.wiki — Frozen', url: 'https://bg3.wiki/wiki/Frozen_(condition)' },
    ],
  ),
  'control-martial': m(
    'control-martial',
    'Viable',
    'Fighter 1 → Wizard 1 → Swords Bard 10 (respec at level 8)',
    'A published all-purpose 10/1/1 build by Prestigious_Juice341. Helmet of Arcane Acuity, Band of the Mystic Scoundrel and 31+ DC give it elite control, but the respec and contested gear make it a specialized rather than universal pick.',
    [
      { label: 'Reddit — The Control Martial 10/1/1', url: 'https://www.reddit.com/r/BG3Builds/comments/17y9kyp/the_control_martial_allpurpose_1011_swords_bard/' },
      { label: 'bg3.wiki — Band of the Mystic Scoundrel', url: 'https://bg3.wiki/wiki/Band_of_the_Mystic_Scoundrel' },
    ],
  ),
  'radiant-orb-cleric': m(
    'radiant-orb-cleric',
    'Viable',
    'Storm Sorcerer 1 → Stars Druid 2 → Light Cleric 9',
    'The linked post is a question rather than a guide. This entry follows the thread’s “meta” 1 Sorc/2 Stars/9 Cleric answer and Mobile/Alert suggestion, with other variants documented in the text. It is a community-answer implementation, not an authored build transcription.',
    [
      { label: 'Reddit — Radiant Orb discussion', url: 'https://www.reddit.com/r/BG3Builds/comments/1orqukk/radiant_orb_build/' },
      { label: 'Reddit comment — 1/2/9 answer', url: 'https://www.reddit.com/r/BG3Builds/comments/1orqukk/radiant_orb_build/nns8cqa/' },
    ],
  ),
  'thunder-blood-barbarian': m(
    'thunder-blood-barbarian',
    'Off-meta',
    'Wildheart Barbarian 8 / Thief 3 / Fighter 1',
    'A published martial-control guide with a DEX and STR path. The DEX prose lists 13 levels, so the app normalizes it to 8/1/3 while preserving Tiger Heart, Wolverine, Fighter and Thief; the STR 10/2 path is a separate entry.',
    [
      { label: 'Reddit — Thunder Blood Barbarian', url: 'https://www.reddit.com/r/BG3Builds/comments/1b28upq/thunder_blood_barbarian_build_guide/' },
      { label: 'bg3.wiki — Reverberation', url: 'https://bg3.wiki/wiki/Reverberation_(condition)' },
    ],
  ),
  'thunder-blood-barbarian-str': m(
    'thunder-blood-barbarian-str',
    'Viable',
    'Fighter 1 → Wildheart Barbarian 10 → Fighter 2',
    'The clean STR path from the same guide. Tiger’s Bloodlust, Great Weapon Master, Aspect of the Tiger and Action Surge are real synergies; it is strong but gear/setup dependent and not a universal meta pick.',
    [
      { label: 'Reddit — Thunder Blood Barbarian (STR path)', url: 'https://www.reddit.com/r/BG3Builds/comments/1b28upq/thunder_blood_barbarian_build_guide/' },
      { label: 'bg3.wiki — Drakethroat Glaive', url: 'https://bg3.wiki/wiki/Drakethroat_Glaive' },
    ],
  ),
  'goomba-stomp': m(
    'goomba-stomp',
    'Off-meta',
    'Monk 2 → Thief 4 → Wildheart Barbarian 5 → Four Elements Monk 3',
    'The linked post supplies the Hamarhraft/Step of the Wind mechanics but no class split. The app uses FalkorIsBad’s comment completion and labels it as such; it is an intentionally tedious meme build, not an optimization recommendation.',
    [
      { label: 'Reddit — The Monk Goomba Stomp Build', url: 'https://www.reddit.com/r/BG3Builds/comments/15j0qni/the_monk_goomba_stomp_build/' },
      { label: 'Reddit comment — class completion', url: 'https://www.reddit.com/r/BG3Builds/comments/15j0qni/the_monk_goomba_stomp_build/jxc8nwz/' },
      { label: 'bg3.wiki — Hamarhraft', url: 'https://bg3.wiki/wiki/Hamarhraft' },
    ],
  ),
  bowsinger: m(
    'bowsinger',
    'Viable',
    'Bladesinger 6 → Fighter 1 → War Cleric 1 → Sorcerer 4',
    'A published consumable-heavy control archer. Arcane Acuity, Band of the Mystic Scoundrel and Titanstring arrows are real synergies, but the build needs extensive consumables and respecs and is not the same as the pure Bladesinger entry.',
    [
      { label: 'Reddit — Bowsinger: A Control Archer Guide', url: 'https://www.reddit.com/r/BG3Builds/comments/1n5k07h/bowsinger_a_control_archer_guide/' },
      { label: 'bg3.wiki — Band of the Mystic Scoundrel', url: 'https://bg3.wiki/wiki/Band_of_the_Mystic_Scoundrel' },
    ],
  ),
  nightbringer: m(
    'nightbringer',
    'Viable',
    'Draconic Sorcerer 4 → Great Old One Warlock 2 → Sorcerer 6 → Champion Fighter 4',
    'A video-era Sorcerer/Warlock/Fighter crit build. The timestamps and mirrored guide support the 6/2/4 progression, but the mirrored text has subclass contradictions and the build predates Patch 8, so it is not labelled Core meta.',
    [
      { label: 'YouTube — Nightbringer', url: 'https://www.youtube.com/watch?v=6qwZLSOJz0c' },
      { label: 'GitHub mirror — Nightbringer guide', url: 'https://github.com/David-c0degeek/bg3-builds/blob/main/Nightbringer%20SorLock%20by%20sin%20tee.md' },
      { label: 'bg3.wiki — Spell Sniper', url: 'https://bg3.wiki/wiki/Spell_Sniper' },
    ],
  ),
  'giant-barb-archer': m(
    'giant-barb-archer',
    'Viable',
    'Giant Barbarian 6 → Thief 4 → Fighter 2',
    'A published EIP generalist plan from the elemental-archer workshop. Elemental Cleaver works on ranged weapons, and the 6/4/2 split is confirmed by the planner link; the post’s other elemental/Technical variants are separate builds, not assumed here.',
    [
      { label: 'Reddit — Giant Barb Elemental Archer', url: 'https://www.reddit.com/r/BG3Builds/comments/1lwoids/giant_barb_the_elemental_terrain_archer_you_didnt/' },
      { label: 'EIP generalist planner', url: 'https://eip.gg/bg3/build-planner/?buildId=cmcr2tflu00j4m7ly7urlqzml' },
      { label: 'bg3.wiki — Elemental Cleaver', url: 'https://bg3.wiki/wiki/Elemental_Cleaver' },
    ],
  ),
}

export const META_STATUS_ORDER: MetaStatus[] = ['Core meta', 'Viable', 'Off-meta', 'Experimental']

export function getMetaStatus(buildId: string): MetaStatus {
  return META_AUDIT[buildId]?.status ?? 'Viable'
}

export function isCoreMeta(buildId: string): boolean {
  return getMetaStatus(buildId) === 'Core meta'
}

export const META_AUDIT_NOTE =
  'Meta labels are based on published Patch 8 guides and community discussion. “Core meta” means a common high-ceiling full-party choice; “Viable” means strong but not the consensus optimum; “Off-meta” means a niche/roleplay pick; “Experimental” means the exact shell is unvalidated.'
