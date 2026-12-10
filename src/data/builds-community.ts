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
    tagline: 'A 12 Eldritch Knight archer: three bow attacks, Action Surge, Shield and Rivington scavenger utility.',
    companion: 'Any',
    split: 'Fighter 12 (Eldritch Knight)',
    classes: [{ className: 'Fighter', subclass: 'Eldritch Knight', levels: 12 }],
    race: ['High Elf', 'Wood Elf', 'Lightfoot Halfling', 'Deep Gnome'],
    background: 'Urchin',
    difficulty: 'Easy',
    tier: 'A',
    power: 84,
    ratings: { damage: 89, survivability: 82, utility: 70, earlyGame: 82 },
    roles: ['Ranged DPS', 'Scout'],
    primaryAbility: 'DEX',
    secondaryAbility: 'INT',
    pointBuy: ab(8, 15, 14, 14, 12, 8),
    feats: ['4: Sharpshooter', '6: +1 DEX / +1 CON', '8: +2 DEX', '12: Alert'],
    damageType: 'Piercing (bow) / force (Eldritch Knight spells)',
    overview:
      'The Rivington Rat is a 12 Eldritch Knight archer, not a Rogue/Cleric pickpocket. This is a Rivington-flavoured skirmisher with a bow, Urchin skills and the Eldritch Knight’s defensive and mobility spells. The exact Reddit guide was not available, so this is a clean implementation of the corrected 12 EK archer split rather than a transcription of the original post.',
    mechanics: [
      'Fighter 11 grants three attacks per action. Action Surge adds another full Attack action, and its extra action keeps Extra Attack in Honour Mode, producing six bow attacks on the nova turn.',
      'Archery improves every bow attack, while Sharpshooter’s -5/+10 trade becomes increasingly valuable as attack count rises. High ground and advantage are the standard ways to keep the penalty under control.',
      'Eldritch Knight supplies Shield, Misty Step, Weapon Bond and utility without taking a level away from Fighter. War Magic is secondary on a ranged build; the core damage comes from the Attack action.',
      'Urchin supplies Sleight of Hand and Stealth for the Rivington scavenger theme. This is skill coverage, not the old build’s Rogue/Cleric Reliable Talent plan.',
      'Titanstring Bow uses the Strength modifier for damage even though attacks use Dexterity. On this DEX build it is only worth equipping with a Strength-setting elixir or a naturally high Strength score.',
    ],
    combos: [
      {
        name: 'Action Surge volley',
        description:
          'At Fighter 11, make three bow attacks with the normal action and three more with Action Surge. Use the volley on the priority target or spread it with multi-target arrows.',
      },
      {
        name: 'Misty Step → high-ground volley',
        description:
          'Use Misty Step to reach a firing position other characters cannot reach, then attack with high-ground advantage to offset Sharpshooter.',
      },
      {
        name: 'Arrow of Many Targets → three-attack turn',
        description:
          'At Fighter 11, each of three attacks can carry a consumable arrow. Multi-target arrows are strongest when several enemies are in the splash radius, not against a single isolated boss.',
      },
      {
        name: 'Shield reaction',
        description:
          'When an enemy hits with an attack that matters, spend the reaction on Shield for +5 AC. The attack may miss, and the archer can return to firing on the next turn.',
      },
    ],
    leveling: [
      lv(1, 'Fighter 1', ['Archery fighting style', 'Second Wind'], 'Urchin supplies the Rat’s Sleight of Hand and Stealth theme.'),
      lv(2, 'Fighter 2', ['Action Surge']),
      lv(3, 'Fighter 3 — Eldritch Knight', ['Shield', 'Magic Missile', 'Weapon Bond', 'Longstrider']),
      lv(4, 'Fighter 4', ['Feat: Sharpshooter']),
      lv(5, 'Fighter 5', ['Extra Attack'], 'Two bow attacks per action.'),
      lv(6, 'Fighter 6', ['Feat: +1 DEX / +1 CON']),
      lv(7, 'Fighter 7', ['Misty Step', 'War Magic']),
      lv(8, 'Fighter 8', ['Feat: +2 DEX'], '20 DEX without external items.'),
      lv(9, 'Fighter 9', ['Indomitable']),
      lv(10, 'Fighter 10', ['Eldritch Strike']),
      lv(11, 'Fighter 11', ['Improved Extra Attack (3 attacks)'], 'The build’s major damage spike.'),
      lv(12, 'Fighter 12', ['Feat: Alert']),
    ],
    gear: [
      g('Weapon', 'Longbow +1', 1, 'Act 1 traders', 'The straightforward early bow while assembling the build.', ['Titanstring Bow with Hill Giant Strength']),
      g('Weapon', 'Titanstring Bow', 1, 'Brem, Zhentarim Hideout', 'Only use it if you have a Strength-setting elixir or naturally high STR; the bow adds STR to damage, not DEX.', ['Longbow +1']),
      g('Helmet', 'Haste Helm', 1, 'Moss-Covered Chest, Blighted Village', 'Momentum helps reach high ground and firing positions.', ['Bow of Awareness']),
      g('Gloves', 'Gloves of Archery', 1, 'Act 1 traders / quest loot', '+2 ranged damage supports the many-attack plan.', ['Ring of Protection']),
      g('Cloak', 'Cloak of Protection', 2, 'Quartermaster Tulli, Last Light Inn', 'AC and saves for an archer who will sometimes be on the front line.', ['Cloak of Displacement']),
      g('Armor', 'Yuan-Ti Scale Mail', 2, 'Lann Tarv, Moonrise Towers', 'Strong medium armour with no Stealth penalty, fitting the scout theme.', ['Armour of Persistence']),
      g('Weapon', 'Darkfire Shortbow', 2, 'Last Light Inn, Act 2', 'A useful shortbow with a once-per-long-rest Haste option.', ['Gontr Mael']),
      g('Weapon', 'Gontr Mael', 3, 'Steel Watcher Titan', 'The legendary endgame bow and the clean replacement for the early bows.', ['Darkfire Shortbow']),
      g('Armor', 'Armour of Persistence', 3, 'Dammon, Lower City', 'Heavy armour and strong defensive stats once the EK is established.', ['Helldusk Armour']),
      g('Consumable', 'Arrow of Many Targets', 1, 'Traders and crafters', 'The best consumable for a three-attack archer when enemies are grouped.', ['Arrow of Slaying']),
    ],
    earlyGame: {
      summary:
        'Play a straightforward Fighter archer from level 1. Archery, Second Wind and Action Surge make the opening levels useful, Eldritch Knight arrives at 3, and Sharpshooter at 4 starts the real damage plan. Do not build this as a Rogue; the Rat’s scavenging skills come from Urchin and normal skill choices.',
      tips: [
        'Use high ground and the Archery fighting style to offset Sharpshooter’s -5 attack penalty.',
        'Shield is a reaction; remember to use it when an attack would drop or seriously injure the Rat.',
        'Take Urchin for Sleight of Hand and Stealth, but do not expect Rogue-level lockpicking consistency.',
        'Do not use Titanstring with 8 STR unless you also have a Strength-setting elixir.',
      ],
      powerSpikes: [
        { level: 3, note: 'Eldritch Knight: Shield and Weapon Bond.' },
        { level: 4, note: 'Sharpshooter: the bow’s damage plan starts.' },
        { level: 5, note: 'Extra Attack: two attacks per action.' },
        { level: 8, note: '20 DEX with the normal feat plan.' },
        { level: 11, note: 'Three attacks per action; six with Action Surge.' },
        { level: 12, note: 'Alert keeps the Rat acting early.' },
      ],
    },
    provides: ['Scouting', 'Lockpicking', 'Ranged DPS'],
    wants: ['Hold Person', 'Haste', 'Wet', 'Bless', 'Aura of Protection'],
    synergyTags: ['archer', 'ranged', 'dex', 'int', 'martial', 'extra-attack', 'action-surge', 'scout', 'frontline'],
    resourceFit: {
      hair: { value: 3, ability: 'DEX', why: '17 → 18 DEX is helpful, but Fighter’s extra feats make the build less dependent on the hair than most archers.' },
      vigour: { value: 0, ability: 'STR', why: 'The normal attack plan is DEX-based; Strength only matters for the Titanstring variant.' },
      mirror: { value: 3, ability: 'DEX', why: '22 DEX is clean attack and damage, though a primary party carry may use the Mirror better.' },
    },
    pros: [
      'Correct 12 Eldritch Knight archer shell with three attacks and Action Surge.',
      'Shield, Misty Step and heavy armour make it safer than most ranged builds.',
      'Urchin skills preserve the Rivington Rat scavenger theme without inventing a Rogue multiclass.',
    ],
    cons: [
      'The exact Reddit guide has not been matched, so this is a clean 12 EK archer implementation rather than a transcription.',
      'Less party utility than a Bard, Cleric or Wizard.',
      'The third attack waits until Fighter 11, and the build has no control aura for the party.',
    ],
    sources: [
      { label: 'Gamestegy — Eldritch Knight Archer', url: 'https://gamestegy.com/post/bg3/1731/eldritch-knight-archer-build' },
      { label: 'bg3.wiki — Eldritch Knight', url: 'https://bg3.wiki/wiki/Eldritch_Knight' },
      { label: 'bg3.wiki — Extra Attack', url: 'https://bg3.wiki/wiki/Extra_Attack' },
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
