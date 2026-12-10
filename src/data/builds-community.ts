import type { Ability, Build, GearItem, LevelStep } from '../types'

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

const ab = (STR: number, DEX: number, CON: number, INT: number, WIS: number, CHA: number): Record<Ability, number> => ({
  STR,
  DEX,
  CON,
  INT,
  WIS,
  CHA,
})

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

export const COMMUNITY_BUILDS: Build[] = [
  {
    id: 'rivington-rat',
    name: 'The Rivington Rat',
    tagline: 'A Guild-themed Thief/Trickster for pickpocketing, lockpicking and funding the party.',
    experimental: true,
    companion: 'Astarion / Hireling',
    split: 'Rogue 11 (Thief) / Cleric 1 (Trickery)',
    classes: [
      { className: 'Rogue', subclass: 'Thief', levels: 11 },
      { className: 'Cleric', subclass: 'Trickery Domain', levels: 1 },
    ],
    race: ['Lightfoot Halfling', 'Drow', 'Wood Half-Elf'],
    background: 'Urchin',
    difficulty: 'Moderate',
    tier: 'B',
    power: 72,
    ratings: { damage: 55, survivability: 78, utility: 98, earlyGame: 90 },
    roles: ['Scout', 'Support', 'Face'],
    primaryAbility: 'DEX',
    secondaryAbility: 'CHA',
    pointBuy: ab(8, 15, 14, 8, 10, 15),
    feats: ['5: +2 DEX (19)', '9: Athlete (+1 DEX, 20)', '11: Alert'],
    damageType: 'Piercing (Sneak Attack) / utility',
    overview:
      'A Rivington Rats-inspired utility build for the player who wants to own every lock and merchant. It uses the published pickpocket/lockpick shell: Rogue 1, Trickery Cleric 1, then Thief to 11. Reliable Talent at 11 makes proficient checks consistent, and the build works as a main character or an optimized hireling. The exact Reddit thread was not available, so this is a mechanics-first interpretation of the Rivington Rat concept.',
    mechanics: [
      'Lockpicking and pickpocketing use Sleight of Hand; Urchin supplies Sleight of Hand and Stealth, and Expertise makes the checks reliable.',
      'Reliable Talent at Rogue 11 means proficient ability checks cannot roll below 10, which removes most of the variance from stealing and locks.',
      'Thief’s extra bonus action gives another Hide/Dash/Disengage, making it easy to enter stealth, steal, and leave.',
      'Trickery Cleric 1 is a small early-game package: Sanctuary, Blessing of the Trickster and a thematic Guild fit.',
      'This build is for resources and scouting, not combat. A hireling version lets the four combat slots stay optimized.',
    ],
    combos: [
      {
        name: 'Turn-based pickpocket',
        description:
          'Enter turn-based mode, hide outside the NPC’s vision cone, then open pickpocket. Opening and closing the window is safe while unseen.',
      },
      {
        name: 'Send to party → sell back',
        description:
          'Steal small, high-value items, send them to a party member, then sell them back to the same merchant to empty their inventory and gold.',
      },
      {
        name: 'Thief escape',
        description:
          'Use the extra bonus action to Hide or Dash after a steal, or to leave combat before the room turns hostile.',
      },
    ],
    leveling: [
      lv(1, 'Rogue 1', ['Sneak Attack', 'Expertise: Sleight of Hand / Stealth']),
      lv(2, 'Cleric 1 — Trickery Domain', ['Sanctuary', 'Blessing of the Trickster']),
      lv(3, 'Rogue 2', ['Cunning Action']),
      lv(4, 'Rogue 3 — Thief', ['Fast Hands', 'Second bonus action']),
      lv(5, 'Rogue 4', ['Feat: +2 DEX']),
      lv(6, 'Rogue 5', ['Uncanny Dodge']),
      lv(7, 'Rogue 6', ['Additional Expertise']),
      lv(8, 'Rogue 7', ['Evasion']),
      lv(9, 'Rogue 8', ['Feat: Athlete (+1 DEX)']),
      lv(10, 'Rogue 9', ['Supreme Sneak']),
      lv(11, 'Rogue 10', ['Feat: Alert']),
      lv(12, 'Rogue 11', ['Reliable Talent']),
    ],
    gear: [
      g('Tool', 'Thieves’ Tools', 1, 'Camp supplies and traders', 'Required for locks and traps; keep a stack on the character.'),
      g('Armor', 'Studded Leather +1', 1, 'Act 1 traders', 'Light armour keeps the build mobile and stealthy.', ['Yuan-Ti Scale Mail']),
      g('Ring', 'Ring of Protection', 1, 'Steal the Sacred Idol quest', 'AC and saves for a character who should not be hit.'),
      g('Cloak', 'Cloak of Protection', 2, 'Quartermaster Tulli, Last Light Inn', 'General defensive upgrade.'),
      g('Consumable', 'Potion of Invisibility', 1, 'Traders and alchemists', 'Use it to reach a difficult lock or escape after a steal.', ['Potion of Speed']),
    ],
    earlyGame: {
      summary:
        'This build is strongest when you treat it as a resource engine. Start Rogue for skills, take the Trickery Cleric dip at 2, and become Thief at 4. Use turn-based mode and stealth to steal early valuables; the combat build is secondary.',
      tips: [
        'Take Urchin for Sleight of Hand and Stealth, and Expertise in both as soon as possible.',
        'Enter turn-based mode before pickpocketing so NPC vision cones and patrols are easier to manage.',
        'Send stolen items to a party member, then sell them back to the merchant to empty their inventory.',
        'If a hireling is caught, the rest of the party is usually not dragged into the fight; resurrect or re-recruit and move on.',
      ],
      powerSpikes: [
        { level: 2, note: 'Trickery Cleric: Sanctuary and Blessing of the Trickster.' },
        { level: 4, note: 'Thief: extra bonus action for Hide/Dash.' },
        { level: 5, note: 'Uncanny Dodge and DEX improvement.' },
        { level: 9, note: 'Athlete: DEX 20 and better movement.' },
        { level: 11, note: 'Alert: better initiative for escaping.' },
        { level: 12, note: 'Reliable Talent: the pickpocket/lockpick engine.' },
      ],
    },
    provides: ['Lockpicking', 'Pickpocketing', 'Stealth', 'Scouting'],
    wants: ['Party members who can sell stolen goods', 'Frontline'],
    synergyTags: ['dex', 'scout', 'thief', 'mobile', 'face'],
    resourceFit: {
      hair: { value: 2, ability: 'DEX', why: 'DEX improves lockpicking, pickpocketing and attack rolls, but this is a utility build.' },
      vigour: { value: 0, ability: 'STR', why: 'No Strength scaling.' },
      mirror: { value: 2, ability: 'DEX', why: 'Useful for checks and AC, but a combat carry usually gets more.' },
    },
    pros: [
      'Best-in-class lockpicking and pickpocketing.',
      'Can be run as a hireling so the combat party stays optimized.',
      'Reliable Talent makes the resource engine consistent.',
    ],
    cons: [
      'Low combat damage.',
      'The exact Reddit version was not available; this is a mechanics-first interpretation.',
      'Stealing can turn NPCs hostile if the hireling is caught.',
    ],
    sources: [
      { label: 'Gamestegy — Ultimate Pickpocket Build', url: 'https://gamestegy.com/post/bg3/1590/pickpocket-build' },
      { label: 'bg3.wiki — Stealing', url: 'https://bg3.wiki/wiki/Stealing' },
    ],
  },
  {
    id: 'arcane-trickster',
    name: 'The Cold-Handed Trickster',
    tagline: 'Invisible Mage Hand throws water bottles, then Ray of Frost and cold scrolls punish the Wet targets.',
    companion: 'Astarion / Tav',
    split: 'Rogue 12 (Arcane Trickster)',
    classes: [{ className: 'Rogue', subclass: 'Arcane Trickster', levels: 12 }],
    race: ['Drow', 'High Elf', 'Wood Half-Elf'],
    background: 'Urchin',
    difficulty: 'Advanced',
    tier: 'B',
    power: 76,
    ratings: { damage: 72, survivability: 70, utility: 94, earlyGame: 76 },
    roles: ['Controller', 'Scout', 'Ranged DPS'],
    primaryAbility: 'DEX',
    secondaryAbility: 'INT',
    pointBuy: ab(8, 15, 14, 15, 10, 8),
    feats: ['4: +1 DEX / +1 INT (18 DEX)', '8: +2 DEX (20)', '10: Alert', '12: +2 INT or Lucky'],
    damageType: 'Cold (cantrips/scrolls) / piercing (Sneak Attack)',
    overview:
      'A utility-focused Arcane Trickster built around the Mage Hand water-bottle loop. The hand is invisible and permanent, can flank for Sneak Attack, and can throw water bottles to apply Wet without spending your own action. Ray of Frost and cold scrolls then exploit the doubled cold damage. It is not a top-tier DPS build; it is a control and utility engine that makes the party’s elemental damage better.',
    mechanics: [
      'Mage Hand Legerdemain is invisible and permanent. Drop a water bottle on the ground for free, then have the hand throw it to apply Wet; the hand’s invisibility ends when it acts, but it still flanks.',
      'Wet doubles Cold and Lightning damage. Ray of Frost is a cantrip, and Chromatic Orb can be set to cold; higher-level cold spells come from scrolls.',
      'The hand counts as an ally within 1.5 m for Sneak Attack, so you do not need a frontline partner adjacent or to spend a bonus action Hiding.',
      'Arcane Trickster has limited spell slots and mostly Enchantment/Illusion spells; the build wins through cantrips, scrolls, consumables and positioning rather than raw spell slots.',
      'Dropping an item for the hand to throw does not cost an action, but the hand’s action breaks its invisibility. Summon it outside allies’ vision to avoid the See Invisibility bug.',
    ],
    combos: [
      {
        name: 'Water bottle → Ray of Frost',
        description:
          'Drop a water bottle near the Mage Hand, have the hand throw it to apply Wet, then cast Ray of Frost. Wet doubles the cold damage and can create an ice surface.',
      },
      {
        name: 'Mage Hand flank → Sneak Attack',
        description:
          'Place the hand within 1.5 m of the target. You can trigger Sneak Attack without Advantage as long as you do not have Disadvantage.',
      },
      {
        name: 'Scroll of Ice Storm',
        description:
          'Use a scroll for the big cold AoE the Rogue cannot learn normally. Wet doubles the cold component, and the ice surface adds control.',
      },
    ],
    leveling: sc('Rogue', 'Arcane Trickster', 3, {
      1: ['Sneak Attack', 'Expertise: Stealth / Sleight of Hand'],
      2: ['Cunning Action'],
      3: ['Mage Hand Legerdemain', 'Ray of Frost', 'Minor Illusion', 'Chromatic Orb (expanded)', 'Tasha’s Hideous Laughter'],
      4: ['Feat: +1 DEX / +1 INT'],
      5: ['Uncanny Dodge'],
      6: ['Additional Expertise'],
      7: ['Evasion', 'Level 2 spell slots'],
      8: ['Feat: +2 DEX', 'Expanded spell: Hold Person'],
      9: ['Magical Ambush'],
      10: ['Feat: Alert'],
      11: ['Reliable Talent'],
      12: ['Feat: +2 INT / Lucky'],
    }),
    gear: [
      g('Consumable', 'Water Bottle', 1, 'Camp supplies and general traders', 'Drop one near the Mage Hand; the hand throws it to apply Wet without spending your action.'),
      g('Weapon', 'Hand Crossbow +1', 1, 'Roah Moonglow, Shattered Sanctum', 'Dual-wield for bonus-action attacks once Mage Hand handles your Sneak Attack setup.'),
      g('Weapon', 'Mourning Frost', 1, 'Underdark cold components', 'Boosts cold damage if you use the staff/spell side.', undefined, true),
      g('Ring', 'Ring of Protection', 1, 'Steal the Sacred Idol quest', 'AC and saves on a utility character.'),
      g('Consumable', 'Scroll of Ice Storm', 2, 'Scribes and traders', 'A level 4 cold spell the Rogue cannot learn normally; use it on Wet targets.'),
      g('Consumable', 'Scroll of Cone of Cold', 3, 'Scribes and traders', 'A large cold finisher; Wet doubles the cold damage.'),
    ],
    earlyGame: {
      summary:
        'Arcane Trickster starts at level 3. Before that, play a normal Rogue with Cunning Action. Once Mage Hand arrives, you can apply Wet from stealth with water bottles and use Ray of Frost, which is a much better use of the build than trying to out-damage a Fighter.',
      tips: [
        'Drop water bottles on the ground for free, then have the Mage Hand throw them; the hand’s action breaks its invisibility, but it still flanks.',
        'Summon the hand outside allies’ vision to avoid the See Invisibility bug, then move it into flanking position.',
        'Use Ray of Frost as your default cold cantrip and save spell slots for control or utility.',
        'Carry scrolls for the cold spells your Rogue cannot learn; the build is a scroll caster as much as a Rogue.',
      ],
      powerSpikes: [
        { level: 3, note: 'Mage Hand Legerdemain: permanent flanking and water-bottle setups.' },
        { level: 5, note: 'Uncanny Dodge and better cantrip scaling.' },
        { level: 8, note: 'Second expanded wizard spell and 20 DEX.' },
        { level: 9, note: 'Magical Ambush: enemies have disadvantage on saves against your spells.' },
        { level: 11, note: 'Reliable Talent: consistent skill checks.' },
      ],
    },
    provides: ['Mage Hand flank', 'Wet setup', 'Control', 'Lockpicking'],
    wants: ['Cold damage dealers', 'Lightning damage dealers', 'Frontline'],
    synergyTags: ['spellcaster', 'int', 'rogue', 'control', 'wet', 'cold', 'scout', 'arcane-trickster'],
    resourceFit: {
      hair: { value: 3, ability: 'DEX', why: '17 → 18 DEX improves attacks, AC and initiative.' },
      vigour: { value: 0, ability: 'STR', why: 'No Strength scaling.' },
      mirror: { value: 3, ability: 'INT', why: 'INT improves spell DC; DEX is the alternative for weapon attacks.' },
    },
    pros: [
      'Unique Mage Hand water-bottle utility and permanent flanking.',
      'Excellent control and skill coverage.',
      'Scrolls let it use cold spells a Rogue cannot learn.',
    ],
    cons: [
      'Not a top-tier damage build.',
      'The hand’s invisibility breaks when it acts, so the setup needs maintenance.',
      'Limited spell slots and a small native spell list.',
    ],
    sources: [
      { label: 'Switchblade — Arcane Trickster', url: 'https://www.switchbladegaming.com/baldurs-gate-3/arcane-trickster-build/' },
      { label: 'bg3.wiki — Mage Hand Legerdemain', url: 'https://bg3.wiki/wiki/Mage_Hand_Legerdemain' },
      { label: 'Gamestegy — Arcane Trickster', url: 'https://gamestegy.com/post/bg3/860/arcane-trickster-build' },
    ],
  },
  {
    id: 'rat-bat',
    name: 'The Rat Bat',
    tagline: 'Hexblade 9 / Hunter 3: a Charisma melee whacker built around Horde Breaker and the Rat Bat’s damage rider.',
    companion: 'Wyll / Tav',
    split: 'Warlock 9 (Hexblade) / Ranger 3 (Hunter)',
    classes: [
      { className: 'Warlock', subclass: 'Hexblade', levels: 9 },
      { className: 'Ranger', subclass: 'Hunter', levels: 3 },
    ],
    race: ['Half-Orc', 'Asmodeus Tiefling', 'Githyanki'],
    background: 'Soldier',
    difficulty: 'Advanced',
    tier: 'B',
    power: 78,
    ratings: { damage: 90, survivability: 70, utility: 62, earlyGame: 68 },
    roles: ['Melee DPS', 'Frontline'],
    primaryAbility: 'CHA',
    secondaryAbility: 'CON',
    pointBuy: ab(8, 14, 14, 8, 12, 15),
    feats: ['4: +1 CHA / +1 CON', '11: +2 CHA', '12: — (Warlock 9)'],
    damageType: 'Bludgeoning (Rat Bat) / necrotic (Hexblade)',
    overview:
      'A Gamestegy HexHunter build that uses the Rat Bat’s hidden 1d6 piercing damage rider, Hexblade’s Curse and Horde Breaker to stack repeated damage sources. It is a build-around melee weapon setup, not a generic Warlock.',
    mechanics: [
      'Hex Warrior lets the build use Charisma for weapon attacks; Hexblade’s Curse adds damage and crit range against the marked target.',
      'Horde Breaker gives an extra attack against a nearby enemy, and the Rat Bat’s damage rider is treated as a source that other damage-rider effects can apply to.',
      'Pact of the Blade supplies Extra Attack at Warlock 5, and Warlock slots return on a short rest for smite/control spells.',
      'The build depends on the Rat Bat and supporting damage-rider gear; without them it is much less impressive.',
    ],
    combos: [
      {
        name: 'Curse → Horde Breaker',
        description:
          'Apply Hexblade’s Curse, then use Horde Breaker on a nearby enemy. The extra attack and damage riders do the heavy lifting.',
      },
      {
        name: 'Rat Bat + Craterflesh',
        description:
          'The Rat Bat’s damage rider and Craterflesh Gloves are both damage-rider sources. Stacking them is the reason the build’s combat log looks absurd.',
      },
    ],
    leveling: [
      lv(1, 'Warlock 1 — Hexblade', ['Hex Warrior', 'Hexblade’s Curse', 'Shield']),
      lv(2, 'Warlock 2', ['Invocations: Devil’s Sight', 'Agonizing Blast']),
      lv(3, 'Warlock 3', ['Pact of the Blade', 'Pact Weapon']),
      lv(4, 'Warlock 4', ['Feat: +1 CHA / +1 CON']),
      lv(5, 'Warlock 5', ['Deepened Pact: Extra Attack']),
      lv(6, 'Ranger 1', ['Favoured Enemy', 'Natural Explorer']),
      lv(7, 'Ranger 2', ['Archery / Defense fighting style', 'Hunter’s Mark']),
      lv(8, 'Ranger 3 — Hunter', ['Horde Breaker']),
      lv(9, 'Warlock 6', ['Accursed Spectre']),
      lv(10, 'Warlock 7', ['Level 4 spells']),
      lv(11, 'Warlock 8', ['Feat: +2 CHA']),
      lv(12, 'Warlock 9', ['Level 5 spells']),
    ],
    gear: [
      g('Weapon', 'Rat Bat', 2, 'The Waning Moon, leaning against the bar', 'The build-around weapon with a hidden piercing damage rider.'),
      g('Gloves', 'Craterflesh Gloves', 2, 'Act 2 loot/traders', 'A damage-rider item that stacks with the Rat Bat plan.', undefined, true),
      g('Ring', 'Risky Ring', 2, 'Araj Oblodra, Moonrise Towers', 'Advantage on attacks, but disadvantage on saving throws; use carefully.'),
      g('Ring', 'Ring of Protection', 1, 'Steal the Sacred Idol quest', 'AC and saves on a melee Warlock.', undefined, true),
      g('Consumable', 'Elixir of Bloodlust', 1, 'Alchemists and traders', 'A kill becomes another action; use it for a cleanup chain.', ['Potion of Speed']),
    ],
    earlyGame: {
      summary:
        'Hexblade gives you a functional Charisma weapon attack from level 1, but the build does not become the Rat Bat until Act 2. Use a normal weapon, take Warlock 5 for Extra Attack, and treat Horde Breaker at 8 as the first real combo point.',
      tips: [
        'Do not wait for the Rat Bat to start playing; Hexblade works with any bound weapon.',
        'Horde Breaker arrives at 8, so position for two nearby enemies before using it.',
        'Short rests restore Warlock slots; use them for smites and control.',
      ],
      powerSpikes: [
        { level: 5, note: 'Deepened Pact: Extra Attack.' },
        { level: 8, note: 'Horde Breaker: the Rat Bat combo starts.' },
        { level: 11, note: '+2 CHA for attack and DC.' },
        { level: 12, note: 'Warlock 9: higher-level spells.' },
      ],
    },
    provides: [],
    wants: ['Hold Person', 'Haste', 'Bless', 'Aura of Protection'],
    synergyTags: ['martial', 'charisma', 'extra-attack', 'hexblade', 'horde-breaker', 'frontline'],
    resourceFit: {
      hair: { value: 4, ability: 'CHA', why: '17 → 18 CHA improves weapon attack, spell DC and damage riders.' },
      vigour: { value: 0, ability: 'STR', why: 'Hex Warrior makes STR irrelevant.' },
      mirror: { value: 4, ability: 'CHA', why: '22 CHA is a clean late-game upgrade for attacks and spells.' },
    },
    pros: [
      'Unique damage-rider interactions with Rat Bat and Craterflesh.',
      'Charisma covers attacks, spells and dialogue.',
      'Short-rest Warlock resources and Horde Breaker burst.',
    ],
    cons: [
      'Depends on an Act 2 weapon and supporting gear.',
      'Complex damage-rider interactions are not beginner-friendly.',
      'Not a top-tier meta pick compared with the main Throwzerker/monk shells.',
    ],
    sources: [
      { label: 'Gamestegy — Rat Bat HexHunter', url: 'https://gamestegy.com/post/bg3/1790/hexblade-hunter' },
      { label: 'bg3.wiki — Rat Bat', url: 'https://bg3.wiki/wiki/Rat_Bat' },
    ],
  },
  {
    id: 'battle-master',
    name: 'The Battle Master',
    tagline: 'Trip Attack, Precision and Action Surge: the tactical Fighter that controls a fight without spells.',
    companion: 'Lae’zel / any',
    split: 'Fighter 12 (Battle Master)',
    classes: [{ className: 'Fighter', subclass: 'Battle Master', levels: 12 }],
    race: ['Githyanki', 'Half-Orc', 'Human'],
    background: 'Soldier',
    difficulty: 'Easy',
    tier: 'A',
    power: 83,
    ratings: { damage: 86, survivability: 86, utility: 64, earlyGame: 82 },
    roles: ['Frontline', 'Melee DPS', 'Controller'],
    primaryAbility: 'STR',
    secondaryAbility: 'CON',
    pointBuy: ab(15, 14, 14, 8, 12, 8),
    feats: ['4: Great Weapon Master', '6: +1 STR / +1 CON', '8: +2 STR (20)', '12: Alert'],
    damageType: 'Slashing (greatsword) / manoeuvres',
    overview:
      'A pure Fighter with the most useful manoeuvre kit in the game. Trip Attack gives advantage to the whole party, Precision Attack turns misses into hits, and Action Surge supplies a second full attack sequence. It is not as explosive as a Throwzerker, but it is reliable, simple and useful in every fight.',
    mechanics: [
      'Superiority Dice fuel Battle Master manoeuvres. Trip Attack can knock an enemy prone, giving melee allies advantage on the follow-up.',
      'Precision Attack adds a superiority die to an attack roll after seeing the roll, turning near-misses into hits.',
      'Fighter 11 gives three attacks per action, and Action Surge works with Extra Attack even in Honour Mode.',
      'Great Weapon Master adds +10 damage per hit at the cost of -5 attack; Precision and advantage make that trade reliable.',
    ],
    combos: [
      {
        name: 'Trip → GWM',
        description:
          'Use Trip Attack on the first hit, then make the remaining attacks with advantage. Great Weapon Master’s -5 penalty is much easier to accept when you have advantage.',
      },
      {
        name: 'Action Surge burst',
        description:
          'At Fighter 11, Action Surge gives a second three-attack sequence. Use Precision Attack on the attack that matters most.',
      },
    ],
    leveling: sc('Fighter', 'Battle Master', 3, {
      1: ['Great Weapon Fighting', 'Second Wind'],
      2: ['Action Surge'],
      3: ['Superiority Dice', 'Trip Attack', 'Precision Attack', 'Menacing Attack'],
      4: ['Feat: Great Weapon Master'],
      5: ['Extra Attack'],
      6: ['Feat: +1 STR / +1 CON'],
      7: ['Know Your Enemy'],
      8: ['Feat: +2 STR'],
      9: ['Indomitable'],
      10: ['Improved Combat Superiority'],
      11: ['Improved Extra Attack (3 attacks)'],
      12: ['Feat: Alert'],
    }),
    gear: [
      g('Weapon', 'Everburn Blade', 1, 'Commander Zhalk, Nautiloid', 'Strong early two-handed weapon.'),
      g('Ring', 'Ring of Protection', 1, 'Steal the Sacred Idol quest', 'AC and saves on the frontline.'),
      g('Armor', 'Helldusk Armour', 3, 'House of Hope', 'Heavy armour and strong defensive stats.', ['Armour of Persistence']),
      g('Weapon', 'Balduran’s Giantslayer', 3, 'Ansur, Wyrmway', 'Best-in-slot two-handed damage.'),
      g('Consumable', 'Elixir of Cloud Giant Strength', 3, 'Act 3 alchemists', '27 STR for a simple, huge Great Weapon Master turn.', ['Elixir of Bloodlust']),
    ],
    earlyGame: {
      summary:
        'A safe, simple early fighter. Heavy armour, Second Wind and Action Surge make you useful immediately, and Battle Master manoeuvres at 3 give you control before most classes have it.',
      tips: [
        'Use Trip Attack to set up allies, not just for your own damage.',
        'Action Surge is your best feature; use it on the fight that matters.',
        'Great Weapon Master is best with advantage or Precision Attack to offset the -5 penalty.',
      ],
      powerSpikes: [
        { level: 2, note: 'Action Surge.' },
        { level: 3, note: 'Battle Master manoeuvres: Trip, Precision, Menacing.' },
        { level: 5, note: 'Extra Attack.' },
        { level: 11, note: 'Three attacks per action.' },
        { level: 12, note: 'Final feat: Alert.' },
      ],
    },
    provides: ['Trip Attack', 'Control'],
    wants: ['Haste', 'Bless', 'Aura of Protection'],
    synergyTags: ['martial', 'str', 'extra-attack', 'action-surge', 'frontline', 'control'],
    resourceFit: {
      hair: { value: 4, ability: 'STR', why: '17 → 18 STR improves attack and damage.' },
      vigour: { value: 4, ability: 'STR', why: '+2 STR is a direct Great Weapon Master damage increase.' },
      mirror: { value: 4, ability: 'STR', why: '22 STR is a clean late-game upgrade.' },
    },
    pros: [
      'Excellent control and party setup through Trip Attack.',
      'Three attacks per action plus Action Surge.',
      'Simple, durable and effective on every difficulty.',
    ],
    cons: [
      'Less raw damage than a Throwzerker or GWM Barbarian.',
      'Superiority Dice are limited per short rest.',
      'No spells or face skills.',
    ],
    sources: [
      { label: 'Gamestegy — Battle Master', url: 'https://gamestegy.com/post/bg3/971/battle-master-build-tactical-fighter' },
      { label: 'Switchblade — Battle Master', url: 'https://www.switchbladegaming.com/baldurs-gate-3/battle-master-fighter-build/' },
    ],
  },
]
