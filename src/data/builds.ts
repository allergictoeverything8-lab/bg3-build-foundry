import type { Build, GearItem, LevelStep } from '../types'
import { EXTRA_BUILDS } from './builds-extra'
import { COMMUNITY_BUILDS } from './builds-community'
import { VARIANT_BUILDS } from './builds-variants'
import { NAMED_BUILDS } from './builds-named'
import { LINKED_BUILDS } from './builds-linked'

const lv = (level: number, title: string, picks: string[], note?: string): LevelStep => ({
  level,
  title,
  picks,
  note,
})

const g = (
  slot: string,
  name: string,
  act: 1 | 2 | 3,
  source: string,
  note?: string,
  alternatives?: string[],
  optional = false,
): GearItem => ({ slot, name, act, source, note, alternatives, optional })

/** Single-class leveling helper: picks are keyed by class level. */
const sc = (
  className: string,
  subclass: string,
  subclassLevel: number,
  picks: Record<number, string[]>,
  notes: Record<number, string> = {},
): LevelStep[] =>
  Array.from({ length: 12 }, (_, index) => {
    const level = index + 1
    return lv(
      level,
      `${className} ${level}${level === subclassLevel ? ` — ${subclass}` : ''}`,
      picks[level] ?? ['Class feature'],
      notes[level],
    )
  })

export const BASE_BUILDS: Build[] = [
  {
    id: 'throwzerker',
    name: 'The Throwzerker',
    tagline: 'Tavern Brawler barbarian who turns every weapon into a returning guided missile.',
    companion: 'Karlach',
    split: 'Barbarian 5 / Rogue 4 / Fighter 3',
    classes: [
      { className: 'Barbarian', subclass: 'Berserker', levels: 5 },
      { className: 'Rogue', subclass: 'Thief', levels: 4 },
      { className: 'Fighter', subclass: 'Battle Master', levels: 3 },
    ],
    race: ['Duergar', 'Githyanki', 'Half-Orc'],
    background: 'Outlander',
    difficulty: 'Moderate',
    tier: 'S',
    power: 98,
    ratings: { damage: 100, survivability: 82, utility: 45, earlyGame: 60 },
    roles: ['Frontline', 'Melee DPS'],
    primaryAbility: 'STR',
    secondaryAbility: 'CON',
    pointBuy: { STR: 15, DEX: 14, CON: 14, INT: 8, WIS: 10, CHA: 10 },
    feats: ['4: Tavern Brawler (+1 STR)', '9: +2 STR (20)', '12: — (Fighter 3)'],
    damageType: 'Piercing / bludgeoning (thrown weapons)',
    overview:
      'The highest sustained martial damage in the game. Tavern Brawler adds your Strength modifier to thrown attack and damage rolls twice, and thrown weapons benefit from every generic martial damage rider. Thief’s extra bonus action and Battle Master manoeuvres give you an absurd number of throws per round.',
    mechanics: [
      'Tavern Brawler is the engine: take it at level 4 and put the +1 into STR, reaching 18 immediately.',
      'Thrown weapons use your Strength, so gear and elixirs that boost throwing apply to every attack.',
      'Thief gives a second bonus action, which means an extra Frenzied Throw or off-hand attack each turn.',
      'Rage damage, Reckless Attack and Battle Master precision make the attack rolls land as hard as they hit.',
    ],
    combos: [
      {
        name: 'Returning Pike loop',
        description:
          'The Returning Pike comes back after every throw, so you never need ammunition or a second weapon. Use Frenzied Throw and the Thief bonus action to throw it repeatedly.',
      },
      {
        name: 'Returning Pike basics',
        description:
          'The Returning Pike has Homing Weapon, so it returns to your hand after every throw. You never spend an action picking it up or re-equipping it. A normal dropped or thrown weapon does not get this benefit.',
      },
      {
        name: 'Hasted artillery',
        description:
          'Haste gives one extra action per turn. Outside Honour Mode it can be a full throwing sequence; in Honour Mode it is one extra attack. Action Surge, by contrast, keeps Extra Attack in Honour Mode.',
      },
    ],
    leveling: [
      lv(1, 'Barbarian 1', ['Rage'], 'Play as a normal ranged/melee hybrid until Tavern Brawler.'),
      lv(2, 'Barbarian 2', ['Reckless Attack', 'Danger Sense']),
      lv(3, 'Barbarian 3 — Berserker', ['Frenzy', 'Frenzied Strike / Enraged Throw']),
      lv(4, 'Barbarian 4', ['Feat: Tavern Brawler (+1 STR)'], '17 → 18 STR. The build starts here.'),
      lv(5, 'Barbarian 5', ['Extra Attack', 'Fast Movement'], 'First major power spike.'),
      lv(6, 'Rogue 1', ['Sneak Attack', 'Expertise: Athletics']),
      lv(7, 'Rogue 2', ['Cunning Action']),
      lv(8, 'Rogue 3 — Thief', ['Fast Hands', 'Second bonus action']),
      lv(9, 'Rogue 4', ['Feat: +2 STR'], '20 STR without any party resources.'),
      lv(10, 'Fighter 1', ['Defence fighting style', 'Second Wind']),
      lv(11, 'Fighter 2', ['Action Surge']),
      lv(12, 'Fighter 3 — Battle Master', ['Manoeuvres: Precision Attack, Trip Attack, Menacing Attack']),
    ],
    gear: [
      g('Weapon', 'Returning Pike', 1, 'Grat the Trader, Goblin Camp', 'Returns after every throw. This is the build’s Act 1 engine.', ['Any heavy thrown weapon']),
      g('Helmet', 'Haste Helm', 1, 'Moss-Covered Chest, Blighted Village', 'Start combat with Momentum — excellent for reaching the backline on turn one.', undefined, true),
      g('Cloak', 'Cloak of Protection', 2, 'Quartermaster Tulli, Last Light Inn', '+1 AC and saves; useful on any frontline.', ['Ring of Protection']),
      g('Weapon', 'Nyrulna', 3, 'Win Akabi’s jackpot, Circus of the Last Days', 'Legendary returning trident with thunder damage. Best-in-slot.', ['Dwarven Thrower']),
      g('Consumable', 'Elixir of Bloodlust', 1, 'Craft or buy from alchemists', 'An extra action on a kill turns cleanup rounds into a second combat phase.', ['Elixir of the Colossus']),
    ],
    earlyGame: {
      summary:
        'Before Tavern Brawler at level 4 the build is a normal barbarian. Use a bow or a two-handed weapon, keep Rage for fights where you will be focused, and do not waste throws until Tavern Brawler and the Returning Pike are both available.',
      tips: [
        'Rage is most efficient against multiple small hits, not one big boss attack — save it for crowded fights.',
        'Buy or steal the Returning Pike as soon as you can reach the Goblin Camp; it is the cheapest power spike in the game.',
        'Reckless Attack is usually worth it, but turn it off against enemies that can stun or paralyse you.',
        'If Hag’s Hair goes here, take +1 STR before level 4 so Tavern Brawler takes you to 18.',
      ],
      powerSpikes: [
        { level: 4, note: 'Tavern Brawler: +2 to hit/damage on every throw and a new damage band.' },
        { level: 5, note: 'Extra Attack doubles your damage; Fast Movement helps you reach high-value targets.' },
        { level: 8, note: 'Thief’s extra bonus action adds another throw every round.' },
        { level: 11, note: 'Action Surge: one encounter-ending burst turn per short rest.' },
      ],
    },
    provides: [],
    wants: ['Haste', 'Wet', 'Bless', 'Aura of Protection'],
    synergyTags: ['throw', 'tb', 'martial', 'str', 'extra-attack', 'frontline', 'action-surge'],
    resourceFit: {
      hair: { value: 5, ability: 'STR', why: '17 → 18 STR at level 4: a full modifier breakpoint for the build that carries Act 1.' },
      vigour: { value: 5, ability: 'STR', why: '+2 STR is at its best on a Tavern Brawler thrower: more attack, more damage, more carry weight.' },
      mirror: { value: 5, ability: 'STR', why: '22 STR with the Mirror pushes an already dominant damage dealer into overkill.' },
    },
    pros: [
      'Top-tier sustained and burst damage from Act 1 onward.',
      'Very forgiving: Rage resistance and high HP make positioning mistakes survivable.',
      'Uses common items and does not need a specific legendary to function.',
    ],
    cons: [
      'Almost no party utility or ranged crowd control.',
      'Throws can scatter enemies or cause friendly fire if you are careless.',
      'Needs short rests for Rage and Action Surge; weaker in long, back-to-back encounters.',
    ],
    sources: [
      { label: 'Gamestegy — build database', url: 'https://gamestegy.com/bg3/builds' },
      { label: 'PC Gamer — Patch 8 build guide', url: 'https://www.pcgamer.com/baldurs-gate-3-multiclass-builds/' },
    ],
  },
  {
    id: 'sorlock',
    name: 'The Sorlock',
    tagline: 'Warlock short-rest slots fuel Sorcerer metamagic and an Eldritch Blast that never misses.',
    companion: 'Wyll',
    split: 'Sorcerer 10 / Warlock 2',
    classes: [
      { className: 'Sorcerer', subclass: 'Draconic Bloodline', levels: 10 },
      { className: 'Warlock', subclass: 'The Fiend', levels: 2 },
    ],
    race: ['Asmodeus Tiefling', 'Drow', 'High Half-Elf'],
    background: 'Charlatan',
    difficulty: 'Moderate',
    tier: 'S',
    power: 96,
    ratings: { damage: 94, survivability: 68, utility: 88, earlyGame: 72 },
    roles: ['Caster DPS', 'Controller', 'Face'],
    primaryAbility: 'CHA',
    secondaryAbility: 'CON',
    pointBuy: { STR: 8, DEX: 14, CON: 14, INT: 8, WIS: 10, CHA: 15 },
    feats: ['6: +1 CHA / +1 CON (18 CHA)', '10: +2 CHA (20)', '12: — (Sorcerer 10)'],
    damageType: 'Force (Eldritch Blast) / Fire',
    overview:
      'The most efficient caster in the game. Eldritch Blast with Agonizing Blast is a scaling, force-damage attack that does not care about enemy resistances, while Sorcerer levels turn Warlock slots into sorcery points and metamagic. Quickened Spell lets you blast and still control the room.',
    mechanics: [
      'Warlock slots recover on a short rest and convert into sorcery points, giving you more Quickened casts per day than a pure Sorcerer.',
      'Agonizing Blast adds your Charisma modifier to each Eldritch Blast beam, so CHA is attack, damage and save DC in one stat.',
      'Quickened Spell turns a levelled spell into a bonus action, enabling Haste + Eldritch Blast or Hold Person + Eldritch Blast in the same turn.',
      'Draconic Bloodline adds HP and AC, which smooths out the Sorcerer’s fragile early levels.',
    ],
    combos: [
      {
        name: 'Quickened control',
        description:
          'Cast Hold Person or Hypnotic Pattern as a bonus action via Quickened Spell, then fire Eldritch Blast at the priority target. The party can focus the controlled target while it is disabled.',
      },
      {
        name: 'Twin Haste',
        description:
          'Twinned Spell Haste on two martials is the strongest party-wide damage button available to this build. Protect concentration with Aura of Protection or War Caster.',
      },
      {
        name: 'Slot battery',
        description:
          'Take a short rest before a boss, convert the two Warlock slots into sorcery points, and enter the fight with extra metamagic fuel.',
      },
    ],
    leveling: [
      lv(1, 'Warlock 1 — The Fiend', ['Eldritch Blast', 'Hex', 'Dark One’s Blessing'], 'Warlock start for the strongest level 1 cantrip.'),
      lv(2, 'Warlock 2', ['Agonizing Blast', 'Repelling Blast', 'Second Warlock slot'], 'Take the Warlock package before Sorcerer levels.'),
      lv(3, 'Sorcerer 1', ['Draconic Bloodline', 'Shield', 'Magic Missile']),
      lv(4, 'Sorcerer 2', ['Sorcery points', 'Metamagic: Quickened Spell'], 'Quickened Spell is the reason to play the class.'),
      lv(5, 'Sorcerer 3', ['Metamagic: Twinned Spell', 'Level 2 spells', 'Eldritch Blast second beam']),
      lv(6, 'Sorcerer 4', ['Feat: +1 CHA / +1 CON']),
      lv(7, 'Sorcerer 5', ['Fireball / Counterspell'], 'Character level 7 is the real power spike.'),
      lv(8, 'Sorcerer 6', ['Elemental Affinity (Draconic)']),
      lv(9, 'Sorcerer 7', ['Level 4 spells']),
      lv(10, 'Sorcerer 8', ['Feat: +2 CHA']),
      lv(11, 'Sorcerer 9', ['Level 5 spells', 'Hold Monster']),
      lv(12, 'Sorcerer 10', ['Metamagic: Heightened or Distant Spell']),
    ],
    gear: [
      g('Weapon', 'Spellsparkler', 1, 'Rescue the Grand Duke: Counsellor Florrick’s reward at Waukeen’s Rest', 'Arcane Charge on spell damage boosts every Eldritch Blast beam.', ['Mourning Frost']),
      g('Cloak', 'Cloak of Protection', 2, 'Quartermaster Tulli, Last Light Inn', 'AC and saves on a character who should not be hit.', undefined, true),
      g('Weapon', 'Markoheshkir', 3, 'Ramazith’s Tower', 'Arcane Battery refunds a spell slot; pick the element your party is built around.', ['Staff of Spellpower']),
      g('Helmet', 'Birthright', 3, 'Sorcerous Sundries', '+2 Charisma: more attack, damage and DC.', undefined, true),
      g('Consumable', 'Elixir of Battlemage’s Power', 2, 'Alchemists in Acts 2–3', 'Arcane Acuity boosts Eldritch Blast’s spell attack rolls.', ['Elixir of Peerless Focus']),
    ],
    earlyGame: {
      summary:
        'Two Warlock levels give you the complete Eldritch Blast engine before the Sorcerer dip: Agonizing Blast, Repelling Blast, Hex, and the Fiend’s temporary HP on kills. Play at range, let the frontline hold enemies, then take Sorcerer levels for metamagic.',
      tips: [
        'Eldritch Blast with Agonizing Blast is already excellent at level 2 — do not delay Warlock 2 until level 12.',
        'Take Warlock 2 first; the temporary HP from Dark One’s Blessing makes early fights much safer.',
        'Use Darkness carefully: it can protect you, but it also blocks your own allies unless they have Devil’s Sight.',
        'Buy every scroll you can. Sorcerer levels are about metamagic, and scrolls give you extra spell coverage.',
      ],
      powerSpikes: [
        { level: 2, note: 'Agonizing + Repelling Blast: the EB engine is online.' },
        { level: 4, note: 'Quickened Spell: control plus damage in the same turn.' },
        { level: 5, note: 'Eldritch Blast gains a second beam.' },
        { level: 7, note: 'Fireball and Counterspell.' },
        { level: 10, note: '20 CHA: the save DC and Eldritch Blast both jump.' },
      ],
    },
    provides: ['Haste'],
    wants: ['Aura of Protection', 'Radiating Orbs', 'Reverberation', 'Frontline'],
    synergyTags: ['spellcaster', 'charisma', 'haste', 'control', 'eb', 'metamagic'],
    resourceFit: {
      hair: { value: 4, ability: 'CHA', why: '17 → 18 CHA gives +1 attack, damage per beam and spell DC from the start.' },
      vigour: { value: 0, ability: 'STR', why: 'No Strength scaling. This character should never hold the Potion.' },
      mirror: { value: 5, ability: 'CHA', why: '22 CHA in Act 3 maximises both Eldritch Blast and every save DC.' },
    },
    pros: [
      'Excellent at range with very little gear dependency.',
      'Quickened metamagic gives the best action economy among casters.',
      'Charisma makes the build a natural party face.',
    ],
    cons: [
      'Squishy if focused; needs the frontline to hold enemies.',
      'Concentration-heavy: losing Haste or Hypnotic Pattern is a huge tempo loss.',
      'Full power arrives at level 12; the mid-game is good but not yet absurd.',
    ],
    sources: [
      { label: 'Gamestegy — Sorlock guide', url: 'https://gamestegy.com/post/bg3/885/sorlock-sorcerer-warlock-build' },
    ],
  },
  {
    id: 'sorcadin',
    name: 'The Sorcadin',
    tagline: 'Paladin aura and smites wrapped around Sorcerer slots: the party face that deletes bosses.',
    companion: 'Minthara',
    split: 'Paladin 6 / Sorcerer 6',
    classes: [
      { className: 'Paladin', subclass: 'Oath of Vengeance', levels: 6 },
      { className: 'Sorcerer', subclass: 'Draconic Bloodline', levels: 6 },
    ],
    race: ['Half-Orc', 'Asmodeus Tiefling', 'Githyanki'],
    background: 'Noble',
    difficulty: 'Advanced',
    tier: 'S',
    power: 95,
    ratings: { damage: 96, survivability: 88, utility: 85, earlyGame: 70 },
    roles: ['Frontline', 'Melee DPS', 'Face', 'Support'],
    primaryAbility: 'STR',
    secondaryAbility: 'CHA',
    pointBuy: { STR: 15, DEX: 10, CON: 14, INT: 8, WIS: 10, CHA: 14 },
    feats: ['4: +1 STR / +1 CHA (18 STR) or Great Weapon Master', '10: +2 STR (20)', '12: — (Sorcerer 6)'],
    damageType: 'Radiant (smite) / weapon',
    overview:
      'The best blend of burst and party utility. Six Paladin levels give Extra Attack, Divine Smite and Aura of Protection; six Sorcerer levels give metamagic and a large pool of slots to burn on smites. When a boss is paralysed or simply cannot be allowed to live, nothing in the game matches a crit smite turn.',
    mechanics: [
      'Divine Smite uses a spell slot as a reaction on a melee weapon hit. You have one reaction per turn, so Extra Attack gives more chances to land it — not multiple smites per turn.',
      'Aura of Protection adds your CHA modifier to every nearby ally’s saves — excellent for concentration and boss control.',
      'Quickened Spell lets you cast a control spell or Haste as a bonus action, then still make two weapon attacks.',
      'Vow of Enmity gives advantage against one priority target, making Great Weapon Master and smite turns reliable.',
    ],
    combos: [
      {
        name: 'Paralysis smite',
        description:
          'Hold Person from any party member makes the target paralysed. Attacks within 3 m crit automatically; spend your one reaction on the biggest Divine Smite you can afford.',
      },
      {
        name: 'Vow + GWM',
        description:
          'Vow of Enmity grants advantage, offsetting Great Weapon Master’s -5 attack penalty while adding +10 damage per hit.',
      },
      {
        name: 'Save the party',
        description:
          'Stand in the middle of the party: Aura of Protection improves every nearby save. It is the single best defence against enemy Hold Person and similar effects.',
      },
    ],
    leveling: [
      lv(1, 'Paladin 1 — Oath of Vengeance', ['Divine Sense', 'Lay on Hands', 'Oath spells'], 'Oath is chosen at level 1; Paladin start for heavy armour and CON saves.'),
      lv(2, 'Paladin 2', ['Divine Smite', 'Defence fighting style']),
      lv(3, 'Paladin 3', ['Channel Oath: Abjure Enemy / Vow of Enmity', 'Divine Health']),
      lv(4, 'Paladin 4', ['Feat: +1 STR / +1 CHA (or Great Weapon Master)'], 'Take GWM only if you can reliably get advantage.'),
      lv(5, 'Paladin 5', ['Extra Attack', 'Level 2 smites'], 'The build switches on.'),
      lv(6, 'Paladin 6', ['Aura of Protection'], '+CHA to all nearby saves. Party-defining.'),
      lv(7, 'Sorcerer 1', ['Draconic Bloodline', 'Shield', 'Shield of Faith']),
      lv(8, 'Sorcerer 2', ['Sorcery points', 'Quickened Spell']),
      lv(9, 'Sorcerer 3', ['Twinned Spell', 'Level 3 spell access']),
      lv(10, 'Sorcerer 4', ['Feat: +2 STR (20) or +2 CHA']),
      lv(11, 'Sorcerer 5', ['Level 3 slots for bigger smites']),
      lv(12, 'Sorcerer 6', ['More metamagic'], 'Alternative: 2 Paladin / 10 Sorcerer for more spell slots and 20 CHA.'),
    ],
    gear: [
      g('Weapon', 'Everburn Blade', 1, 'Commander Zhalk, Nautiloid prologue', 'Early two-handed weapon with fire damage. Optional: Phalar Aluve is better for a support variant.', ['Phalar Aluve']),
      g('Ring', 'Ring of Protection', 1, 'Steal the Sacred Idol quest', '+1 AC and saves; stacks with your aura.', ['Cloak of Protection']),
      g('Armor', 'Helldusk Armour', 3, 'House of Hope', 'Heavy armour, fire resistance and a very strong defensive package.', ['Armour of Persistence']),
      g('Weapon', 'Balduran’s Giantslayer', 3, 'Ansur, Wyrmway', 'Legendary greatsword and the best big-hit weapon for the build.', ['Everburn Blade']),
      g('Helmet', 'Birthright', 3, 'Sorcerous Sundries', '+2 CHA boosts both spell DC and Aura of Protection.', undefined, true),
    ],
    earlyGame: {
      summary:
        'The opening is the easiest part of the build: heavy armour, a two-handed weapon and Shield of Faith carry you to level 5. Do not delay Extra Attack to start the Sorcerer dip early — the smite build needs Paladin 5 first.',
      tips: [
        'Divine Smite works on any hit, including opportunity attacks, but save slots for fights that matter.',
        'Shield of Faith plus heavy armour makes you extremely hard to hit before enemies have magic weapons.',
        'Take Vow of Enmity on the most dangerous enemy, not the one with the most HP.',
        'If you are the party face, start dialogue with this character; Persuasion and Intimidation both use CHA.',
      ],
      powerSpikes: [
        { level: 2, note: 'Divine Smite: burst damage on demand from level 2.' },
        { level: 5, note: 'Extra Attack: two chances to land a hit, but only one reaction smite per turn.' },
        { level: 6, note: 'Aura of Protection: the party’s saves improve dramatically.' },
        { level: 9, note: 'Quickened Spell + Extra Attack: control and two attacks, with one reaction smite.' },
      ],
    },
    provides: ['Aura of Protection'],
    wants: ['Hold Person', 'Haste', 'Bless'],
    synergyTags: ['smite', 'martial', 'charisma', 'extra-attack', 'aura-of-protection', 'frontline'],
    resourceFit: {
      hair: { value: 4, ability: 'STR', why: '17 → 18 STR improves every attack; Aura of Protection scales with CHA, so it is a real alternative.' },
      vigour: { value: 4, ability: 'STR', why: 'Extra Strength is excellent on a two-handed smite build, though the thrower may need it more.' },
      mirror: { value: 5, ability: 'CHA', why: '22 CHA increases smite spell DC, Aura of Protection and face checks. Choose STR if you need the attack rolls.' },
    },
    pros: [
      'Highest single-turn burst in the game when a target is paralysed or helpless.',
      'Aura of Protection is a party-wide defensive multiplier.',
      'Natural party face and strong dialogue coverage.',
    ],
    cons: [
      'Needs short rests; smite slots are finite.',
      'Two-stat dependency (STR and CHA) makes ability resources contested.',
      'Oath of Vengeance is easy to break with careless dialogue or theft — use an Oathbreaker if that happens.',
    ],
    sources: [
      { label: 'Switchblade — Patch 8 multiclass builds', url: 'https://www.switchbladegaming.com/baldurs-gate-3/best-multiclass-builds/' },
    ],
  },
  {
    id: 'gloomstalker-assassin',
    name: 'The Gloomstalker Assassin',
    tagline: 'Win initiative, delete one target in the surprise round, then vanish before the fight starts.',
    companion: 'Astarion',
    split: 'Ranger 5 / Rogue 4 / Fighter 3',
    classes: [
      { className: 'Ranger', subclass: 'Gloomstalker', levels: 5 },
      { className: 'Rogue', subclass: 'Assassin', levels: 4 },
      { className: 'Fighter', subclass: 'Battle Master', levels: 3 },
    ],
    race: ['Wood Half-Elf', 'Lightfoot Halfling', 'Drow'],
    background: 'Urchin',
    difficulty: 'Advanced',
    tier: 'S',
    power: 93,
    ratings: { damage: 96, survivability: 62, utility: 78, earlyGame: 65 },
    roles: ['Ranged DPS', 'Melee DPS', 'Scout'],
    primaryAbility: 'DEX',
    secondaryAbility: 'WIS',
    pointBuy: { STR: 8, DEX: 15, CON: 14, INT: 8, WIS: 14, CHA: 10 },
    feats: ['4: Sharpshooter', '9: +1 DEX / +1 WIS (18 DEX)', '12: — (Fighter 3)'],
    damageType: 'Piercing (bow) / psychic (Dread Ambusher)',
    overview:
      'The opening-round king. Gloomstalker gives an extra attack and bonus damage on the first turn, Assassin makes attacks against surprised enemies automatic crits, and Fighter contributes Action Surge. If you start combat from stealth with the party positioned correctly, priority targets simply disappear.',
    mechanics: [
      'Surprise is the whole build: initiate from stealth and keep the party grouped so enemies do not spot a trailing member.',
      'Dread Ambusher adds an extra attack and movement on the first turn, while Assassin adds automatic crits against surprised targets.',
      'Sharpshooter’s -5/+10 trade is covered by advantage from stealth, invisibility and Assassin setup.',
      'Rogue levels supply Cunning Action, Expertise and a second set of skill coverage for the party.',
    ],
    combos: [
      {
        name: 'Surprise round deletion',
        description:
          'Stealth the party, send this character ahead, and open with the hardest-hitting attack. Follow with Action Surge and the rest of the party before the enemy can act.',
      },
      {
        name: 'Paralysis crit volley',
        description:
          'Hold Person from the cleric makes the target paralysed. Step within 3 m and fire the bow: every hit crits.',
      },
      {
        name: 'Arrow of Many Targets',
        description:
          'Use multi-target arrows against grouped enemies in the surprise round — each arrow can crit independently against surprised targets.',
      },
    ],
    leveling: [
      lv(1, 'Ranger 1', ['Favoured Enemy', 'Natural Explorer'], 'Ranger start for DEX saves and Survival.'),
      lv(2, 'Ranger 2', ['Archery fighting style', 'Spellcasting', 'Hunter’s Mark']),
      lv(3, 'Ranger 3 — Gloomstalker', ['Umbral Shroud', 'Dread Ambusher', 'Gloomstalker spells']),
      lv(4, 'Ranger 4', ['Feat: Sharpshooter'], 'Take Sharpshooter once stealth attacks reliably grant advantage.'),
      lv(5, 'Ranger 5', ['Extra Attack', 'Level 2 spells'], 'First major spike; do not multiclass before this.'),
      lv(6, 'Rogue 1', ['Sneak Attack', 'Expertise: Stealth / Perception']),
      lv(7, 'Rogue 2', ['Cunning Action: Hide / Dash']),
      lv(8, 'Rogue 3 — Assassin', ['Assassinate', 'Surprise crits'], 'The full opening-round combo comes online.'),
      lv(9, 'Rogue 4', ['Feat: +1 DEX / +1 WIS', '18 DEX']),
      lv(10, 'Fighter 1', ['Defence fighting style', 'Second Wind']),
      lv(11, 'Fighter 2', ['Action Surge']),
      lv(12, 'Fighter 3 — Battle Master', ['Manoeuvres: Precision Attack, Disarming Attack']),
    ],
    gear: [
      g('Weapon', 'Titanstring Bow', 1, 'Brem, Zhentarim Hideout', 'Adds Strength to damage. Even with modest STR it is a strong Act 1 bow.', ['Longbow +1']),
      g('Armor', 'Yuan-Ti Scale Mail', 2, 'Lann Tarv, Moonrise Towers', 'Excellent medium armour with no Stealth penalty — perfect for a scout.', ['Studded Leather +1']),
      g('Consumable', 'Arrow of Many Targets', 1, 'Craft or buy from Act 1 traders', 'Multi-target arrows multiply the value of a surprise round.', ['Arrow of Slaying']),
      g('Cloak', 'Cloak of Protection', 2, 'Quartermaster Tulli, Last Light Inn', 'Keeps a fragile character alive when the opening round does not end the fight.', undefined, true),
      g('Weapon', 'Gontr Mael', 3, 'Steel Watcher Titan, end of the Steel Watch quest', 'Legendary bow with control effects and strong sustained damage.', ['Titanstring Bow']),
    ],
    earlyGame: {
      summary:
        'Play as a stealth archer and let Astarion handle locks. The build does not have its Assassin crits until level 8, so before then rely on high ground, Sneak Attack and positioning rather than trying to solo priority targets.',
      tips: [
        'Always initiate from stealth and keep the party close enough that nobody gets left out of the surprise round.',
        'High ground gives +2 to hit, which makes Sharpshooter much safer before your DEX is capped.',
        'Use Cunning Action Hide after attacking to keep advantage on the next shot.',
        'Carry the party’s lockpicking load, but do not be the character who starts dialogue.',
      ],
      powerSpikes: [
        { level: 5, note: 'Extra Attack: the archer becomes a real damage dealer.' },
        { level: 8, note: 'Assassinate: surprised enemies take automatic crits.' },
        { level: 9, note: '18 DEX with the ASI and the full attack bonus online.' },
        { level: 11, note: 'Action Surge gives a second full attack sequence in the opening turn.' },
      ],
    },
    provides: [],
    wants: ['Hold Person', 'Haste', 'Wet', 'Radiating Orbs', 'Bless'],
    synergyTags: ['archer', 'ranged', 'dex', 'surprise', 'extra-attack', 'martial', 'scout', 'action-surge'],
    resourceFit: {
      hair: { value: 4, ability: 'DEX', why: '17 → 18 DEX raises AC, attack and damage, and helps the initiative that the whole build depends on.' },
      vigour: { value: 0, ability: 'STR', why: 'DEX-based; Titanstring gives a small consolation but not enough to justify the Potion.' },
      mirror: { value: 4, ability: 'DEX', why: '22 DEX pushes attack, damage and AC; use WIS instead if you need spell saves.' },
    },
    pros: [
      'Best opening round in the game: fights can end before enemies act.',
      'Excellent skill coverage: Stealth, Perception, lockpicking and trap disarm.',
      'Scales with cheap consumables and positioning, not just legendaries.',
    ],
    cons: [
      'Squishy when the surprise plan fails or when fighting mindless/undead enemies.',
      'Relies on party discipline: one visible ally can ruin the surprise round.',
      'Less impressive in prolonged fights than the Throwzerker or Sorcadin.',
    ],
    sources: [
      { label: 'Switchblade — Patch 8 multiclass builds', url: 'https://www.switchbladegaming.com/baldurs-gate-3/best-multiclass-builds/' },
    ],
  },
  {
    id: 'swords-bard',
    name: 'The Swords Bard',
    tagline: 'A full-attack archer with Action Surge, Bardic support and the best dialogue stat in the game.',
    companion: 'Tav / Minthara',
    split: 'Bard 10 (College of Swords) / Fighter 2',
    classes: [
      { className: 'Bard', subclass: 'College of Swords', levels: 10 },
      { className: 'Fighter', levels: 2 },
    ],
    race: ['Wood Half-Elf', 'Lightfoot Halfling', 'Drow'],
    background: 'Entertainer',
    difficulty: 'Easy',
    tier: 'A',
    power: 91,
    ratings: { damage: 88, survivability: 72, utility: 96, earlyGame: 82 },
    roles: ['Ranged DPS', 'Support', 'Face', 'Controller'],
    primaryAbility: 'DEX',
    secondaryAbility: 'CHA',
    pointBuy: { STR: 8, DEX: 15, CON: 14, INT: 8, WIS: 10, CHA: 14 },
    feats: ['4: +1 DEX / +1 CON (18 DEX)', '8: +2 DEX (20)', '12: — (Fighter 2)'],
    damageType: 'Piercing (bow) / psychic (flourishes)',
    overview:
      'The most complete single-character package. Swords Bard gets ranged Slashing Flourish, Extra Attack at 6, full Bard spellcasting and the best dialogue stat in the game. Fighter 2 adds Action Surge for a second full attack sequence, which is why this is the preferred ranged meta variant.',
    mechanics: [
      'Ranged Slashing Flourish adds a Bardic Inspiration die to the attack and can hit a second target, making every attack action efficient.',
      'Bardic Inspiration is a short-rest resource, so you can hand out +1d8s more aggressively than a pure support build.',
      'Magical Secrets at 10 can grab Counterspell, Haste or Command — the tools the base Bard list is missing.',
      'Fighter 2 gives Action Surge, and Action Surge works with Extra Attack even in Honour Mode.',
    ],
    combos: [
      {
        name: 'Ranged Slashing Flourish',
        description:
          'Use it with a bow to damage two targets. The second target can be the same enemy, making it a strong single-target burst option as well.',
      },
      {
        name: 'Hold Person + volley',
        description:
          'The bard learns Hold Person from Magical Secrets, then shoots the paralysed target from within 3 m for automatic crits.',
      },
      {
        name: 'Short-rest engine',
        description:
          'Song of Rest and Font of Inspiration make the bard stronger the more the party uses short rests. Pair it with a Warlock, Fighter or Monk.',
      },
    ],
    leveling: [
      lv(1, 'Bard 1', ['Vicious Mockery', 'Healing Word', 'Bardic Inspiration']),
      lv(2, 'Bard 2', ['Jack of All Trades', 'Song of Rest']),
      lv(3, 'Bard 3 — College of Swords', ['Ranged Slashing Flourish', 'Defensive Flourish', 'Archery / Dueling fighting style']),
      lv(4, 'Bard 4', ['Feat: +1 DEX / +1 CON'], '18 DEX without waiting for Hag’s Hair.'),
      lv(5, 'Bard 5', ['Font of Inspiration', 'Level 3 spells']),
      lv(6, 'Bard 6', ['Extra Attack', 'Countercharm'], 'The bard becomes a full attack-action character.'),
      lv(7, 'Bard 7', ['Level 4 spells']),
      lv(8, 'Bard 8', ['Feat: +2 DEX'], '20 DEX.'),
      lv(9, 'Bard 9', ['Level 5 spells']),
      lv(10, 'Bard 10', ['Magical Secrets: Haste / Counterspell / Hold Person', 'Extra Bardic Inspiration die']),
      lv(11, 'Fighter 1', ['Defence fighting style', 'Second Wind']),
      lv(12, 'Fighter 2', ['Action Surge']),
    ],
    gear: [
      g('Weapon', 'Longbow +1', 1, 'Act 1 traders', 'Simple and reliable until you find a named bow.', ['Titanstring Bow']),
      g('Ring', 'Ring of Protection', 1, 'Steal the Sacred Idol quest', 'AC and saves on a character who uses both.', undefined, true),
      g('Armor', 'Yuan-Ti Scale Mail', 2, 'Lann Tarv, Moonrise Towers', 'Medium armour without Stealth disadvantage.', ['Studded Leather +1']),
      g('Cloak', 'Cloak of Protection', 2, 'Quartermaster Tulli, Last Light Inn', 'General defensive upgrade.'),
      g('Weapon', 'Gontr Mael', 3, 'Steel Watcher Titan', 'Best-in-slot sustained bow with useful control riders.', ['Titanstring Bow']),
      g('Helmet', 'Birthright', 3, 'Sorcerous Sundries', '+2 CHA improves spell DC, Inspiration and dialogue.', undefined, true),
    ],
    earlyGame: {
      summary:
        'One of the best early-game builds in the app. At level 1 you already have Healing Word, Vicious Mockery, Bardic Inspiration and strong dialogue. At level 3 you get the bow flourish, and level 6 turns you into a real archer.',
      tips: [
        'Use a bow from level 3 onward; a melee Swords Bard is possible but does not exploit the safest playstyle.',
        'Keep one Bardic Inspiration for yourself: Slashing Flourish uses it as part of the attack.',
        'Healing Word is a bonus action — use it to pick up downed allies without losing your attack.',
        'Take the lead in dialogue; the build loses nothing by being the face.',
      ],
      powerSpikes: [
        { level: 3, note: 'Ranged Slashing Flourish: two targets and bonus damage from one attack.' },
        { level: 5, note: 'Level 3 spells (Hypnotic Pattern) and short-rest Inspiration.' },
        { level: 6, note: 'Extra Attack: your damage roughly doubles.' },
        { level: 10, note: 'Magical Secrets: Haste, Counterspell or Hold Person fills the missing slot.' },
        { level: 12, note: 'Action Surge: a second full attack sequence.' },
      ],
    },
    provides: ['Bardic Inspiration', 'Healing', 'Ranged Slashing Flourish', 'Haste'],
    wants: ['Frontline', 'Aura of Protection', 'Radiating Orbs'],
    synergyTags: ['archer', 'ranged', 'dex', 'charisma', 'bard', 'face', 'control', 'action-surge'],
    resourceFit: {
      hair: { value: 3, ability: 'DEX', why: '17 → 18 DEX helps attack, damage and AC; CHA is the alternative if you are the only face.' },
      vigour: { value: 0, ability: 'STR', why: 'No meaningful Strength scaling.' },
      mirror: { value: 3, ability: 'CHA', why: 'CHA improves every spell DC and Bardic Inspiration scaling; DEX is better for pure damage.' },
    },
    pros: [
      'Excellent from level 1: damage, healing, control and dialogue in one character.',
      'Short-rest resources are plentiful, so it performs well across a full adventuring day.',
      'Ranged Slashing Flourish is a unique party damage multiplier for throw/archer teams.',
    ],
    cons: [
      'Not the highest single-target damage; a dedicated Throwzerker or Sorlock will out-parse it.',
      'Concentration is contested between Haste, Hypnotic Pattern and Hold Person.',
      'Needs positioning and a frontline; it is not a solo carry.',
    ],
    sources: [
      { label: 'Hack the Minotaur — Honour Mode builds', url: 'https://hacktheminotaur.com/baldurs-gate-3/bg3-best-builds-for-honor-mode-ranked/' },
    ],
  },
  {
    id: 'open-hand-monk',
    name: 'The Open Hand Monk',
    tagline: 'Tavern Brawler + Hill/Cloud Giant Strength: the meta unarmed burst engine.',
    companion: 'Tav / any',
    split: 'Monk 9 / Rogue 3 (Thief)',
    classes: [
      { className: 'Monk', subclass: 'Way of the Open Hand', levels: 9 },
      { className: 'Rogue', subclass: 'Thief', levels: 3 },
    ],
    race: ['Wood Elf', 'Githyanki', 'Duergar'],
    background: 'Urchin',
    difficulty: 'Moderate',
    tier: 'S',
    power: 94,
    ratings: { damage: 98, survivability: 78, utility: 62, earlyGame: 68 },
    roles: ['Melee DPS', 'Controller', 'Scout'],
    primaryAbility: 'STR',
    secondaryAbility: 'DEX',
    pointBuy: { STR: 8, DEX: 15, CON: 14, INT: 8, WIS: 15, CHA: 10 },
    dailyStatOverrides: [{ ability: 'STR', value: 21, source: 'Elixir of Hill Giant Strength' }],
    feats: ['4: Tavern Brawler (+1 CON)', '11: +2 WIS (18) or Alert', '12: — (Monk 9)'],
    damageType: 'Bludgeoning (unarmed) / force (Ki Resonation)',
    overview:
      'The meta Open Hand build is a Tavern Brawler and Strength-elixir engine, not a DEX auto-attacker. Hill Giant Strength sets STR to 21 (Cloud Giant Strength to 27 in Act 3), and Tavern Brawler adds that modifier an additional time to unarmed attack and damage rolls. The 6/3/3 split takes Thief’s extra bonus action at 9, then returns to Monk for Ki Resonation at 12.',
    mechanics: [
      'Martial Arts uses Dexterity for unarmed attacks when it is higher; Tavern Brawler then adds the Strength modifier an additional time to both attack and damage rolls. With 21/27 STR, that is +5/+8 on top of the DEX attack.',
      'Flurry of Blows costs 1 Ki and is a bonus action. Thief’s second bonus action at level 9 lets you use two Flurries per turn when you have the Ki.',
      'Stunning Strike costs 1 Ki on an unarmed hit; the target makes a Constitution save or is Stunned until the end of your next turn. It does not cause automatic critical hits.',
      'Ki Resonation at Monk 9 applies Resonating Ki with punches, then spends 1 Ki to detonate every resonating enemy within 18 m for 3d6 Force damage (DEX save for half), chaining in groups.',
      'Elixirs are the engine. Without one, 8 STR makes Tavern Brawler harmful. Use the Club of Hill Giant Strength (STR 19) as an early fallback, or respec into a DEX setup if you refuse consumables.',
    ],
    combos: [
      {
        name: 'Elixir → double Flurry',
        description:
          'Drink Hill Giant Strength as a bonus action, then take the Attack action and use Flurry of Blows. At level 9, Thief’s second bonus action lets you use a second Flurry in the same turn if you have the Ki.',
      },
      {
        name: 'Stagger → probe → stun → detonate',
        description:
          'Open with Flurry of Blows: Stagger to disable reactions. Use Stunning Strike to force CON saves and burn boss Legendary Resistance, then use Ki Resonation: Blast while the target is Stunned and automatically fails its DEX save.',
      },
      {
        name: 'Wholeness of Body timing',
        description:
          'Use Wholeness of Body at about 3 Ki, not at 0. It recovers Ki and grants extra bonus actions for 3 turns, but costs your action, so use it at the fight’s inflection point.',
      },
    ],
    leveling: [
      lv(1, 'Monk 1', ['Martial Arts', 'Unarmoured Defence']),
      lv(2, 'Monk 2', ['Ki: Flurry of Blows', 'Patient Defence', 'Step of the Wind']),
      lv(3, 'Monk 3 — Way of the Open Hand', ['Open Hand Technique', 'Deflect Missiles']),
      lv(4, 'Monk 4', ['Feat: Tavern Brawler (+1 CON)', 'Slow Fall'], 'Take this only once you can supply Hill Giant Strength; otherwise take an ASI.'),
      lv(5, 'Monk 5', ['Extra Attack', 'Stunning Strike'], 'Two main-hand strikes plus Flurry.'),
      lv(6, 'Monk 6', ['Ki-Empowered Strikes', 'Wholeness of Body', 'Manifestations']),
      lv(7, 'Rogue 1', ['Sneak Attack', 'Expertise: Acrobatics / Stealth']),
      lv(8, 'Rogue 2', ['Cunning Action']),
      lv(9, 'Rogue 3 — Thief', ['Fast Hands', 'Second bonus action'], 'Two Flurries per turn.'),
      lv(10, 'Monk 7', ['Evasion', 'Stillness of Mind']),
      lv(11, 'Monk 8', ['Feat: +2 WIS or Alert']),
      lv(12, 'Monk 9', ['Ki Resonation: Punch', 'Ki Resonation: Blast']),
    ],
    gear: [
      g('Consumable', 'Elixir of Hill Giant Strength', 1, 'Alchemists and traders in Act 1 onward', 'Sets STR to 21. This is the build’s core Act 1 damage engine.', ['Club of Hill Giant Strength']),
      g('Consumable', 'Elixir of Cloud Giant Strength', 3, 'Act 3 alchemists', 'Sets STR to 27; the best daily elixir for Tavern Brawler.', ['Elixir of Hill Giant Strength']),
      g('Weapon', 'Club of Hill Giant Strength', 1, 'Auntie Ethel, Druid Grove / Act 1', 'Sets STR to 19 while equipped; a fallback when you do not want to spend an elixir.', undefined, true),
      g('Ring', 'Ring of Protection', 1, 'Steal the Sacred Idol quest', 'Cheap AC and saves that work with Unarmoured Defence.', undefined, true),
      g('Gloves', 'Gloves of Soul Catching', 3, 'House of Hope', 'Unarmed attacks add Force damage and can heal you after each hit.', ['Gloves of Uninhibited Kushigo']),
      g('Cloak', 'Cloak of Displacement', 3, 'Act 3 vendors', 'Attackers have disadvantage until you take damage; excellent on a skirmisher.', ['Cloak of Protection']),
    ],
    earlyGame: {
      summary:
        'Before level 4 this is a DEX monk with 8 STR and no Tavern Brawler. Buy or steal Elixir of Hill Giant Strength before taking Tavern Brawler; at 8 STR the feat makes your attacks worse until the elixir is active. If you cannot secure elixirs, use the Club of Hill Giant Strength or take an ASI instead.',
      tips: [
        'Buy or steal Elixir of Hill Giant Strength before level 4; without it, Tavern Brawler at 8 STR is a liability.',
        'Use Flurry of Blows, not Stunning Strike, for early Ki efficiency.',
        'At level 6, Wholeness of Body restores Ki and grants extra bonus actions; use it at about 3 Ki, not 0.',
        'Thief at level 9 gives a second bonus action for two Flurries; short rests keep the build online.',
      ],
      powerSpikes: [
        { level: 3, note: 'Open Hand Technique: Flurry gains prone, push and stagger riders.' },
        { level: 4, note: 'Tavern Brawler + Hill Giant Strength: the damage engine switches on.' },
        { level: 5, note: 'Extra Attack + Stunning Strike: two main-hand strikes plus Flurry.' },
        { level: 6, note: 'Wholeness of Body and Manifestations: Ki sustain and damage flexibility.' },
        { level: 9, note: 'Thief: second bonus action for two Flurries per turn.' },
        { level: 12, note: 'Ki Resonation: an AoE Force-damage finisher.' },
      ],
    },
    provides: ['Stunning Strike'],
    wants: ['Haste', 'Bless', 'Aura of Protection', 'Radiating Orbs'],
    synergyTags: ['martial', 'str', 'tb', 'stunning-strike', 'mobile', 'scout', 'extra-attack'],
    resourceFit: {
      hair: { value: 1, ability: 'STR', why: 'Elixirs set STR to 21/27, so a permanent +1 STR is usually wasted here. Use it on a carry unless you are running a no-elixir setup.' },
      vigour: { value: 0, ability: 'STR', why: 'Elixirs already set STR; Potion of Everlasting Vigour is redundant. Give it to a real STR carry.' },
      mirror: { value: 1, ability: 'STR', why: 'Same as the hair: the elixir covers STR. Spend the Mirror on a carry unless you are running no-elixir.' },
    },
    pros: [
      'The actual meta: Tavern Brawler + Hill/Cloud Giant Strength gives S-tier unarmed damage.',
      'Two Flurries per turn after Thief, plus Ki Resonation for AoE.',
      'Excellent control: prone, push, stagger and Stunning Strike.',
    ],
    cons: [
      'Requires elixirs or the Club of Hill Giant Strength; without them, Tavern Brawler at 8 STR is a liability.',
      'Ki-hungry; needs short rests and good resource discipline.',
      'Lower AC than a DEX/WIS monk because points go into DEX, CON and WIS.',
    ],
    sources: [
      { label: 'Gamestegy — Open Hand Monk', url: 'https://gamestegy.com/post/bg3/981/open-hand-monk-build' },
      { label: 'Switchblade — Open Hand Monk', url: 'https://www.switchbladegaming.com/baldurs-gate-3/open-hand-monk-build/' },
      { label: 'bg3.wiki — Tavern Brawler', url: 'https://bg3.wiki/wiki/Tavern_Brawler' },
    ],
  },
  {
    id: 'eldritch-knight-archer',
    name: 'The Eldritch Knight Archer',
    tagline: 'Three attacks per action, Action Surge, and enough spell slots to be self-sufficient.',
    companion: 'Lae’zel',
    split: 'Fighter 12 (Eldritch Knight)',
    classes: [{ className: 'Fighter', subclass: 'Eldritch Knight', levels: 12 }],
    race: ['Githyanki', 'High Half-Elf', 'Wood Elf'],
    background: 'Soldier',
    difficulty: 'Easy',
    tier: 'A',
    power: 86,
    ratings: { damage: 90, survivability: 84, utility: 62, earlyGame: 78 },
    roles: ['Ranged DPS', 'Frontline', 'Melee DPS'],
    primaryAbility: 'DEX',
    secondaryAbility: 'CON',
    pointBuy: { STR: 8, DEX: 15, CON: 14, INT: 10, WIS: 10, CHA: 8 },
    feats: ['4: Sharpshooter', '6: +1 DEX / +1 CON (18 DEX)', '8: +2 DEX (20)', '12: Alert'],
    damageType: 'Piercing (bow) / force (magic)',
    overview:
      'The no-nonsense martial. Fighter gets more feats than any other class, Extra Attack at 5 and a third attack at 11, while Eldritch Knight adds Shield, Misty Step and utility without sacrificing the attack action. It is easy to pilot and extremely durable.',
    mechanics: [
      'Fighter 11 gives three attacks per action — the only non-modded class that does so.',
      'Action Surge and Extra Attack stack: six attacks in one turn, all of which can apply Sharpshooter or other on-hit effects.',
      'Shield and Misty Step are the two best defensive/utility spells for an archer, and EK has slots for both.',
      'Four feats by level 12 means Sharpshooter, DEX to 20 and Alert without compromise.',
    ],
    combos: [
      {
        name: 'Action Surge volley',
        description:
          'On a boss turn, Action Surge for six bow attacks. Apply any on-hit arrows (multi-target, slaying) before the rest of the party follows up.',
      },
      {
        name: 'Shield tanking',
        description:
          'When focused, Shield adds +5 AC as a reaction. Combined with heavy armour and high HP, the archer can hold a flank alone.',
      },
      {
        name: 'High-ground battery',
        description:
          'Use Misty Step to reach high ground that other archers cannot, then fire with advantage from the Sharpshooter setup.',
      },
    ],
    leveling: [
      lv(1, 'Fighter 1', ['Archery fighting style', 'Second Wind']),
      lv(2, 'Fighter 2', ['Action Surge']),
      lv(3, 'Fighter 3 — Eldritch Knight', ['Shield', 'Magic Missile', 'Weapon Bond']),
      lv(4, 'Fighter 4', ['Feat: Sharpshooter']),
      lv(5, 'Fighter 5', ['Extra Attack'], 'The build switches on.'),
      lv(6, 'Fighter 6', ['Feat: +1 DEX / +1 CON'], 'Fighter’s bonus feat makes this split so strong.'),
      lv(7, 'Fighter 7', ['War Magic', 'Misty Step']),
      lv(8, 'Fighter 8', ['Feat: +2 DEX'], '20 DEX.'),
      lv(9, 'Fighter 9', ['Indomitable']),
      lv(10, 'Fighter 10', ['Eldritch Strike']),
      lv(11, 'Fighter 11', ['Improved Extra Attack (3 attacks)']),
      lv(12, 'Fighter 12', ['Feat: Alert / Lucky / +2 DEX']),
    ],
    gear: [
      g('Weapon', 'Titanstring Bow', 1, 'Brem, Zhentarim Hideout', 'Strong early bow; the extra STR damage is a bonus even on a DEX build.', ['Longbow +1']),
      g('Cloak', 'Cloak of Protection', 2, 'Quartermaster Tulli, Last Light Inn', 'AC and saves for a frontline archer.'),
      g('Armor', 'Armour of Persistence', 3, 'Dammon, Act 3', 'Heavy armour with excellent defensive bonuses.', ['Helldusk Armour']),
      g('Weapon', 'Gontr Mael', 3, 'Steel Watcher Titan', 'Legendary bow; replace Titanstring here.', ['Titanstring Bow']),
      g('Consumable', 'Arrow of Many Targets', 1, 'Craft or buy from traders', 'Multi-target arrows are excellent with three attacks per action.', ['Arrow of Slaying']),
    ],
    earlyGame: {
      summary:
        'Extremely safe early. Heavy armour and Archery make you useful from level 1, Action Surge gives one huge turn per short rest, and Eldritch Knight’s Shield covers the rare enemy that hits you. Take Sharpshooter at 4 and use high ground to offset the penalty.',
      tips: [
        'Use Action Surge on the fight that matters, not the first fight of the day.',
        'Shield is a reaction: do not forget it when an enemy lands a hit that would drop you.',
        'Misty Step is both an escape and a way to reach high ground before your first volley.',
        'You have enough feats to take Sharpshooter early without delaying DEX.',
      ],
      powerSpikes: [
        { level: 2, note: 'Action Surge: one extra action per short rest.' },
        { level: 5, note: 'Extra Attack: two attacks per action.' },
        { level: 6, note: 'Bonus feat: Sharpshooter and DEX progression stay on schedule.' },
        { level: 11, note: 'Three attacks per action; six with Action Surge.' },
      ],
    },
    provides: [],
    wants: ['Hold Person', 'Haste', 'Wet', 'Bless', 'Aura of Protection'],
    synergyTags: ['archer', 'ranged', 'dex', 'martial', 'extra-attack', 'action-surge', 'frontline', 'lightning'],
    resourceFit: {
      hair: { value: 3, ability: 'DEX', why: '17 → 18 DEX, but Fighter’s bonus feat means the build is less desperate for it than others.' },
      vigour: { value: 0, ability: 'STR', why: 'DEX-based attacks; Strength is only a utility stat.' },
      mirror: { value: 3, ability: 'DEX', why: '22 DEX is clean damage and AC; CON is a fine alternative if you are tanking.' },
    },
    pros: [
      'Simple, durable and effective on every difficulty.',
      'Three attacks at level 11 with Action Surge for burst turns.',
      'Enough feats to take the full Sharpshooter package without sacrificing stats.',
    ],
    cons: [
      'Low party utility compared with Bard, Cleric or Wizard.',
      'Needs a dedicated face and healer elsewhere in the party.',
      'Third attack arrives at level 11, so the mid-game is good rather than spectacular.',
    ],
  },
  {
    id: 'life-cleric',
    name: 'The Life Cleric',
    tagline: 'The safest Honour Mode pick: heavy armour, Bless, Spirit Guardians and the best healing in the game.',
    companion: 'Shadowheart',
    split: 'Cleric 12 (Life Domain)',
    classes: [{ className: 'Cleric', subclass: 'Life Domain', levels: 12 }],
    race: ['Gold Dwarf', 'Half-Orc', 'Human'],
    background: 'Acolyte',
    difficulty: 'Easy',
    tier: 'A',
    power: 84,
    ratings: { damage: 70, survivability: 92, utility: 90, earlyGame: 88 },
    roles: ['Healer', 'Support', 'Frontline', 'Controller'],
    primaryAbility: 'WIS',
    secondaryAbility: 'CON',
    pointBuy: { STR: 8, DEX: 14, CON: 14, INT: 8, WIS: 15, CHA: 10 },
    feats: ['4: +1 WIS / +1 CON (18 WIS)', '8: +2 WIS (20) or War Caster', '12: Alert / Lucky'],
    damageType: 'Radiant (Spirit Guardians) / bludgeoning (mace)',
    overview:
      'The party’s insurance policy. Life Domain turns every healing spell into extra HP, heavy armour lets you stand on the front line, and Bless/Spirit Guardians provide damage and control without needing attack rolls. It is rarely the top damage parse, but it makes the other three characters dramatically better.',
    mechanics: [
      'Disciple of Life adds 2 + spell level to every healing spell, so cheap heals become efficient.',
      'The optimised gear package triggers on healing: Wapira’s Crown, Hellrider’s Pride, Boots of Aid and Comfort, The Whispering Promise and Ring of Salving.',
      'Mass Healing Word applies those on-heal effects to the whole party, turning one bonus action into temporary HP, physical resistance and a 1d4 attack/save buff.',
      'Bless adds 1d4 to attacks and saves for three allies, and Spirit Guardians provides damage and control while you heal.',
    ],
    combos: [
      {
        name: 'Mass Healing Word → on-heal package',
        description:
          'Cast Mass Healing Word to trigger The Whispering Promise (1d4 to attacks/saves), Hellrider’s Pride (physical resistance), Boots of Aid and Comfort (temporary HP), and the other on-heal items on every nearby ally.',
      },
      {
        name: 'Spirit Guardians + reverb',
        description:
          'If you equip reverb/radiating-orb items, walking Spirit Guardians through the enemy line stacks debuffs and makes enemies easier to control.',
      },
      {
        name: 'Hold Person → smite',
        description:
          'Prepare Hold Person. A paralysed boss takes automatic crits from attacks within 3 m, including the Paladin’s reaction smite.',
      },
    ],
    leveling: [
      lv(1, 'Cleric 1 — Life Domain', ['Bless', 'Healing Word', 'Cure Wounds', 'Heavy armour']),
      lv(2, 'Cleric 2', ['Channel Divinity: Preserve Life']),
      lv(3, 'Cleric 3', ['Level 2 spells', 'Aid']),
      lv(4, 'Cleric 4', ['Feat: +1 WIS / +1 CON']),
      lv(5, 'Cleric 5', ['Spirit Guardians', 'Level 3 spells', 'Destroy Undead'], 'The cleric becomes a control engine.'),
      lv(6, 'Cleric 6', ['Blessed Healer']),
      lv(7, 'Cleric 7', ['Level 4 spells', 'Guardian of Faith']),
      lv(8, 'Cleric 8', ['Feat: +2 WIS or War Caster']),
      lv(9, 'Cleric 9', ['Level 5 spells', 'Mass Cure Wounds']),
      lv(10, 'Cleric 10', ['Divine Intervention']),
      lv(11, 'Cleric 11', ['Level 6 spells', 'Heroes’ Feast / Planar Ally']),
      lv(12, 'Cleric 12', ['Feat: Alert / Lucky / +2 WIS']),
    ],
    gear: [
      g('Weapon', 'Blood of Lathander', 1, 'Rosymorn Monastery / Crèche Y’llek', 'A mace with a free heal and a sunbeam. Excellent on a Life cleric.', ['Mace +1']),
      g('Helmet', 'Wapira’s Crown', 1, 'Zevlor’s reward for Save the Refugees / stop Kagha’s ritual', 'A healing-trigger item for the support package.'),
      g('Gloves', 'Hellrider’s Pride', 1, 'Zevlor’s reward for stopping Kagha’s ritual', 'Creatures healed by you gain resistance to physical weapon damage.'),
      g('Boots', 'Boots of Aid and Comfort', 1, 'Grat the Trader, Goblin Camp', 'Creatures healed by you gain temporary HP.'),
      g('Ring', 'The Whispering Promise', 1, 'Volo, Grat, Brem or Roan (stock varies)', 'Creatures healed by you gain 1d4 to attack rolls and saving throws.'),
      g('Ring', 'Ring of Salving', 1, 'Omeluum, Myconid Colony, after his parasite quest', 'Adds more healing whenever you heal another creature.'),
    ],
    earlyGame: {
      summary:
        'One of the best early-game characters in the game. Bless is useful from the very first fight, heavy armour means you can hold a door, and Healing Word keeps allies up without spending an action. Your job is to make the rest of the party’s dice better, not to deal the most damage.',
      tips: [
        'Cast Bless before combat when possible; it lasts 10 turns and does not require an action in the opening round.',
        'Healing Word is a bonus action: attack or Dodge with your action, then heal as needed.',
        'Spirit Guardians at 5 is a control tool as much as damage — use it to block corridors.',
        'Do not stand in the back. Your AC and healing make you one of the best frontline bodies in the party.',
      ],
      powerSpikes: [
        { level: 1, note: 'Bless + heavy armour: immediately useful in every fight.' },
        { level: 5, note: 'Spirit Guardians: sustained AoE damage and movement control.' },
        { level: 8, note: '20 WIS or War Caster for reliable concentration.' },
        { level: 11, note: 'Heroes’ Feast and level 6 slots make long adventuring days trivial.' },
      ],
    },
    provides: ['Bless', 'Healing', 'Spirit Guardians'],
    wants: ['Radiating Orbs', 'Reverberation', 'Frontline', 'Face'],
    synergyTags: ['spellcaster', 'wis', 'cleric', 'healer', 'support', 'bless', 'spirit-guardians', 'hold-person', 'frontline'],
    resourceFit: {
      hair: { value: 3, ability: 'WIS', why: '17 → 18 WIS improves spell DC and prepared spell count, but the cleric is not the main damage dealer.' },
      vigour: { value: 0, ability: 'STR', why: 'The build does not scale with Strength.' },
      mirror: { value: 3, ability: 'WIS', why: '22 WIS is a solid support boost; give it to the carry if their main stat is still odd.' },
    },
    pros: [
      'Excellent early game and the safest healer for Honour Mode.',
      'Bless + Spirit Guardians make the entire party better.',
      'Heavy armour and high HP let the cleric hold a frontline slot.',
    ],
    cons: [
      'Low personal damage compared with S-tier builds.',
      'Concentration is heavily contested between Bless, Spirit Guardians and control spells.',
      'Needs good itemisation to contribute beyond healing and buffs.',
    ],
    sources: [
      { label: 'Hack the Minotaur — Honour Mode builds', url: 'https://hacktheminotaur.com/baldurs-gate-3/bg3-best-builds-for-honor-mode-ranked/' },
    ],
  },
  {
    id: 'moon-druid',
    name: 'The Moon Druid',
    tagline: 'Tavern Brawler turns Earth Myrmidon into a real damage engine while Wild Shape soaks the party’s damage.',
    companion: 'Halsin',
    split: 'Druid 12 (Circle of the Moon)',
    classes: [{ className: 'Druid', subclass: 'Circle of the Moon', levels: 12 }],
    race: ['Gold Dwarf', 'Wood Elf', 'Human'],
    background: 'Outlander',
    difficulty: 'Easy',
    tier: 'A',
    power: 84,
    ratings: { damage: 82, survivability: 90, utility: 80, earlyGame: 88 },
    roles: ['Tank', 'Frontline', 'Controller', 'Support'],
    primaryAbility: 'WIS',
    secondaryAbility: 'CON',
    pointBuy: { STR: 10, DEX: 14, CON: 14, INT: 8, WIS: 15, CHA: 8 },
    feats: ['4: Tavern Brawler', '8: War Caster', '12: +2 WIS (20) or Alert'],
    damageType: 'Slashing (wild shape) / lightning & cold (spells)',
    overview:
      'The Tavern Brawler version is the real damage meta for Moon Druid. Wild Shape gives you a separate HP pool and the form’s own Strength, and Tavern Brawler adds that Strength modifier an additional time to its attacks. Earth Myrmidon’s Grounded Thunder Strike is the key late-game interaction; the druid spell list still supplies Spike Growth, Create Water and control.',
    mechanics: [
      'Wild Shape uses the form’s physical stats, so your own STR/DEX/CHA boosts do not change its attack rolls. Tavern Brawler adds the form’s Strength modifier an additional time.',
      'Earth Myrmidon’s Grounded Thunder Strike receives Tavern Brawler on both damage rolls: twice for Bludgeoning and once for Thunder, including Honour Mode.',
      'You effectively have two health bars: the wild-shape pool absorbs hits, then your real HP is still there when the form drops.',
      'Spike Growth, Entangle and Create Water give the party terrain control and elemental combo setup.',
    ],
    combos: [
      {
        name: 'Earth Myrmidon + Tavern Brawler',
        description:
          'At level 10, use Earth Myrmidon’s Grounded Thunder Strike. Tavern Brawler adds the form’s STR modifier an additional time to both the Bludgeoning and Thunder damage rolls.',
      },
      {
        name: 'Create Water → party damage',
        description:
          'Create Water applies Wet to an area. The party’s lightning and cold casters immediately double their damage against those targets.',
      },
      {
        name: 'Spike Growth chokepoint',
        description:
          'Cast Spike Growth across a doorway, then shove or force enemies through it. Combine with a monk’s push or a thrower’s shove.',
      },
    ],
    leveling: sc('Druid', 'Circle of the Moon', 2, {
      1: ['Create Water', 'Entangle', 'Healing Word'],
      2: ['Wild Shape: bear / wolf', 'Combat Wild Shape'],
      3: ['Level 2 spells', 'Spike Growth'],
      4: ['Feat: Tavern Brawler'],
      5: ['Level 3 spells', 'Conjure Animals', 'Sleet Storm'],
      6: ['Primal Strike'],
      7: ['Level 4 spells', 'Ice Storm'],
      8: ['Feat: War Caster'],
      9: ['Level 5 spells'],
      10: ['Elemental Wild Shape: Earth Myrmidon'],
      11: ['Level 6 spells', 'Heroes’ Feast'],
      12: ['Feat: +2 WIS or Alert'],
    }),
    gear: [
      g('Weapon', 'Mourning Frost', 1, 'Underdark: assemble the cold components', 'Boosts cold damage if you use the spell half of the build.', undefined, true),
      g('Ring', 'Ring of Protection', 1, 'Steal the Sacred Idol quest', 'Defensive stats apply to both forms.', undefined, true),
      g('Cloak', 'Cloak of Protection', 2, 'Quartermaster Tulli, Last Light Inn', 'AC and saves in every form.'),
      g('Consumable', 'Elixir of the Colossus', 1, 'Craft or buy from alchemists', 'Enlarge helps the wild-shape frontline control space and shove.', ['Elixir of Hill Giant Strength']),
      g('Armor', 'Armour of Moonbasking', 3, 'Voiceless Penitent Bareki, Lower City Sewers', 'Designed for wild-shape tanks: temporary HP and damage reduction while transformed.', undefined, true),
    ],
    earlyGame: {
      summary:
        'Arguably the strongest level 2 character in the game. Wild Shape gives you a bear’s HP and attacks, which trivialises most Act 1 encounters. Tavern Brawler at 4 is the damage spike; before then, play for control and soak hits. The build is less gear-hungry than a normal martial because the forms supply the stats.',
      tips: [
        'Take Tavern Brawler at 4; do not waste the feat on a small WIS increase.',
        'Wild Shape is a resource: use it for the fights that would otherwise cost healing and consumables.',
        'Cast Spike Growth before transforming if you want the fight to be about control rather than DPS.',
        'Keep Create Water for the party’s lightning/cold characters — that combo is worth more than your own damage.',
        'At level 10, Earth Myrmidon’s Grounded Thunder Strike is the Tavern Brawler payoff.',
      ],
      powerSpikes: [
        { level: 2, note: 'Combat Wild Shape: a second health bar and strong early attacks.' },
        { level: 4, note: 'Tavern Brawler: the form’s STR is added an additional time.' },
        { level: 6, note: 'Primal Strike and stronger wild-shape attacks.' },
        { level: 10, note: 'Earth Myrmidon: Grounded Thunder Strike + Tavern Brawler.' },
        { level: 12, note: '+2 WIS or Alert for the spell side.' },
      ],
    },
    provides: ['Wet (Create Water)', 'Healing', 'Spike Growth', 'Summons'],
    wants: ['Lightning', 'Cold', 'Reverberation'],
    synergyTags: ['spellcaster', 'wis', 'druid', 'wild-shape', 'control', 'wet', 'summons', 'cold'],
    resourceFit: {
      hair: { value: 2, ability: 'WIS', why: 'WIS helps the spell side, but wild-shape attacks use the form’s STR. Permanent STR is not needed for the Tavern Brawler plan.' },
      vigour: { value: 0, ability: 'STR', why: 'Wild Shape ignores your STR; the form supplies its own. Give the Potion to a real STR carry.' },
      mirror: { value: 2, ability: 'WIS', why: 'Useful for spell DC, but a damage carry usually gets more from the Mirror.' },
    },
    pros: [
      'Tavern Brawler + Earth Myrmidon is a real meta damage engine.',
      'Best early-game tank and a huge HP sponge for Honour Mode.',
      'Excellent party utility: Create Water, Spike Growth, healing and summons.',
    ],
    cons: [
      'The Tavern Brawler payoff depends on using Earth Myrmidon at level 10.',
      'Concentration and wild-shape resources compete for the same turns.',
      'The build needs short rests and careful form choice.',
    ],
  },
  {
    id: 'evocation-wizard',
    name: 'The Evocation Wizard',
    tagline: 'The party’s artillery: sculpt Fireballs around the frontline and control entire rooms.',
    companion: 'Gale',
    split: 'Wizard 12 (School of Evocation)',
    classes: [{ className: 'Wizard', subclass: 'School of Evocation', levels: 12 }],
    race: ['High Elf', 'Drow', 'Human'],
    background: 'Sage',
    difficulty: 'Moderate',
    tier: 'B',
    power: 77,
    ratings: { damage: 82, survivability: 55, utility: 88, earlyGame: 58 },
    roles: ['Caster DPS', 'Controller', 'Support'],
    primaryAbility: 'INT',
    secondaryAbility: 'CON',
    pointBuy: { STR: 8, DEX: 14, CON: 14, INT: 15, WIS: 10, CHA: 8 },
    feats: ['4: +1 INT / +1 CON (18 INT)', '8: +2 INT (20)', '12: Alert / Lucky / War Caster'],
    damageType: 'Fire / cold / lightning (spell dependent)',
    overview:
      'The most flexible spellbook in the game. Evocation’s Sculpt Spells lets you drop Fireball on top of the frontline without friendly fire, and the wizard list covers every control, utility and elemental setup the party might need. It is powerful, but fragile and scroll-dependent early.',
    mechanics: [
      'Sculpt Spells lets chosen allies automatically succeed on your evocation saves and take no damage, so you can fill a room with fire safely.',
      'The wizard can learn scrolls, giving the party access to spells no other class can prepare.',
      'Fireball, Ice Storm, Sleet Storm and Hypnotic Pattern cover AoE, control and elemental combos.',
      'Arcane Recovery restores slots on a short rest, so the wizard can cast more big spells per day than a Sorcerer — but without metamagic.',
    ],
    combos: [
      {
        name: 'Frontline Fireball',
        description:
          'Sculpt Spells protects the melee. Cast Fireball on the enemies surrounding your barbarian; they take full damage while your allies take none.',
      },
      {
        name: 'Wet → Ice Storm',
        description:
          'The druid applies Wet, then the wizard casts a cold spell. Wet doubles the cold damage and can create ice surfaces that knock enemies prone.',
      },
      {
        name: 'Control then burst',
        description:
          'Hypnotic Pattern or Sleet Storm disables enemies. The party’s martials use the window to focus the most dangerous target.',
      },
    ],
    leveling: [
      lv(1, 'Wizard 1', ['Sleep', 'Magic Missile', 'Grease', 'Find Familiar']),
      lv(2, 'Wizard 2 — Evocation', ['Sculpt Spells', 'Evocation Savant']),
      lv(3, 'Wizard 3', ['Level 2 spells', 'Misty Step', 'Mirror Image']),
      lv(4, 'Wizard 4', ['Feat: +1 INT / +1 CON']),
      lv(5, 'Wizard 5', ['Fireball', 'Counterspell', 'Sleet Storm'], 'The build finally has its artillery.'),
      lv(6, 'Wizard 6', ['Potent Cantrip']),
      lv(7, 'Wizard 7', ['Level 4 spells', 'Ice Storm', 'Banishment']),
      lv(8, 'Wizard 8', ['Feat: +2 INT'], '20 INT.'),
      lv(9, 'Wizard 9', ['Level 5 spells', 'Hold Monster', 'Cone of Cold']),
      lv(10, 'Wizard 10', ['Empowered Evocation']),
      lv(11, 'Wizard 11', ['Level 6 spells', 'Globe of Invulnerability', 'Disintegrate']),
      lv(12, 'Wizard 12', ['Feat: Alert / Lucky / War Caster']),
    ],
    gear: [
      g('Weapon', 'Spellsparkler', 1, 'Rescue the Grand Duke: Counsellor Florrick’s reward (Waukeen’s Rest)', 'Arcane Charge boosts every damage spell and cantrip.', ['Mourning Frost']),
      g('Weapon', 'Mourning Frost', 1, 'Underdark cold components', 'Best if you lean into cold/wet combos.', undefined, true),
      g('Cloak', 'Cloak of Protection', 2, 'Quartermaster Tulli, Last Light Inn', 'Every point of AC matters on a d6 hit die.', ['Ring of Protection']),
      g('Weapon', 'Markoheshkir', 3, 'Ramazith’s Tower', 'Arcane Battery refunds a slot and the element choice fits the party setup.', ['Staff of Spellpower']),
      g('Consumable', 'Elixir of Peerless Focus', 2, 'Alchemists in Acts 2–3', 'Protects concentration on Hypnotic Pattern, Sleet Storm or another control spell.', ['Elixir of Battlemage’s Power']),
    ],
    earlyGame: {
      summary:
        'The weakest early game in this list. You have low HP, few slots and no Fireball until level 5. Play like a support: use Sleep and Grease, stay behind the frontline, and spend scrolls. Once level 5 arrives, Sculpt Spells makes the party’s positioning dramatically easier.',
      tips: [
        'Sleep and Grease are encounter-winning at level 1; do not rely on Fire Bolt to carry fights.',
        'Scribe every scroll you find — scrolls are how the wizard covers situations the prepared list cannot.',
        'Stay behind the frontline. One focused turn can drop a wizard before level 5.',
        'Use Find Familiar as a scout, a shove body and a Help action for allies.',
      ],
      powerSpikes: [
        { level: 2, note: 'Sculpt Spells: safe AoE around allies.' },
        { level: 5, note: 'Fireball, Counterspell and Sleet Storm: the build becomes artillery.' },
        { level: 8, note: '20 INT: more prepared spells and higher save DCs.' },
        { level: 11, note: 'Level 6 spells and Globe of Invulnerability.' },
      ],
    },
    provides: ['Fireball', 'Sculpt Spells', 'Control'],
    wants: ['Wet', 'Radiating Orbs', 'Frontline', 'Aura of Protection'],
    synergyTags: ['spellcaster', 'int', 'wizard', 'control', 'sculpt-spells', 'cold', 'fireball'],
    resourceFit: {
      hair: { value: 3, ability: 'INT', why: '17 → 18 INT improves prepared spells and save DC, but the wizard has a weak early game either way.' },
      vigour: { value: 0, ability: 'STR', why: 'Intelligence-based caster; Strength has no value.' },
      mirror: { value: 3, ability: 'INT', why: '22 INT is useful but the build is B-tier because of fragility and early-game weakness, not stats.' },
    },
    pros: [
      'Best AoE control and friendly-fire safety in the game.',
      'Scroll learning gives the party unmatched spell coverage.',
      'Excellent force multiplier for aggressive melee positioning.',
    ],
    cons: [
      'Very fragile early; needs protection and consumables.',
      'No metamagic or short-rest burst like the Sorlock.',
      'Scroll dependence means more inventory management than other casters.',
    ],
    sources: [{ label: 'Gamestegy — build database', url: 'https://gamestegy.com/bg3/builds' }],
  },
  {
    id: 'wild-magic-sorcerer',
    name: 'The Wild Magic Gambler',
    tagline: 'Enormous highs, hilarious lows, and a surge table that refuses to respect your min/max spreadsheet.',
    companion: 'Tav',
    split: 'Sorcerer 12 (Wild Magic)',
    classes: [{ className: 'Sorcerer', subclass: 'Wild Magic', levels: 12 }],
    race: ['Asmodeus Tiefling', 'Drow', 'Any CHA race'],
    background: 'Charlatan',
    difficulty: 'Easy',
    tier: 'C',
    power: 70,
    ratings: { damage: 76, survivability: 52, utility: 74, earlyGame: 62 },
    roles: ['Caster DPS', 'Controller', 'Face'],
    primaryAbility: 'CHA',
    secondaryAbility: 'CON',
    pointBuy: { STR: 8, DEX: 14, CON: 14, INT: 8, WIS: 10, CHA: 15 },
    feats: ['4: +1 CHA / +1 CON (18 CHA)', '8: +2 CHA (20)', '12: Alert / Lucky'],
    damageType: 'Random / force / fire',
    overview:
      'A deliberately unranked-for-reliability pick. Wild Magic can produce brilliant turns and fight-ending disasters, which is exactly what a min/max spreadsheet is designed to avoid. It is included because the app should be honest: it is fun, but it is not the optimal Sorcerer.',
    mechanics: [
      'Wild Magic Surges trigger randomly when you cast levelled spells, creating effects you cannot plan around.',
      'Tides of Chaos gives advantage on your next attack roll, ability check or saving throw. After use, your next levelled spell has a 50% chance to trigger a Wild Magic Surge instead of the normal 5%; the charge recharges on a short or long rest.',
      'The underlying Sorcerer chassis is still good: metamagic, CHA-based casting and strong spells.',
      'Controlled Surge-style play is a roleplay choice, not a power-gaming one.',
    ],
    combos: [
      {
        name: 'Tides of Chaos → big spell',
        description:
          'Use advantage on an important attack roll or save-or-suck setup, then accept the surge risk.',
      },
      {
        name: 'Quickened chaos',
        description:
          'Quickened Spell lets you cast a levelled spell as a bonus action and still fire a cantrip, multiplying both damage and surge opportunities.',
      },
    ],
    leveling: [
      lv(1, 'Sorcerer 1 — Wild Magic', ['Chaos Bolt', 'Shield', 'Magic Missile']),
      lv(2, 'Sorcerer 2', ['Sorcery points', 'Metamagic: Quickened Spell']),
      lv(3, 'Sorcerer 3', ['Metamagic: Twinned Spell', 'Level 2 spells']),
      lv(4, 'Sorcerer 4', ['Feat: +1 CHA / +1 CON']),
      lv(5, 'Sorcerer 5', ['Fireball', 'Counterspell']),
      lv(6, 'Sorcerer 6', ['Bend Luck']),
      lv(7, 'Sorcerer 7', ['Level 4 spells']),
      lv(8, 'Sorcerer 8', ['Feat: +2 CHA']),
      lv(9, 'Sorcerer 9', ['Level 5 spells']),
      lv(10, 'Sorcerer 10', ['Metamagic: Heightened Spell']),
      lv(11, 'Sorcerer 11', ['Level 6 spells']),
      lv(12, 'Sorcerer 12', ['Feat: Alert / Lucky']),
    ],
    gear: [
      g('Weapon', 'Spellsparkler', 1, 'Rescue the Grand Duke: Counsellor Florrick’s reward (Waukeen’s Rest)', 'Boosts the damage spells you do control.', undefined, true),
      g('Helmet', 'Birthright', 3, 'Sorcerous Sundries', '+2 CHA improves save DC and Eldritch Blast-style scaling.', undefined, true),
      g('Weapon', 'Markoheshkir', 3, 'Ramazith’s Tower', 'Arcane Battery keeps the spell slot engine running.', ['Staff of Spellpower']),
      g('Cloak', 'Cloak of Protection', 2, 'Quartermaster Tulli, Last Light Inn', 'A fragile caster needs every defensive bonus.', undefined, true),
    ],
    earlyGame: {
      summary:
        'Play it like a normal Sorcerer and accept that the early game is swingy. The build is C-tier because variance is the enemy of optimisation, not because the moment-to-moment turns are weak.',
      tips: [
        'Use Tides of Chaos on rolls that matter; do not waste it on routine attacks.',
        'Keep healing and escape tools available because a surge can create a problem instantly.',
        'If you want reliability, reroll into Draconic or Storm Sorcery — the app will not judge you.',
      ],
      powerSpikes: [
        { level: 3, note: 'Quickened Spell: the Sorcerer engine starts.' },
        { level: 5, note: 'Fireball and Counterspell.' },
        { level: 8, note: '20 CHA: save DC and damage both improve.' },
        { level: 12, note: 'Final feat and level 6 spells — still at the mercy of the surge table.' },
      ],
    },
    provides: ['Haste'],
    wants: ['Aura of Protection', 'Frontline', 'Wet'],
    synergyTags: ['spellcaster', 'charisma', 'wild-magic', 'control'],
    resourceFit: {
      hair: { value: 3, ability: 'CHA', why: '17 → 18 CHA is useful, but a min/max party will usually give the hair to a more reliable carry.' },
      vigour: { value: 0, ability: 'STR', why: 'No Strength scaling.' },
      mirror: { value: 3, ability: 'CHA', why: '22 CHA is a clean boost to save DC, but it does not remove the variance.' },
    },
    pros: [
      'Extremely fun and unpredictable.',
      'Still has the strong Sorcerer metamagic chassis.',
      'Can produce spectacular turns that no other subclass can match.',
    ],
    cons: [
      'Surges can hurt your own party or waste turns.',
      'Worst reliability in the tier list — the opposite of min/maxing.',
      'Strictly worse than Draconic or Storm Sorcerer for planned playthroughs.',
    ],
  },
  {
    id: 'rakish-duelist',
    name: 'The Rakish Duelist',
    tagline: 'A published Patch 8 multiclass: Hexblade blade pact plus Swashbuckler hit-and-run, all on Charisma.',
    companion: 'Wyll / Tav',
    split: 'Warlock 5 (Hexblade) / Rogue 7 (Swashbuckler)',
    classes: [
      { className: 'Warlock', subclass: 'Hexblade', levels: 5 },
      { className: 'Rogue', subclass: 'Swashbuckler', levels: 7 },
    ],
    race: ['Asmodeus Tiefling', 'Drow', 'High Half-Elf'],
    background: 'Charlatan',
    difficulty: 'Advanced',
    tier: 'B',
    power: 80,
    ratings: { damage: 82, survivability: 70, utility: 76, earlyGame: 84 },
    roles: ['Melee DPS', 'Face', 'Scout'],
    primaryAbility: 'CHA',
    secondaryAbility: 'CON',
    pointBuy: { STR: 8, DEX: 14, CON: 14, INT: 8, WIS: 10, CHA: 15 },
    feats: ['4: Great Weapon Master (post-Hexblade)', '8: +2 CHA (or +1 CHA / +1 CON)', '12: — (Rogue 7)'],
    damageType: 'Slashing / psychic (Sneak Attack) / necrotic (Hexblade)',
    overview:
      'A published Patch 8 multiclass, not an original experiment. Rogue levels come first for skills and Swashbuckler, then Hexblade supplies Charisma weapon attacks and Extra Attack, then the build finishes with Rogue 7 and Evasion. It is a mobile duelist that uses CHA for attacks, spells and dialogue.',
    mechanics: [
      'Hex Warrior uses CHA for weapon attacks, so one stat drives attack rolls, spell DC, dialogue and some subclass features.',
      'Pact of the Blade’s level 5 extra attack keeps the martial half from falling behind the Rogue half.',
      'Rakish Sneak Attack works without advantage if no other combatant is within 2 m of the target, or if all other combatants are more than 5 m away and you have an ally within 5 m.',
      'Fancy Footwork prevents opportunity attacks from the target you melee attacked for the rest of your turn, so you can poke and reposition without Cunning Action.',
      'Level order matters: Rogue 1–4 → Hexblade 1–5 → Swashbuckler 5–7. The final split is published, but the order is what makes it function.',
    ],
    combos: [
      {
        name: 'Isolate and vanish',
        description:
          'Attack an enemy with no other combatant within 2 m to trigger Rakish Sneak Attack, then walk away. Fancy Footwork prevents that target’s opportunity attack for the rest of the turn.',
      },
      {
        name: 'Hold Person → crit duel',
        description:
          'The party cleric holds a humanoid. Your CHA-based weapon attacks automatically crit in melee, and Sneak Attack dice are rolled twice.',
      },
      {
        name: 'Darkness duelist',
        description:
          'Take Devil’s Sight and fight from magical darkness. Enemies are blinded while you attack normally — but remember that your allies cannot see through it either.',
      },
    ],
    leveling: [
      lv(1, 'Rogue 1', ['Sneak Attack', 'Expertise: Persuasion / Acrobatics']),
      lv(2, 'Rogue 2', ['Cunning Action']),
      lv(3, 'Rogue 3 — Swashbuckler', ['Fancy Footwork', 'Rakish Sneak Attack'], 'The hit-and-run engine comes online.'),
      lv(4, 'Rogue 4', ['Feat: Great Weapon Master'], 'Take +2 DEX instead if you want a smoother pre-Hexblade start.'),
      lv(5, 'Warlock 1 — Hexblade', ['Hex Warrior', 'Shield', 'Wrathful Smite']),
      lv(6, 'Warlock 2', ['Invocations: Devil’s Sight', 'Beguiling Influence']),
      lv(7, 'Warlock 3', ['Pact of the Blade', 'Pact Weapon']),
      lv(8, 'Warlock 4', ['Feat: +2 CHA or +1 CHA / +1 CON']),
      lv(9, 'Warlock 5', ['Deepened Pact: Extra Attack']),
      lv(10, 'Rogue 5', ['Uncanny Dodge']),
      lv(11, 'Rogue 6', ['Additional Expertise']),
      lv(12, 'Rogue 7', ['Evasion'], 'Final package; no third feat in this split.'),
    ],
    gear: [
      g('Weapon', 'Phalar Aluve', 1, 'Underdark, near the Selûnite outpost', 'A finesse longsword with a party buff/debuff song. Fits a duelist perfectly.'),
      g('Ring', 'Ring of Protection', 1, 'Steal the Sacred Idol quest', 'AC and saves for a character who likes being in melee.', undefined, true),
      g('Armor', 'Yuan-Ti Scale Mail', 2, 'Lann Tarv, Moonrise Towers', 'Medium armour without Stealth disadvantage; excellent for the Rogue half.', ['Studded Leather +1']),
      g('Cloak', 'Cloak of Protection', 2, 'Quartermaster Tulli, Last Light Inn', 'General defensive upgrade.'),
      g('Helmet', 'Birthright', 3, 'Sorcerous Sundries', '+2 CHA improves attack rolls, spell DC and dialogue at once.', undefined, true),
    ],
    earlyGame: {
      summary:
        'Rogue-first is smooth: Sneak Attack and Cunning Action at levels 1–2, Swashbuckler at 3, then Hexblade at 5 for Charisma attacks and Extra Attack. Use a finesse weapon until Hexblade is online; Great Weapon Master is a post-level-5 choice.',
      tips: [
        'Use Phalar Aluve or another finesse/heavy weapon that Hex Warrior can support; Great Weapon Master is not useful with 8 STR before Hexblade.',
        'Wrathful Smite and Hexblade’s curse are limited resources — spend them on priority targets.',
        'Do not dual-wield by default; the build wants its bonus actions for Swashbuckler and Warlock tools.',
        'If the published variant does not fit your party, respec into a standard Hexblade or Sorlock; the cost is only 100 gold.',
      ],
      powerSpikes: [
        { level: 3, note: 'Swashbuckler: isolated Sneak Attack and free disengages.' },
        { level: 5, note: 'Hexblade: CHA weapon attacks and medium armour.' },
        { level: 9, note: 'Deepened Pact: Extra Attack.' },
        { level: 12, note: 'Rogue 7: Evasion.' },
      ],
    },
    provides: [],
    wants: ['Hold Person', 'Haste', 'Bless', 'Aura of Protection', 'Darkness support'],
    synergyTags: ['martial', 'charisma', 'dex', 'extra-attack', 'scout', 'control'],
    resourceFit: {
      hair: { value: 3, ability: 'CHA', why: '17 → 18 CHA is attack, damage, DC and dialogue in one point.' },
      vigour: { value: 0, ability: 'STR', why: 'Hex Warrior makes STR irrelevant.' },
      mirror: { value: 3, ability: 'CHA', why: '22 CHA is a clean late-game upgrade for attacks and spells.' },
    },
    pros: [
      'Published Rogue-first variant with a real level order.',
      'One stat covers attacks, spells and dialogue.',
      'Excellent mobility and a clean answer to opportunity attacks.',
    ],
    cons: [
      'Great Weapon Master is weak before Hexblade at level 5.',
      'Lower burst than a Sorcadin and less control than a pure caster.',
      'Wants the same CHA resources as the Bard and Sorcerer.',
    ],
    sources: [
      { label: 'PC Gamer — Hexbuckler', url: 'https://www.pcgamer.com/baldurs-gate-3-multiclass-builds/' },
      { label: 'EIP — Hexblade 5/Swashbuckler 7', url: 'https://eip.gg/bg3/builds/hexblade-5-swashbuckler-7/' },
    ],
  },
  {
    id: 'twin-reaper',
    name: 'The Twin Reaper',
    tagline: 'A one-level Death Cleric dip that lets an INT wizard hit two targets with necromancy cantrips.',
    experimental: true,
    companion: 'Gale / Tav',
    split: 'Cleric 1 (Death) / Wizard 11 (Necromancy)',
    classes: [
      { className: 'Cleric', subclass: 'Death Domain', levels: 1 },
      { className: 'Wizard', subclass: 'School of Necromancy', levels: 11 },
    ],
    race: ['High Elf', 'Drow', 'Human'],
    background: 'Sage',
    difficulty: 'Advanced',
    tier: 'B',
    power: 76,
    ratings: { damage: 78, survivability: 58, utility: 86, earlyGame: 80 },
    roles: ['Caster DPS', 'Controller', 'Support'],
    primaryAbility: 'INT',
    secondaryAbility: 'CON',
    pointBuy: { STR: 8, DEX: 14, CON: 14, INT: 15, WIS: 10, CHA: 8 },
    feats: ['5: +1 INT / +1 CON (18 INT)', '9: +2 INT (20)', '12: — (Wizard 11)'],
    damageType: 'Necrotic (cantrips) / spell-dependent',
    overview:
      'An original experiment: take exactly one level of Death Domain so Reaper lets single-target necromancy cantrips hit two creatures, then put every remaining level into an INT-based Necromancy Wizard. The opening is excellent and the late game has the full wizard spellbook; the open question is whether two-target cantrips stay relevant once real caster engines come online.',
    mechanics: [
      'Reaper lets a necromancy cantrip that normally targets one creature target two. That is a free second attack/save every turn with no spell slot.',
      'Because the rest of the build is Wizard, those cantrips use Intelligence and scale with character level, not Cleric level.',
      'Death Domain’s martial weapon proficiency and Reaper are the reasons for the dip; it does not grant heavy armour.',
      'Necromancy Wizard adds Grim Harvest and undead tools, so the build has a minion plan if the cantrip plan falls off.',
      'This is unproven: the build is deliberately marked experimental and should be tested before a no-reload run.',
    ],
    combos: [
      {
        name: 'Two-target Toll the Dead',
        description:
          'Toll the Dead normally hits one target. Reaper lets it hit a second, so the build can pressure two enemies every turn without spending a slot.',
      },
      {
        name: 'Two-target Chill Touch',
        description:
          'Use Chill Touch on two priority targets to apply its healing-prevention rider while your martials focus them.',
      },
      {
        name: 'Wet → cold wizard',
        description:
          'The druid applies Wet, then the wizard casts Ice Storm or another cold spell for doubled damage and ice control.',
      },
    ],
    leveling: [
      lv(1, 'Cleric 1 — Death Domain', ['Reaper', 'Toll the Dead', 'Chill Touch', 'Heavy armour'], 'A one-level dip with immediate two-target cantrips.'),
      lv(2, 'Wizard 1', ['Sleep', 'Magic Missile', 'Find Familiar']),
      lv(3, 'Wizard 2 — Necromancy', ['Grim Harvest']),
      lv(4, 'Wizard 3', ['Level 2 spells', 'Misty Step']),
      lv(5, 'Wizard 4', ['Feat: +1 INT / +1 CON'], 'Feat at Wizard class level 4.'),
      lv(6, 'Wizard 5', ['Fireball', 'Animate Dead', 'Counterspell']),
      lv(7, 'Wizard 6', ['Undead Thralls']),
      lv(8, 'Wizard 7', ['Level 4 spells', 'Ice Storm']),
      lv(9, 'Wizard 8', ['Feat: +2 INT'], '20 INT.'),
      lv(10, 'Wizard 9', ['Level 5 spells', 'Hold Monster']),
      lv(11, 'Wizard 10', ['Inured to Undeath']),
      lv(12, 'Wizard 11', ['Level 6 spells', 'Disintegrate']),
    ],
    gear: [
      g('Weapon', 'Spellsparkler', 1, 'Rescue the Grand Duke: Counsellor Florrick’s reward (Waukeen’s Rest)', 'Arcane Charge improves every damage spell; the cantrip plan benefits too.', ['Mourning Frost']),
      g('Ring', 'Ring of Protection', 1, 'Steal the Sacred Idol quest', 'A fragile caster needs AC and saves.', undefined, true),
      g('Cloak', 'Cloak of Protection', 2, 'Quartermaster Tulli, Last Light Inn', 'General defensive upgrade.'),
      g('Weapon', 'Markoheshkir', 3, 'Ramazith’s Tower', 'Arcane Battery and an element choice that fits the party.', ['Staff of Spellpower']),
      g('Consumable', 'Elixir of Peerless Focus', 2, 'Alchemists in Acts 2–3', 'Concentration protection for the wizard’s control spells.', ['Elixir of Battlemage’s Power']),
    ],
    earlyGame: {
      summary:
        'One of the more unusual strong starts: Reaper lets a single-target necromancy cantrip hit two creatures at level 1, and the wizard spellbook follows immediately. You are still a d6 hit-die caster with no heavy-armour proficiency, so stay behind the party and treat the second cantrip target as free value.',
      tips: [
        'Cast Toll the Dead on two targets every turn; it costs nothing and scales with character level.',
        'Do not stand in melee just because you took a Cleric level; you are still a wizard.',
        'Take the Wizard levels immediately after the Cleric dip — delaying spell progression defeats the purpose.',
        'If the two-target cantrip feels underwhelming after level 5, respec into a straight Necromancy or Evocation Wizard.',
      ],
      powerSpikes: [
        { level: 1, note: 'Reaper: two-target necromancy cantrips.' },
        { level: 6, note: 'Fireball, Counterspell and Animate Dead arrive.' },
        { level: 9, note: '20 INT: the full wizard save DC online.' },
        { level: 12, note: 'Level 6 spells; the theorycraft is judged here.' },
      ],
    },
    provides: ['Healing', 'Control'],
    wants: ['Wet', 'Frontline', 'Aura of Protection'],
    synergyTags: ['spellcaster', 'int', 'wizard', 'control', 'cold', 'healer'],
    resourceFit: {
      hair: { value: 3, ability: 'INT', why: '17 → 18 INT helps the wizard half, but the cantrip plan is not strong enough to demand the hair.' },
      vigour: { value: 0, ability: 'STR', why: 'Heavy armour is the only reason STR matters, and even that is optional.' },
      mirror: { value: 3, ability: 'INT', why: '22 INT is useful, but an experimental build should not automatically outrank a proven carry.' },
    },
    pros: [
      'Genuinely different: a one-level dip that changes cantrip targeting.',
      'Strong level 1 and full wizard progression afterward.',
    ],
    cons: [
      'Unproven: the two-target cantrip may fall off after the party’s main engines arrive.',
      'The 1-level Cleric dip means one fewer high-level spell slot than a pure wizard.',
      'Necromancy-specific gear and summons compete for inventory and concentration.',
    ],
    sources: [
      { label: 'IGN — Patch 8 subclass reference', url: 'https://www.ign.com/wikis/baldurs-gate-3/New_Subclasses_in_Patch_8' },
    ],
  },
]

export const BUILDS: Build[] = [
  ...BASE_BUILDS,
  ...EXTRA_BUILDS,
  ...COMMUNITY_BUILDS,
  ...VARIANT_BUILDS,
  ...NAMED_BUILDS,
  ...LINKED_BUILDS,
]

export const BUILD_BY_ID: Record<string, Build> = Object.fromEntries(
  BUILDS.map((b) => [b.id, b]),
)

export const TIER_ORDER: Build['tier'][] = ['S', 'A', 'B', 'C']

/** Shared rank order: tier first, then full-run power, then name. */
export const compareBuildsByRank = (a: Build, b: Build): number =>
  TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier) ||
  b.power - a.power ||
  a.name.localeCompare(b.name)

export const TIER_META: Record<
  Build['tier'],
  { label: string; description: string; color: string; ring: string }
> = {
  S: {
    label: 'S — Build-around',
    description: 'The strongest builds in the game. Draft one and build the party around it.',
    color: 'text-gold-300',
    ring: 'border-gold-400/60 bg-gold-500/10',
  },
  A: {
    label: 'A — Excellent',
    description: 'Slightly less explosive, but reliable and strong in every act.',
    color: 'text-arcane-400',
    ring: 'border-arcane-400/50 bg-arcane-500/10',
  },
  B: {
    label: 'B — Strong with caveats',
    description: 'Powerful, but has a weak phase, a role conflict, or poor stat-resource scaling.',
    color: 'text-sky-300',
    ring: 'border-sky-400/40 bg-sky-500/10',
  },
  C: {
    label: 'C — Fun, not optimal',
    description: 'Playable, but variance or inefficiency keeps it below the min/max picks.',
    color: 'text-parchment-400',
    ring: 'border-parchment-400/30 bg-parchment-400/5',
  },
}
