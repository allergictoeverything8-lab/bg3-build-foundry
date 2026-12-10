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

/**
 * Published variant builds and two original theorycraft shells. Published
 * entries are mechanics-checked interpretations, not blind transcriptions:
 * where a guide's level table conflicts with the final respec order or an
 * interaction has changed, the build notes call it out.
 */
export const VARIANT_BUILDS: Build[] = [
  {
    id: 'shadow-blade-bardadin',
    name: 'The Shadow Blade Bardadin',
    tagline: 'Swords Bard 6 / Sorcerer 4 / Vengeance Paladin 2: psychic Shadow Blade, Slashing Flourish and a reaction smite.',
    companion: 'Minthara / Tav',
    split: 'Swords Bard 6 / Sorcerer 4 / Vengeance Paladin 2',
    classes: [
      { className: 'Bard', subclass: 'College of Swords', levels: 6 },
      { className: 'Sorcerer', subclass: 'Draconic Bloodline or Shadow Magic', levels: 4 },
      { className: 'Paladin', subclass: 'Oath of Vengeance', levels: 2 },
    ],
    race: ['Half-Orc', 'Wood Half-Elf', 'Zariel Tiefling', 'Gnome'],
    background: 'Noble or Charlatan',
    difficulty: 'Advanced',
    tier: 'A',
    power: 89,
    ratings: { damage: 92, survivability: 78, utility: 86, earlyGame: 62 },
    roles: ['Melee DPS', 'Frontline', 'Face', 'Controller'],
    primaryAbility: 'DEX',
    secondaryAbility: 'CHA',
    pointBuy: ab(8, 15, 14, 8, 10, 15),
    feats: ['7: Savage Attacker', '12: +2 CHA', 'Hag’s Hair: +1 CHA; Mirror of Loss: +2 CHA'],
    damageType: 'Psychic (Shadow Blade) / radiant (Divine Smite)',
    overview:
      'A published Shadow Blade Bardadin shell that trades the standard build’s high-level Bard spells for Sorcerer metamagic. Shadow Blade arrives at Sorcerer 3, but the full attack package does not arrive until Bard 6 for Extra Attack, Paladin 2 for Divine Smite, and the final Sorcerer level at 12. It is a psychic melee carry and party face, not a Counterspell/Magical Secrets Bard.',
    mechanics: [
      'Shadow Blade is a finesse psychic shortsword: 2d8 at base level and 4d8 when cast with a 5th- or 6th-level slot. It uses Dexterity for attacks and has advantage against targets in dim light or darkness.',
      'College of Swords supplies Extra Attack at Bard 6 and Slashing Flourish, which lets each swing threaten two nearby enemies. This is a melee flourish build; a thrown melee weapon does not count as a ranged weapon.',
      'Savage Attacker rolls the weapon damage dice twice and keeps the better result. Its melee damage-rider interaction includes Shadow Blade and Divine Smite, which is why the feat outperforms a small early ability increase here.',
      'Divine Smite consumes a spell slot as a reaction on a melee hit. Extra Attack supplies more chances to land a hit, but only one reaction smite can be used each turn.',
      'Quickened Spell can turn Shadow Blade, Hold Person or Misty Step into a bonus action. You still need concentration for the control spell, and you cannot spend sorcery points on several metamagics at once without planning the point cost.',
      'The Resonance Stone makes nearby creatures vulnerable to Psychic damage, doubling Shadow Blade’s damage to affected enemies. The aura is indiscriminate and contested, and undead and constructs are unaffected.',
    ],
    combos: [
      {
        name: 'Quickened Blade → two attacks',
        description:
          'At character level 12, cast Shadow Blade with a high-level slot as a bonus action through Quickened Spell, then use your action for two Extra Attack swings. Add one reaction Divine Smite on the hit that matters.',
      },
      {
        name: 'Flourish → Savage Attacker smite',
        description:
          'Use Slashing Flourish to pressure two nearby enemies and spend your one reaction on the highest-value smite. Savage Attacker improves the damage-dice rolls, but it does not create another reaction.',
      },
      {
        name: 'Resonance Stone psychic burst',
        description:
          'In Act 2, carry the Resonance Stone close enough that the priority target gains vulnerability, then attack with Shadow Blade. The doubled psychic damage is enormous, but the aura also affects your party and is absent against undead and constructs.',
      },
      {
        name: 'Hold Person → crit smite',
        description:
          'Hold Person from this build, a scroll or an ally paralyses a humanoid. A melee hit within 3 m is a critical hit; spend your reaction on Divine Smite and let Savage Attacker improve the dice.',
      },
    ],
    leveling: [
      lv(1, 'Sorcerer 1', ['Draconic Bloodline or Shadow Magic', 'Shield', 'Booming Blade', 'Friends / Minor Illusion'], 'Sorcerer start for CON-save proficiency and the Charisma caster package.'),
      lv(2, 'Sorcerer 2', ['Sorcery points', 'Metamagic: Twinned Spell', 'Metamagic: Extended Spell']),
      lv(3, 'Sorcerer 3', ['Shadow Blade', 'Metamagic: Quickened Spell', 'Replace a utility spell with Misty Step'], 'The weapon comes online here, even though the full attack shell is still ahead.'),
      lv(4, 'Bard 1', ['Bardic Inspiration', 'Healing Word', 'Longstrider', 'Feather Fall']),
      lv(5, 'Bard 2', ['Jack of All Trades', 'Song of Rest', 'Thunderwave']),
      lv(6, 'Bard 3 — College of Swords', ['Slashing Flourish (Melee)', 'Defensive Flourish', 'Mobile Flourish', 'Fighting Style: Duelling']),
      lv(7, 'Bard 4', ['Feat: Savage Attacker', 'Hold Person'], 'The feat is more valuable than +2 DEX at this stage because the build is about large damage dice.'),
      lv(8, 'Bard 5', ['Font of Inspiration', 'Improved Bardic Inspiration', 'Glyph of Warding', 'Hypnotic Pattern']),
      lv(9, 'Bard 6', ['Extra Attack', 'Countercharm', 'Fear'], 'Two Shadow Blade swings per action; 5th-level slots allow a 4d8 Blade.'),
      lv(10, 'Paladin 1 — Oath of Vengeance', ['Lay on Hands', 'Inquisitor’s Might', 'Heavy armour and shield proficiency']),
      lv(11, 'Paladin 2', ['Divine Smite', 'Fighting Style: Defence', 'Command'], 'One reaction smite per turn, not one per hit.'),
      lv(12, 'Sorcerer 4', ['Feat: +2 CHA', 'Mirror Image'], 'Final metamagic and spell-slot support.'),
    ],
    gear: [
      g('Weapon', 'Shadow Blade', 1, 'Sorcerer 3; cast with the highest-level slot you can spare', 'The core weapon. It lasts until long rest, but casting at a higher slot costs a scarce slot.', ['Normal shortsword / Everburn Blade until level 3']),
      g('Weapon', 'Knife of the Undermountain King', 1, 'Crèche Y’llek, Act 1', 'An excellent off-hand stat stick for crit range while you are still assembling the build.', ['Everburn Blade']),
      g('Shield', 'Adamantine Shield', 1, 'Adamantine Forge, Underdark', 'Use after Paladin 1 grants shield proficiency; immunity to critical hits is valuable on a frontline.', ['Safeguard Shield']),
      g('Helmet', 'Haste Helm', 1, 'Moss-Covered Chest, Blighted Village', 'Momentum helps close distance on the first turn.', undefined, true),
      g('Item', 'Resonance Stone', 2, 'Mind Flayer Colony, near the Mind-Archive Interface', 'Carry it for psychic vulnerability on nearby enemies. It also exposes your party, so position deliberately.', undefined, true),
      g('Amulet', 'Amulet of Misty Step', 1, 'Defiled Temple, Goblin Camp', 'A free mobility spell for reaching backline targets without spending Sorcery points.', undefined, true),
      g('Helmet', 'Birthright', 3, 'Sorcerous Sundries, Lower City', '+2 CHA improves spell DC and dialogue checks.', ['Helmet of Arcane Acuity']),
      g('Armor', 'Armour of Persistence', 3, 'Dammon, Lower City', 'Heavy armour and damage reduction once the Paladin level grants proficiency.', ['Helldusk Armour']),
    ],
    earlyGame: {
      summary:
        'Play the Sorcerer levels with a normal weapon and Shield; Shadow Blade arrives at 3, but the build is still several levels from Extra Attack. Do not take the Paladin levels early just to see the full shell — Bard 6 is the breakpoint that makes two-Blade attacks possible.',
      tips: [
        'Cast Shadow Blade from your highest-level available slot before a meaningful fight; its damage scales with the slot used at the time of casting.',
        'Use dim light and darkness for advantage, but do not let your party depend on a Darkness cloud that also blinds allies.',
        'Savage Attacker at 7 is the feat; the final +2 CHA at 12 is the only normal ASI the build takes.',
        'Paladin levels arrive at 10 and 11: heavy armour, Defence and one reaction smite. Do not budget for multiple smites per round.',
      ],
      powerSpikes: [
        { level: 3, note: 'Shadow Blade and Quickened Spell come online.' },
        { level: 6, note: 'College of Swords: melee flourishes and Duelling.' },
        { level: 9, note: 'Extra Attack plus 4d8 Shadow Blade from 5th-level slots.' },
        { level: 11, note: 'Divine Smite: one large reaction smite per turn.' },
        { level: 12, note: '+2 CHA and the full Bard/Sorcerer/Paladin package.' },
      ],
    },
    provides: ['Bardic Inspiration', 'Healing Word', 'Hold Person', 'Control'],
    wants: ['Hold Monster', 'Frontline', 'Psychic damage dealers'],
    synergyTags: ['bard', 'paladin', 'sorcerer', 'shadow-blade', 'psychic', 'smite', 'extra-attack', 'charisma', 'frontline', 'control', 'metamagic'],
    resourceFit: {
      hair: { value: 5, ability: 'CHA', why: '17 → 18 CHA improves spell DC and face checks; with the level-12 ASI the build reaches 20.' },
      vigour: { value: 0, ability: 'STR', why: 'Shadow Blade is a finesse weapon and uses Dexterity. Strength is irrelevant without a natural-STR variant.' },
      mirror: { value: 5, ability: 'CHA', why: 'Hag’s Hair + level-12 ASI + Mirror gives 22 CHA, the best late-game breakpoint for this shell.' },
    },
    pros: [
      'Huge psychic melee damage with Extra Attack, Slashing Flourish and Savage Attacker.',
      'Metamagic gives flexible bonus-action Blade, control or mobility turns.',
      'Charisma keeps the build as the party’s primary dialogue character.',
    ],
    cons: [
      'The full build arrives late; levels 1–8 are much weaker than a standard Swords Bard.',
      'No Magical Secrets, Counterspell or Aura of Protection; the 2 Paladin levels are a smite package, not an aura build.',
      'Psychic resistance/immunity and Resonance Stone positioning can remove much of the payoff.',
    ],
    sources: [
      { label: 'Gamestegy — Shadow Blade Bardadin', url: 'https://gamestegy.com/post/bg3/1601/shadow-blade-bardadin-build' },
      { label: 'bg3.wiki — Shadow Blade', url: 'https://bg3.wiki/wiki/Shadow_Blade' },
      { label: 'bg3.wiki — Savage Attacker', url: 'https://bg3.wiki/wiki/Savage_Attacker' },
    ],
  },
  {
    id: 'nature-cleric',
    name: 'Mielikki’s Emissary',
    tagline: 'Nature Cleric 11 / Storm Sorcerer 1: Shillelagh early, then Spirit Guardians, Spike Growth and Tempestuous Magic.',
    companion: 'Shadowheart / Tav',
    split: 'Nature Cleric 11 / Storm Sorcerer 1',
    classes: [
      { className: 'Cleric', subclass: 'Nature Domain', levels: 11 },
      { className: 'Sorcerer', subclass: 'Storm Sorcery', levels: 1 },
    ],
    race: ['Wood Half-Elf', 'Wood Elf', 'Forest Gnome', 'Green Dragonborn'],
    background: 'Folk Hero or Acolyte',
    difficulty: 'Moderate',
    tier: 'A',
    power: 86,
    ratings: { damage: 78, survivability: 84, utility: 94, earlyGame: 86 },
    roles: ['Support', 'Controller', 'Healer', 'Frontline'],
    primaryAbility: 'WIS',
    secondaryAbility: 'CON',
    pointBuy: ab(8, 15, 15, 8, 15, 8),
    feats: [
      '5: +2 WIS with Hag’s Hair, otherwise +1 WIS / +1 CON',
      '9: War Caster if WIS is already 20, otherwise +2 WIS',
    ],
    damageType: 'Radiant (Spirit Guardians) / bludgeoning + fire (Shillelagh torch)',
    overview:
      'A nature-themed cleric that plays like a durable Druid/Cleric hybrid. Shillelagh on a simple Torch is a real early-game weapon, while Spirit Guardians, Spike Growth, Plant Growth and Dampen Elements carry the later game. The guide’s final respec order is Storm Sorcerer 1 first for CON-save proficiency, Shield and Tempestuous Magic, then Nature Cleric 11.',
    mechanics: [
      'The Storm Sorcerer level is a concentration/defensive tool, not a damage dip. Sorcerer start grants CON-save proficiency; Storm Sorcery grants Tempestuous Magic, a bonus-action flight after a levelled spell that does not provoke opportunity attacks.',
      'Shillelagh uses your highest spellcasting modifier for attack and damage. On this build that is Wisdom, and a Torch keeps its 1d4 Fire rider while the enchanted attack becomes 1d8 + WIS bludgeoning.',
      'Spirit Guardians deals radiant damage to enemies in its radius and makes the ground difficult terrain. Boots of Stormy Clamour and Gloves of Belligerent Skies turn repeated Spirit Guardians ticks into Reverberation and Prone setups.',
      'Spike Growth deals piercing damage as creatures move through it and concentrates the party’s damage-over-time item procs in one place. Callous Glow Ring adds radiant damage to the ticks; the spell requires concentration.',
      'Plant Growth quarters movement speed without concentration. Combine it with Spike Growth or Insect Plague rather than trying to maintain two concentration damage zones at once.',
      'Dampen Elements is a level-6 reaction that halves an Acid, Cold, Fire, Lightning or Thunder hit against you or an ally. It grants resistance, so it does nothing if the target already has resistance to that damage type.',
    ],
    combos: [
      {
        name: 'Torch → Shillelagh',
        description:
          'Equip a Torch, cast Shillelagh with a bonus action, and attack using Wisdom. The hit deals 1d8 + WIS bludgeoning plus the Torch’s 1d4 fire, making it one of the best Act 1 weapons for this build.',
      },
      {
        name: 'Spirit Guardians → Tempestuous flight',
        description:
          'Cast a levelled spell, use Tempestuous Magic to fly without opportunity attacks, and move through as many enemies as possible while Spirit Guardians applies its damage and item procs.',
      },
      {
        name: 'Spike Growth → forced movement / chokepoint',
        description:
          'Place Spike Growth on a chokepoint and push or pull enemies through it. Each movement tick can trigger equipped damage riders; do not expect a stationary boss to walk into it for you.',
      },
      {
        name: 'Plant Growth → Prone lock',
        description:
          'Plant Growth quarters movement before Reverberation or Sleet Storm knocks enemies Prone. Standing up costs movement that they no longer have, creating a strong control loop.',
      },
    ],
    leveling: [
      lv(1, 'Sorcerer 1 — Storm Sorcery', ['Tempestuous Magic', 'Shield', 'Magic Missile', 'Friends', 'Mage Hand', 'Minor Illusion'], 'Respec into this first. Sorcerer start gives CON-save proficiency; the final class remains Cleric for item spellcasting.'),
      lv(2, 'Cleric 1 — Nature Domain', ['Acolyte of Nature: Shillelagh', 'Heavy armour proficiency', 'Guidance', 'Sacred Flame', 'Animal Friendship / Speak with Animals']),
      lv(3, 'Cleric 2', ['Turn Undead', 'Charm Animals and Plants']),
      lv(4, 'Cleric 3', ['Spike Growth', 'Hold Person', 'Spiritual Weapon', 'Enhance Ability']),
      lv(5, 'Cleric 4', ['Feat: +2 WIS with Hag’s Hair, otherwise +1 WIS / +1 CON', 'Thaumaturgy']),
      lv(6, 'Cleric 5', ['Spirit Guardians', 'Plant Growth', 'Sleet Storm', 'Glyph of Warding', 'Mass Healing Word'], 'The build’s major power spike.'),
      lv(7, 'Cleric 6', ['Dampen Elements'], 'A reaction that halves one elemental hit for you or an ally.'),
      lv(8, 'Cleric 7', ['Grasping Vine', 'Level 4 spell slots']),
      lv(9, 'Cleric 8', ['Feat: War Caster or +2 WIS', 'Divine Strike: Elemental Fury']),
      lv(10, 'Cleric 9', ['Insect Plague', 'Wall of Stone', 'Flame Strike']),
      lv(11, 'Cleric 10', ['Divine Intervention', 'Level 6 spell slot']),
      lv(12, 'Cleric 11', ['Heroes’ Feast', 'Planar Ally', 'Blade Barrier']),
    ],
    gear: [
      g('Weapon', 'Torch', 1, 'Camp supplies, caves and general merchants', 'Cast Shillelagh on it: 1d8 + WIS bludgeoning plus the Torch’s 1d4 fire rider.', ['Club of Hill Giant Strength', 'Ironwood Club']),
      g('Weapon', 'Blood of Lathander', 1, 'Dawnmaster’s Crest quest, Rosymorn Monastery', 'A strong early mace that remains useful when you are not using Shillelagh.', ['Phalar Aluve', 'Defender Flail']),
      g('Shield', 'Adamantine Shield', 1, 'Adamantine Forge, Underdark', 'Nature Domain supplies heavy armour and shield proficiency.', ['Safeguard Shield']),
      g('Helmet', 'Haste Helm', 1, 'Moss-Covered Chest, Blighted Village', 'Momentum helps you reach the Spirit Guardians fight.', ['Holy Lance Helm']),
      g('Gloves', 'Gloves of Belligerent Skies', 1, 'Act 1 trader / quest loot', 'Apply Reverberation when your status effects land; stack toward Prone with Spike Growth and Spirit Guardians.', ['Hellrider’s Pride']),
      g('Boots', 'Boots of Stormy Clamour', 1, 'Act 1 trader / quest loot', 'Apply Reverberation when you inflict a condition, making Spirit Guardians much more than damage.', ['Disintegrating Night Walkers', 'Boots of Speed']),
      g('Ring', 'The Whispering Promise', 1, 'Act 1 trader / quest loot', 'Healing Word or Mass Healing Word grants Bless to the healed allies.', ['Callous Glow Ring']),
      g('Ring', 'Callous Glow Ring', 2, 'Act 2 trader / quest loot', 'Adds radiant damage when you damage illuminated targets; especially strong with repeated Spike Growth ticks.'),
      g('Shield', 'Ketheric’s Shield', 2, 'Ketheric Thorm, Moonrise Towers', '+1 spell save DC and the defensive benefits of a shield.', ['Viconia’s Walking Fortress']),
      g('Helmet', 'Hood of the Weave', 3, 'Act 3 spellcaster loot', '+2 spell save DC for Spike Growth and other control spells.', ['Helmet of Arcane Acuity']),
      g('Amulet', 'Amulet of the Devout', 3, 'Act 3 trader / quest loot', 'Extra Channel Divinity charge and spell save DC for the cleric chassis.', ['Amulet of the Harpers']),
    ],
    earlyGame: {
      summary:
        'Start as a Storm Sorcerer only through the Withers respec, then take Nature Cleric. In the opening levels, Shillelagh and a Torch solve your damage problem without spending spell slots. Save spell slots for Healing Word, control and the occasional Guiding Bolt; the full Spirit Guardians plan starts at character level 6.',
      tips: [
        'Keep a Torch equipped for Shillelagh; it is cheap, light and retains the 1d4 fire rider.',
        'Spirit Guardians is the priority at Cleric 5. Do not dilute the build by taking extra Sorcerer levels before then.',
        'Spike Growth rewards forced movement and chokepoints; it is much weaker against stationary enemies.',
        'Tempestuous Magic triggers after a levelled spell, not a cantrip. Use a cheap levelled spell before flying through the enemy line.',
        'If Hag’s Hair supplies +1 WIS, take +2 WIS at Cleric 4 (character level 5) to reach 20; otherwise split the first ASI and take +2 at Cleric 8.',
      ],
      powerSpikes: [
        { level: 2, note: 'Nature Cleric: Shillelagh and heavy armour.' },
        { level: 5, note: 'First feat: reach 18 or 20 WIS depending on Hag’s Hair.' },
        { level: 6, note: 'Spirit Guardians, Plant Growth and Sleet Storm.' },
        { level: 7, note: 'Dampen Elements: a strong anti-elemental reaction.' },
        { level: 9, note: 'Second feat/ASI and Divine Strike.' },
        { level: 12, note: 'Level 6 spells: Heroes’ Feast, Planar Ally and Blade Barrier.' },
      ],
    },
    provides: ['Healing', 'Bless', 'Control', 'Radiating Orbs', 'Dampen Elements'],
    wants: ['Frontline', 'Wet setup', 'Forced movement'],
    synergyTags: ['cleric', 'nature', 'wis', 'support', 'control', 'healer', 'spirit-guardians', 'shillelagh', 'spike-growth', 'wet', 'radiating-orbs', 'frontline'],
    resourceFit: {
      hair: { value: 5, ability: 'WIS', why: '17 → 18 WIS lets the first ASI reach 20; otherwise it still improves Shillelagh, spell DC and Spirit Guardians.' },
      vigour: { value: 0, ability: 'STR', why: 'Shillelagh uses Wisdom and the cleric spell plan has no Strength scaling.' },
      mirror: { value: 5, ability: 'WIS', why: '22 WIS is the best late-game breakpoint for spell DC, Shillelagh and Spirit Guardians.' },
    },
    pros: [
      'Excellent early weapon with a Torch and Shillelagh; no dead levels while waiting for Spirit Guardians.',
      'Combines Cleric support with Druid-style area control and Dampen Elements.',
      'Tempestuous Magic makes Spirit Guardians much easier to spread across a fight.',
    ],
    cons: [
      'Lower personal weapon damage than a dedicated martial once Shillelagh falls off.',
      'Several important item procs compete with other clerics, especially Boots of Stormy Clamour and Gloves of Belligerent Skies.',
      'Spirit Guardians, Spike Growth and Insect Plague compete for concentration; the build cannot maintain them together.',
    ],
    sources: [
      { label: 'Gamestegy — Nature Cleric', url: 'https://gamestegy.com/post/bg3/1544/nature-cleric-build' },
      { label: 'bg3.wiki — Shillelagh', url: 'https://bg3.wiki/wiki/Shillelagh' },
      { label: 'bg3.wiki — Dampen Elements', url: 'https://bg3.wiki/wiki/Dampen_Elements' },
      { label: 'bg3.wiki — Spike Growth', url: 'https://bg3.wiki/wiki/Spike_Growth' },
    ],
  },
  {
    id: 'eldritch-charger',
    name: 'The Eldritch Charger',
    tagline: 'Two-handed Eldritch Knight 12: Booming Blade, War Magic, Great Weapon Master and seven-plus weapon hits on a nova turn.',
    companion: 'Lae’zel / Gale',
    split: 'Fighter 12 (Eldritch Knight)',
    classes: [{ className: 'Fighter', subclass: 'Eldritch Knight', levels: 12 }],
    race: ['Half-Orc', 'Wood Half-Elf', 'Zariel Tiefling', 'Human'],
    background: 'Soldier or Sage',
    difficulty: 'Moderate',
    tier: 'A',
    power: 87,
    ratings: { damage: 91, survivability: 84, utility: 68, earlyGame: 78 },
    roles: ['Frontline', 'Melee DPS', 'Controller'],
    primaryAbility: 'STR',
    secondaryAbility: 'INT',
    pointBuy: ab(8, 15, 14, 15, 10, 8),
    dailyStatOverrides: [
      { ability: 'STR', value: 21, source: 'Elixir of Hill Giant Strength (or natural 17 STR variant)' },
    ],
    feats: ['4: Great Weapon Master', '6: Savage Attacker', '8: Alert (or Athlete in the natural-STR variant)', '12: +2 INT'],
    damageType: 'Slashing / piercing (two-handed weapon) / thunder (Booming Blade)',
    overview:
      'The published “Eldritch Charger” is the two-handed Eldritch Knight rather than the Archer or Tavern Brawler thrower. It uses Booming Blade with War Magic for a bonus-action attack, Fighter 11 for three attacks per action, and Great Weapon Master/Savage Attacker for damage. The app uses the guide’s Strength-elixir setup: 8 STR is intentional, and Hill/Cloud Giant Strength supplies the weapon stat.',
    mechanics: [
      'Booming Blade is a weapon attack as well as a cantrip, and the current Extra Attack interaction lets it benefit from Fighter’s extra weapon attacks. The follow-up swings are normal attacks; they do not each add another Booming Blade thunder rider.',
      'War Magic at Fighter 7 lets you make a bonus-action weapon attack after casting a cantrip. At Fighter 11, a Booming Blade action can produce three hits and War Magic a fourth. Great Weapon Master’s kill/crit attack competes with that same bonus action.',
      'Eldritch Strike at Fighter 10 imposes disadvantage on the target’s next saving throw against your spell after you hit it with a weapon. Use it before Hold Person or an appropriate scroll rather than expecting it to improve the weapon attack itself.',
      'Diadem of Arcane Synergy grants Arcane Synergy when you inflict a condition; the Booming Blade condition is one trigger. While it lasts, weapon attacks add your spellcasting ability modifier, which is why the elixir setup invests in Intelligence.',
      'Hill Giant Strength sets STR to 21 and Cloud Giant Strength to 27. The elixir is a daily consumable, not a permanent ability increase; without one, use the natural 17 STR variant and spend the ASI/feat on Strength instead.',
      'Bhaalist Armour makes nearby enemies vulnerable to piercing damage unless they already resist or are immune to it. Pair it with Shar’s Spear of Evening or another piercing weapon for a real party damage aura; it is not a generic slashing aura.',
    ],
    combos: [
      {
        name: 'Booming Blade → War Magic',
        description:
          'At Fighter 11, cast Booming Blade with the action: Extra Attack supplies the follow-up weapon swings. Then spend the bonus action on War Magic’s attack for four total weapon hits before Action Surge or Great Weapon Master.',
      },
      {
        name: 'Arcane Synergy trigger',
        description:
          'Use Booming Blade to inflict its condition, trigger the Diadem, and make the remaining attacks while Arcane Synergy adds your Intelligence modifier to weapon damage.',
      },
      {
        name: 'Eldritch Strike → Hold Person',
        description:
          'Land a weapon hit to apply Eldritch Strike’s save disadvantage, then cast Hold Person. A paralysed humanoid gives the whole melee party automatic critical hits within 3 m.',
      },
      {
        name: 'Action Surge nova',
        description:
          'At Fighter 11, Action Surge adds another three-hit Booming Blade sequence. With War Magic and a Great Weapon Master kill/crit attack available, the action economy is enormous, but only one bonus-action attack can be chosen.',
      },
    ],
    leveling: [
      lv(1, 'Fighter 1', ['Fighting Style: Defence', 'Second Wind'], 'Use the elixir setup only after you have a stockpile; otherwise use the natural 17 STR variant.'),
      lv(2, 'Fighter 2', ['Action Surge']),
      lv(3, 'Fighter 3 — Eldritch Knight', ['Booming Blade', 'Friends', 'Shield', 'Expeditious Retreat'], 'The cantrip + War Magic plan starts at the next feature breakpoint.'),
      lv(4, 'Fighter 4', ['Feat: Great Weapon Master', 'Longstrider / Protection from Evil and Good']),
      lv(5, 'Fighter 5', ['Extra Attack']),
      lv(6, 'Fighter 6', ['Feat: Savage Attacker']),
      lv(7, 'Fighter 7', ['War Magic', 'Darkness'], 'Booming Blade can now be followed by a bonus-action weapon attack.'),
      lv(8, 'Fighter 8', ['Feat: Alert (or Athlete in the natural-STR variant)', 'Expanded spell: Mirror Image']),
      lv(9, 'Fighter 9', ['Indomitable', 'Replace an unused spell with Misty Step']),
      lv(10, 'Fighter 10', ['Eldritch Strike']),
      lv(11, 'Fighter 11', ['Improved Extra Attack (3 attacks per action)'], 'The biggest damage breakpoint for the build.'),
      lv(12, 'Fighter 12', ['Feat: +2 INT', 'Hold Person'], 'Finish the Arcane Synergy stat and add an Eldritch Strike payoff spell.'),
    ],
    gear: [
      g('Weapon', 'Unseen Menace', 1, 'Act 1 trader / quest loot', 'An early two-handed option with an advantage package for Great Weapon Master.', ['Svartlebee’s Woundseeker', 'Everburn Blade', 'Larethian’s Wrath']),
      g('Helmet', 'Diadem of Arcane Synergy', 1, 'Ardent Jhe’rezath, Crèche Y’llek', 'Booming Blade’s condition is one way to trigger Arcane Synergy, adding your INT modifier to weapon damage.', ['Haste Helm']),
      g('Armor', 'Adamantine Splint Armour', 1, 'Adamantine Forge, Underdark', 'Heavy armour with damage reduction and a Reeling debuff.', ['Githyanki Half Plate', 'Dwarven Splintmail']),
      g('Gloves', 'Gloves of the Growling Underdog', 1, 'Act 1 trader / quest loot', 'Advantage against nearby enemies offsets Great Weapon Master’s attack penalty.', ['Gloves of Baneful Striking', 'Flawed Helldusk Gloves']),
      g('Boots', 'Disintegrating Night Walkers', 1, 'Act 1 trader / quest loot', 'Difficult-terrain immunity and a free Misty Step for closing gaps.', ['Linebreaker Boots']),
      g('Weapon', 'Shar’s Spear of Evening', 2, 'Nightsong decision, Gauntlet of Shar', 'Piercing damage for Bhaalist Armour and strong Act 2/3 weapon scaling.', ['Halberd of Vigilance']),
      g('Weapon', 'Balduran’s Giantslayer', 3, 'Ansur, Wyrmway', 'The raw two-handed legendary alternative when you are not using a piercing Bhaalist setup.', ['Shar’s Spear of Evening']),
      g('Armor', 'Bhaalist Armour', 3, 'Act 3 murder-aura armour', 'Nearby enemies become vulnerable to piercing damage unless they resist/are immune. Use a piercing weapon and stay close.', ['Armour of Persistence']),
      g('Gloves', 'Gauntlets of Frost Giant Strength', 3, 'Act 3 trader / quest loot', 'Sets STR to 23, freeing the daily elixir for another option. Cloud Giant Strength is still stronger if you do not need the gloves.', undefined, true),
      g('Consumable', 'Elixir of Hill Giant Strength', 1, 'Alchemists and traders', 'Required for the 8-STR setup until you have a permanent Strength item or use the natural-STR variant.', ['Elixir of Cloud Giant Strength']),
    ],
    earlyGame: {
      summary:
        'The build is a normal Fighter until Eldritch Knight at 3 and Great Weapon Master at 4. Booming Blade/War Magic is not complete until Fighter 7, and Fighter 11 is the real three-attack spike. If you choose the 8-STR elixir setup, keep the potion stocked before leaving camp; otherwise use the natural-STR variant.',
      tips: [
        'Do not take 8 STR without a reliable elixir plan; the natural variant starts with 17 STR and uses Strength ASIs instead.',
        'Great Weapon Master’s -5/+10 trade is best with advantage, Precision-like support or a strong hit-chance buff.',
        'War Magic and Great Weapon Master both want the bonus action. Plan which one you are using before the turn starts.',
        'Booming Blade’s follow-up Extra Attacks are normal weapon hits; only the cantrip’s own hit applies its thunder rider.',
      ],
      powerSpikes: [
        { level: 3, note: 'Eldritch Knight: Booming Blade, Shield and Weapon Bond.' },
        { level: 4, note: 'Great Weapon Master.' },
        { level: 7, note: 'War Magic: a cantrip now enables a bonus-action weapon attack.' },
        { level: 11, note: 'Three attacks per action; Booming Blade plus War Magic reaches four hits.' },
        { level: 12, note: '+2 INT and Hold Person for an Eldritch Strike payoff.' },
      ],
    },
    provides: ['Frontline', 'Piercing vulnerability', 'Control'],
    wants: ['Bless', 'Haste', 'Healer', 'Piercing party'],
    synergyTags: ['fighter', 'eldritch-knight', 'str', 'int', 'martial', 'extra-attack', 'action-surge', 'booming-blade', 'great-weapon-master', 'frontline', 'control', 'piercing'],
    resourceFit: {
      hair: { value: 4, ability: 'INT', why: '17 → 18 INT improves Arcane Synergy and Eldritch Knight spell DC; Strength comes from the daily elixir.' },
      vigour: { value: 0, ability: 'STR', why: 'The default setup gets 21/27 STR from elixirs. Choose STR instead if you are playing the natural-Strength variant.' },
      mirror: { value: 5, ability: 'INT', why: '22 INT is the largest late-game weapon-damage and spell-DC breakpoint for the elixir setup.' },
    },
    pros: [
      'Excellent Fighter action economy with Booming Blade, War Magic and Action Surge.',
      'Eldritch Strike + Hold Person creates a self-contained control combo.',
      'The elixir setup can dump Strength while still reaching very high weapon damage.',
    ],
    cons: [
      'The 8-STR version depends on a daily elixir or a permanent Strength item; without it, the setup must be changed.',
      'The full four-hit attack sequence waits until Fighter 11, and Action Surge is once per short rest.',
      'Less durable than the EK thrower/tank and much less utility than a wizard or cleric.',
    ],
    sources: [
      { label: 'Gamestegy — Two-Hander Eldritch Knight', url: 'https://gamestegy.com/post/bg3/1605/two-handed-eldritch-knight-build' },
      { label: 'bg3.wiki — War Magic', url: 'https://bg3.wiki/wiki/War_Magic' },
      { label: 'bg3.wiki — Extra Attack', url: 'https://bg3.wiki/wiki/Extra_Attack' },
      { label: 'bg3.wiki — Booming Blade', url: 'https://bg3.wiki/wiki/Booming_Blade' },
    ],
  },
  {
    id: 'double-ambusher',
    name: 'The Double Ambusher',
    tagline: 'Gloomstalker 5 / Thief 4 / Battle Master 3: two hand crossbows, two bonus actions and an explosive opening round.',
    companion: 'Astarion / any',
    split: 'Gloomstalker 5 / Thief 4 / Battle Master 3',
    classes: [
      { className: 'Ranger', subclass: 'Gloomstalker', levels: 5 },
      { className: 'Rogue', subclass: 'Thief', levels: 4 },
      { className: 'Fighter', subclass: 'Battle Master', levels: 3 },
    ],
    race: ['Duergar', 'Deep Gnome', 'Lightfoot Halfling', 'Wood Elf'],
    background: 'Urchin or Criminal',
    difficulty: 'Moderate',
    tier: 'A',
    power: 86,
    ratings: { damage: 89, survivability: 70, utility: 78, earlyGame: 80 },
    roles: ['Ranged DPS', 'Scout', 'Controller'],
    primaryAbility: 'DEX',
    secondaryAbility: 'WIS',
    pointBuy: ab(8, 15, 16, 8, 15, 8),
    feats: ['4: Sharpshooter', '9: +2 DEX', 'Hag’s Hair: +1 DEX; Mirror of Loss: +2 DEX'],
    damageType: 'Piercing (hand crossbows) / psychic (Dread Ambusher)',
    overview:
      'A published Double Ambusher build for dual hand crossbows. Gloomstalker supplies the opening-round attack, Thief supplies a second bonus action for off-hand shots, and Fighter supplies Two-Weapon Fighting, Action Surge and Battle Master control. It is less lethal on the surprise round than the Assassin version, but much more forgiving and remains strong after the opener.',
    mechanics: [
      'A hand crossbow off-hand attack costs a bonus action. Thief’s second bonus action gives two separate off-hand shots; dual-wielding does not otherwise create free attacks.',
      'Two-Weapon Fighting adds the ability modifier to off-hand damage. Without it, the off-hand crossbow loses that modifier, which is why the build takes Fighter 1 at character level 10.',
      'Gloomstalker’s Dread Ambusher grants one additional attack on the first turn. Ranger 5’s Extra Attack and Fighter’s Extra Attack do not stack; the build still has two main-hand attacks per Attack action.',
      'At level 8, the opener is two main-hand attacks + Dread Ambusher + one off-hand shot = four attacks. At 12, the second bonus action makes five opening attacks; Action Surge can add two more main-hand attacks.',
      'Sneak Attack is not automatic on this Thief build. Use advantage from Umbral Shroud/stealth, an ally or another valid flanking condition, and do not spend both bonus actions before setting the condition.',
      'Sharpshooter’s -5/+10 trade scales across every attack. Archery, high ground, advantage and Menacing/Trip setup are what keep the hit chance acceptable; do not treat the damage bonus as free.',
    ],
    combos: [
      {
        name: 'Opening ambush',
        description:
          'Start from stealth/Umbral Shroud, make two main-hand hand-crossbow attacks and the Dread Ambusher attack, then use both bonus actions for off-hand shots. At level 12 that is five attacks before Action Surge.',
      },
      {
        name: 'Action Surge cleanup',
        description:
          'Use Action Surge on the opening turn for two additional main-hand attacks. Archery and Sharpshooter apply; this is not an extra set of bonus actions.',
      },
      {
        name: 'Trip → melee advantage',
        description:
          'Use Battle Master’s Trip Attack on a target that can be knocked Prone. Melee allies gain advantage on nearby follow-up attacks, and you can use the opening to fire with advantage from close range.',
      },
      {
        name: 'Umbral Shroud Sneak Attack',
        description:
          'Use Umbral Shroud and positioning to create advantage, then land the once-per-turn Sneak Attack. The build does not need to force an Assassin-style surprise interaction.',
      },
    ],
    leveling: [
      lv(1, 'Ranger 1', ['Favoured Enemy: Keeper of the Veil / Bounty Hunter', 'Natural Explorer: Urban Tracker'], 'Ranger start for the crossbow skills and scouting package.'),
      lv(2, 'Ranger 2', ['Fighting Style: Archery', 'Hunter’s Mark', 'Longstrider']),
      lv(3, 'Ranger 3 — Gloomstalker', ['Dread Ambusher', 'Umbral Shroud', 'Ensnaring Strike']),
      lv(4, 'Ranger 4', ['Feat: Sharpshooter']),
      lv(5, 'Ranger 5', ['Extra Attack', 'Pass Without Trace'], 'Do not leave Ranger before Extra Attack.'),
      lv(6, 'Rogue 1', ['Sneak Attack', 'Expertise: Sleight of Hand / Stealth']),
      lv(7, 'Rogue 2', ['Cunning Action: Hide / Dash / Disengage']),
      lv(8, 'Rogue 3 — Thief', ['Fast Hands', 'Second bonus action'], 'The dual-crossbow attack plan starts here.'),
      lv(9, 'Rogue 4', ['Feat: +2 DEX']),
      lv(10, 'Fighter 1', ['Fighting Style: Two-Weapon Fighting', 'Second Wind'], 'The off-hand crossbow now adds the Dexterity modifier to damage.'),
      lv(11, 'Fighter 2', ['Action Surge']),
      lv(12, 'Fighter 3 — Battle Master', ['Superiority Dice', 'Trip Attack', 'Menacing Attack', 'Disarming Attack']),
    ],
    gear: [
      g('Weapon', 'Hand Crossbow +1', 1, 'Roah Moonglow, Shattered Sanctum', 'A second copy enables the off-hand attack plan before Act 2.', ['Ne’er Misser']),
      g('Armor', 'The Graceful Cloth', 1, 'Auntie Ethel’s caravan / Act 1 traders', '+2 DEX up to 20 and advantage on Stealth; ideal for the ambusher.', ['Spidersilk Armour']),
      g('Gloves', 'Gloves of Archery', 1, 'Act 1 trader / quest loot', '+2 damage with ranged weapon attacks, which applies to the hand crossbows.', ['Gloves of Power']),
      g('Ring', 'Strange Conduit Ring', 1, 'Act 1 trader / quest loot', 'Hunter’s Mark supplies concentration, adding damage to your ranged attacks.', ['Caustic Band']),
      g('Helmet', 'Haste Helm', 1, 'Moss-Covered Chest, Blighted Village', 'Momentum helps reposition for the opening volley.', ['Dark Justiciar Helm']),
      g('Weapon', 'Hellfire Hand Crossbow', 2, 'Gauntlet of Shar, Act 2', 'Strong fire damage and a +2 enchantment for the main hand.', ['Ne’er Misser']),
      g('Weapon', 'Ne’er Misser', 2, 'Mattis, Last Light Inn', 'Reliable force damage for the off hand; buy it before leaving Act 2.', ['Hand Crossbow +1']),
      g('Armor', 'Yuan-Ti Scale Mail', 2, 'Lann Tarv, Moonrise Towers', 'High AC with no Stealth penalty; an excellent ambush armour.', ['Dark Justiciar Half-Plate']),
      g('Ring', 'Risky Ring', 2, 'Araj Oblodra, Moonrise Towers', 'Advantage on attacks makes Sharpshooter much more reliable, but the save disadvantage is dangerous without cover.', ['Shadow-Cloaked Ring']),
      g('Weapon', 'Hand Crossbow +2', 3, 'Act 3 traders', 'Best late-game stat stick for the dual-crossbow shell; keep Ne’er Misser if you prefer force damage.', ['Hellfire Hand Crossbow']),
      g('Helmet', 'Helmet of Grit', 3, 'Act 3 trader / quest loot', 'Another bonus-action attack while below half HP; use carefully because the build already spends bonus actions on off-hand shots.', undefined, true),
      g('Armor', 'Armour of Agility', 3, 'Act 3 trader / quest loot', 'High light-armour AC and Dexterity-save support for the ranged shell.', ['The Graceful Cloth']),
    ],
    earlyGame: {
      summary:
        'Play as a Gloomstalker archer until Ranger 5; dual crossbows start to make sense at Thief 3 (character 8) and the off-hand damage modifier arrives at Fighter 1 (character 10). Until then, a single hand crossbow and the normal Attack action are enough.',
      tips: [
        'Do not multiclass before Ranger 5; Extra Attack is the foundation of the opening volley.',
        'Carry two hand crossbows by level 8. One bonus action from Thief plus the normal bonus action gives one off-hand shot each.',
        'Use Archery, high ground and advantage to offset Sharpshooter’s -5; do not assume every shot should use All In.',
        'Battle Master arrives at 12, so the build does not have its full control package during Acts 1 and 2.',
      ],
      powerSpikes: [
        { level: 3, note: 'Gloomstalker: Dread Ambusher and Umbral Shroud.' },
        { level: 5, note: 'Extra Attack and Sharpshooter: the real ranged damage starts.' },
        { level: 8, note: 'Thief: second bonus action for an off-hand crossbow shot.' },
        { level: 10, note: 'Two-Weapon Fighting: full ability modifier on off-hand damage.' },
        { level: 11, note: 'Action Surge adds two main-hand attacks to the opener.' },
        { level: 12, note: 'Second off-hand shot and Battle Master control.' },
      ],
    },
    provides: ['Scouting', 'Lockpicking', 'Trip Attack', 'Control'],
    wants: ['Frontline', 'Wet', 'Hold Person', 'Bless'],
    synergyTags: ['ranger', 'rogue', 'fighter', 'archer', 'ranged', 'dex', 'hand-crossbow', 'dual-wield', 'thief', 'extra-attack', 'action-surge', 'scout', 'control', 'surprise'],
    resourceFit: {
      hair: { value: 5, ability: 'DEX', why: '17 → 18 DEX sets up a 20-DEX ASI at character level 9 and improves every attack, AC and initiative.' },
      vigour: { value: 0, ability: 'STR', why: 'The build is entirely Dexterity-based; no Strength scaling on the hand crossbows.' },
      mirror: { value: 5, ability: 'DEX', why: 'Hag’s Hair + ASI + Mirror reaches 22 DEX, the best late-game attack/damage breakpoint.' },
    },
    pros: [
      'Excellent opening round without forcing an Assassin surprise setup.',
      'Two off-hand shots, Action Surge and Battle Master control give the build strong post-opener turns.',
      'Rogue skills and Ranger scouting make it a natural party utility pick.',
    ],
    cons: [
      'The second off-hand shot and Battle Master control do not arrive until level 12.',
      'Less burst than Gloomstalker Assassin and dependent on positioning for advantage/Sneak Attack.',
      'Sharpshooter and Risky Ring require careful hit-chance management, especially on Honour Mode.',
    ],
    sources: [
      { label: 'Gamestegy — Dual Hand Crossbow Build', url: 'https://gamestegy.com/post/bg3/863/thief-sharpshooter-rogue-build' },
      { label: 'bg3.wiki — Extra Attack', url: 'https://bg3.wiki/wiki/Extra_Attack' },
    ],
  },
  {
    id: 'rimetender',
    name: 'The Rimetender',
    tagline: 'Evocation Wizard 8 / Arcane Trickster 4: invisible Mage Hand delivers the water, Sculpt Spells makes the Ice Storm safe.',
    experimental: true,
    companion: 'Gale / Tav',
    split: 'Evocation Wizard 8 / Arcane Trickster 4',
    classes: [
      { className: 'Wizard', subclass: 'Evocation School', levels: 8 },
      { className: 'Rogue', subclass: 'Arcane Trickster', levels: 4 },
    ],
    race: ['High Elf', 'Drow', 'Deep Gnome', 'Wood Half-Elf'],
    background: 'Sage or Urchin',
    difficulty: 'Advanced',
    tier: 'B',
    power: 79,
    ratings: { damage: 77, survivability: 66, utility: 96, earlyGame: 78 },
    roles: ['Controller', 'Caster DPS', 'Scout'],
    primaryAbility: 'INT',
    secondaryAbility: 'DEX',
    pointBuy: ab(8, 15, 14, 15, 10, 8),
    feats: ['4: +1 DEX / +1 INT', '8: +2 INT', '12: Alert or +2 DEX', 'Hag’s Hair: +1 INT; Mirror of Loss: +2 INT'],
    damageType: 'Cold (Ice Storm / Ray of Frost) / piercing (hand crossbow)',
    overview:
      'An original theorycraft shell that turns the Arcane Trickster water-bottle trick into a full Evocation Wizard combo. The Mage Hand applies Wet from a position your enemies did not plan for, while Sculpt Spells lets Ice Storm’s damage wash over your own party. It is a control/utility build with a real cold payoff, not an attempt to beat pure wizards at spell throughput.',
    mechanics: [
      'Mage Hand Legerdemain is invisible and permanent. Drop a water bottle near the hand for free, then have the hand throw it at the target: the hand spends its action, loses invisibility and applies Wet, but remains an ally for Sneak Attack.',
      'Sculpt Spells protects allies from the damage of your Evocation spells. It does not remove every secondary effect or make careless AoE placement free, so the allies still need to be in the right place.',
      'Wet doubles Cold and Lightning damage. Ice Storm’s cold component is doubled; its bludgeoning component is not. The resulting ice surface can also knock enemies Prone.',
      'The hand counts as an ally within 1.5 m for Sneak Attack, so Ray of Frost can trigger it without requiring advantage. This build uses that to make a cantrip useful while it waits for the big Ice Storm turn.',
      'Wizard 5 supplies Counterspell at character level 9, but Ice Storm does not arrive until Wizard 7 at character level 11. That delay is the price paid for Rogue utility and the hand setup.',
      'Arcane Trickster spell slots use Intelligence, and the build has no Sorcerer metamagic. It is not a Quickened/Twinned build; its trick is action economy through a free, disposable Mage Hand throw.',
    ],
    combos: [
      {
        name: 'Invisible setup → safe Ice Storm',
        description:
          'Before the fight, summon the Mage Hand outside allies’ vision to avoid the See Invisibility bug. Drop a water bottle, let the hand soak the priority target, then cast Ice Storm with Sculpt Spells while your own party stands in the area.',
      },
      {
        name: 'Mage Hand flank → Ray of Frost',
        description:
          'Leave the hand within 1.5 m of the target and cast Ray of Frost. The hand satisfies the ally condition for Sneak Attack without needing an ally or advantage, and the target is slowed for the party.',
      },
      {
        name: 'Wet → doubled cold',
        description:
          'The hand applies Wet on its turn; your next Ray of Frost, Chromatic Orb or Ice Storm benefits from doubled cold damage. The hand’s action is the setup cost, not a free action for the Wizard.',
      },
      {
        name: 'Ice surface → Prone control',
        description:
          'Use Ice Storm’s ice surface on a chokepoint. Enemies moving through it can fall Prone, which buys melee allies advantage and wastes enemy movement. Sculpt Spells does not make allied movement immune to ice.',
      },
    ],
    leveling: [
      lv(1, 'Rogue 1', ['Sneak Attack', 'Expertise: Stealth / Sleight of Hand', 'Perception / Acrobatics'], 'Rogue start for four skills and early expertise.'),
      lv(2, 'Rogue 2', ['Cunning Action: Hide / Dash / Disengage']),
      lv(3, 'Rogue 3 — Arcane Trickster', ['Mage Hand Legerdemain', 'Minor Illusion', 'Expanded spell: Shield / Find Familiar'], 'The water-bottle engine comes online here.'),
      lv(4, 'Rogue 4', ['Feat: +1 DEX / +1 INT']),
      lv(5, 'Wizard 1', ['Ray of Frost', 'Fire Bolt', 'Shield', 'Fog Cloud', 'Mage Armour'], 'Start the Wizard half; Ray of Frost is the default single-target cold attack.'),
      lv(6, 'Wizard 2 — Evocation School', ['Sculpt Spells', 'Evocation Savant']),
      lv(7, 'Wizard 3', ['Snilloc’s Snowball Swarm', 'Misty Step', 'Mirror Image']),
      lv(8, 'Wizard 4', ['Feat: +2 INT']),
      lv(9, 'Wizard 5', ['Counterspell', 'Fireball / Haste']),
      lv(10, 'Wizard 6', ['Potent Spellcasting', 'Level 3 spell choices']),
      lv(11, 'Wizard 7', ['Ice Storm', 'Banishment / Greater Invisibility'], 'The signature combo is finally available.'),
      lv(12, 'Wizard 8', ['Feat: Alert or +2 DEX']),
    ],
    gear: [
      g('Consumable', 'Water Bottle', 1, 'Camp supplies and traders', 'Drop it near the Mage Hand; the hand throws it to apply Wet. Keep a stack in the hand’s inventory/camp supplies.'),
      g('Weapon', 'Mourning Frost', 1, 'Underdark cold-staff components', 'Cold-damage support and a free Ray of Frost charge; useful while the build is still assembling.', ['Spellsparkler']),
      g('Weapon', 'Hand Crossbow +1', 1, 'Roah Moonglow, Shattered Sanctum', 'A fallback ranged attack when cantrips are a poor use of the action.', ['Any light crossbow']),
      g('Ring', 'Ring of Protection', 1, 'Steal the Sacred Idol quest', 'AC and saves on a character who should avoid being focused.'),
      g('Cloak', 'Cloak of Protection', 2, 'Quartermaster Tulli, Last Light Inn', 'AC and saves; straightforward protection for the backline.', ['Cloak of the Weave']),
      g('Amulet', 'Amulet of Misty Step', 1, 'Defiled Temple, Goblin Camp', 'A free reposition when the hand is doing the setup and you need to stay safe.', undefined, true),
      g('Helmet', 'Hood of the Weave', 3, 'Act 3 spellcaster loot', '+2 spell save DC for Ice Storm and the control suite.', ['Coldbrim Hat']),
      g('Weapon', 'Markoheshkir', 3, 'Ramazith’s Tower', 'Arcane Battery can refund a high-level slot for another Ice Storm; choose the cold-aligned bonus if available.', ['Staff of Spellpower']),
      g('Armor', 'Robe of the Weave', 3, 'Act 3 spellcaster loot', 'Improves spell save DC and gives the Wizard/Rogue hybrid a proper caster robe.', ['Cloak of the Weave']),
    ],
    earlyGame: {
      summary:
        'Rogue 1–4 gives skills, Cunning Action and Mage Hand before the Wizard half starts. Use the hand to soak enemies for any cold or lightning ally in the party, then add Ray of Frost at Wizard 1. Ice Storm is an Act 3 payoff; do not judge the build only on the last two levels.',
      tips: [
        'Summon the hand outside allies’ vision to avoid the See Invisibility bug, then move it into position.',
        'Dropping the bottle is free, but the hand must spend its action to throw it. You still need your own action for the spell.',
        'The hand remains an ally after throwing the bottle, so it can enable Sneak Attack even when visible.',
        'Do not claim Ice Storm before Wizard 7: the four Rogue levels delay it to character level 11.',
        'Sculpt Spells protects allies from spell damage; it does not make them immune to the ice surface or other non-damage effects.',
      ],
      powerSpikes: [
        { level: 3, note: 'Mage Hand Legerdemain: permanent flanking and water-bottle setups.' },
        { level: 5, note: 'Wizard 1: Ray of Frost gives the hand setup a cold payoff.' },
        { level: 6, note: 'Evocation School: Sculpt Spells is online for safe AoE.' },
        { level: 9, note: 'Counterspell and the full Wizard control package.' },
        { level: 11, note: 'Ice Storm: the signature Wet + safe-AoE combo.' },
        { level: 12, note: 'Final feat/ASI and the complete experimental shell.' },
      ],
    },
    provides: ['Mage Hand flank', 'Wet setup', 'Sculpt Spells', 'Control', 'Lockpicking', 'Counterspell'],
    wants: ['Cold damage dealers', 'Lightning damage dealers', 'Frontline', 'Forced movement'],
    synergyTags: ['wizard', 'rogue', 'evocation', 'arcane-trickster', 'int', 'dex', 'control', 'wet', 'cold', 'ice-storm', 'mage-hand', 'sculpt-spells', 'scout', 'spellcaster'],
    resourceFit: {
      hair: { value: 3, ability: 'INT', why: '17 → 18 INT helps spell DC and attack rolls; useful, but a proven carry should usually get the hair first.' },
      vigour: { value: 0, ability: 'STR', why: 'No Strength scaling; the hand does the throwing.' },
      mirror: { value: 4, ability: 'INT', why: '22 INT is strong for the Ice Storm/control plan, but this experimental shell should not automatically outrank a core caster.' },
    },
    pros: [
      'A genuinely party-safe cold AoE plan with Sculpt Spells and Mage Hand Wet setup.',
      'Rogue skills, Cunning Action and a permanent flanker add utility a pure Wizard lacks.',
      'The hand can soak targets for the party’s cold or lightning damage even before Ice Storm arrives.',
    ],
    cons: [
      'Experimental: the exact 8/4 shell is untested and not a published consensus build.',
      'Ice Storm arrives at level 11, four levels later than a pure Wizard; the build has no Sorcerer metamagic to compensate.',
      'Squishy and dependent on a consumable bottle plus hand positioning; a lost hand or missed setup lowers the payoff.',
    ],
    sources: [
      { label: 'bg3.wiki — Mage Hand Legerdemain', url: 'https://bg3.wiki/wiki/Mage_Hand_Legerdemain' },
      { label: 'bg3.wiki — Sculpt Spells', url: 'https://bg3.wiki/wiki/Sculpt_Spells' },
      { label: 'bg3.wiki — Wet', url: 'https://bg3.wiki/wiki/Wet' },
      { label: 'bg3.wiki — Ice Storm', url: 'https://bg3.wiki/wiki/Ice_Storm' },
    ],
  },
  {
    id: 'storm-thief',
    name: 'The Storm Thief',
    tagline: 'Arcane Trickster 9 / Storm Sorcerer 3: Mage Hand water bottles, Twinned Ray of Frost and Quickened cold cantrips.',
    experimental: true,
    companion: 'Astarion / Tav',
    split: 'Arcane Trickster 9 / Storm Sorcerer 3',
    classes: [
      { className: 'Rogue', subclass: 'Arcane Trickster', levels: 9 },
      { className: 'Sorcerer', subclass: 'Storm Sorcery', levels: 3 },
    ],
    race: ['Drow', 'High Half-Elf', 'Lightfoot Halfling', 'Deep Gnome'],
    background: 'Urchin or Charlatan',
    difficulty: 'Advanced',
    tier: 'B',
    power: 78,
    ratings: { damage: 80, survivability: 70, utility: 92, earlyGame: 76 },
    roles: ['Controller', 'Ranged DPS', 'Scout'],
    primaryAbility: 'DEX',
    secondaryAbility: 'CHA',
    pointBuy: ab(8, 15, 14, 8, 10, 15),
    feats: ['5: +1 DEX / +1 CHA', '9: +2 DEX', 'Hag’s Hair: +1 DEX; Mirror of Loss: +2 CHA'],
    damageType: 'Cold (Ray of Frost / Chromatic Orb) / piercing (Sneak Attack)',
    overview:
      'An original elemental Rogue that uses the Arcane Trickster’s invisible Mage Hand to deliver Wet, then spends Storm Sorcerer levels on metamagic cold cantrips. Twinned Ray of Frost hits two soaked targets and Quickened Spell allows a second action cantrip. It is a different kind of cold Rogue from the INT-based Scroll Thief: it uses DEX for Rogue work and CHA for Sorcerer cantrips, and it gives up high-level Rogue consistency for mobility and burst.',
    mechanics: [
      'Mage Hand Legerdemain throws a water bottle to apply Wet, then remains as an ally for Sneak Attack. The hand’s throw consumes its action and breaks its invisibility; the setup is not free of action economy.',
      'Wet doubles Cold and Lightning damage. Twinned Ray of Frost can hit two Wet targets for one sorcery point, making it an efficient spread of doubled cold damage.',
      'Quickened Spell turns an action spell into a bonus action. Quickened Ray of Frost plus a normal Ray of Frost gives two casts in a turn, but Sneak Attack remains once per turn and the cantrip still needs to hit.',
      'Sorcerer cantrips use Charisma, not Dexterity or Intelligence. The build therefore takes CHA as its spellcasting stat; Arcane Trickster utility does not depend on a high spell DC, and its save-based spells are not the focus.',
      'Tempestuous Magic gives a bonus-action flight until the end of the turn after you cast a levelled spell. It is not the level-3 Fly spell; use Chromatic Orb or another levelled spell to trigger it and avoid opportunity attacks.',
      'Magical Ambush at Rogue 9 helps your save-based Rogue spells and scrolls, but Ray of Frost and Chromatic Orb use attack rolls. Do not assume Magical Ambush improves the main cantrip plan.',
      'This is a DEX/CHA experimental shell, not a general Arcane Trickster replacement. The pure Cold-Handed Trickster has more Rogue utility and INT-based spell consistency; this build trades that for metamagic and flight.',
    ],
    combos: [
      {
        name: 'Water bottle → Twinned Ray of Frost',
        description:
          'Have the Mage Hand soak one target and position it next to another. Cast Twinned Ray of Frost for one sorcery point and hit both targets; Wet doubles the cold component on each hit.',
      },
      {
        name: 'Quickened cold cantrip',
        description:
          'Spend three sorcery points to cast Ray of Frost as a bonus action, then use your action for a second Ray of Frost or a weapon attack. The second cast can trigger Sneak Attack only if you have not already used it this turn.',
      },
      {
        name: 'Chromatic Orb → Tempestuous escape',
        description:
          'Cast Chromatic Orb set to cold on a Wet target, then use Tempestuous Magic’s bonus-action flight to leave melee without provoking an opportunity attack. The orb is also a valid target for metamagic if you have points.',
      },
      {
        name: 'Mage Hand flank → Sneak Attack',
        description:
          'Keep the hand within 1.5 m of the target and use Ray of Frost or a hand crossbow to trigger Sneak Attack once per turn without needing advantage. Cunning Action Hide remains available for harder-to-reach targets.',
      },
    ],
    leveling: [
      lv(1, 'Rogue 1', ['Sneak Attack', 'Expertise: Stealth / Sleight of Hand'], 'Rogue start for the skill package and DEX saves.'),
      lv(2, 'Rogue 2', ['Cunning Action']),
      lv(3, 'Rogue 3 — Arcane Trickster', ['Mage Hand Legerdemain', 'Minor Illusion', 'Expanded spell: Shield / Find Familiar'], 'The water-bottle engine comes online.'),
      lv(4, 'Sorcerer 1 — Storm Sorcery', ['Tempestuous Magic', 'Ray of Frost', 'Shocking Grasp', 'Shield', 'Chromatic Orb']),
      lv(5, 'Rogue 4', ['Feat: +1 DEX / +1 CHA']),
      lv(6, 'Rogue 5', ['Uncanny Dodge']),
      lv(7, 'Rogue 6', ['Additional Expertise']),
      lv(8, 'Rogue 7', ['Evasion', 'Level 2 Rogue spell slots']),
      lv(9, 'Rogue 8', ['Feat: +2 DEX']),
      lv(10, 'Rogue 9', ['Magical Ambush'], 'Best used for save-based Rogue spells and scrolls, not the build’s attack-roll cantrips.'),
      lv(11, 'Sorcerer 2', ['Sorcery points', 'Metamagic: Twinned Spell', 'Mirror Image / Misty Step']),
      lv(12, 'Sorcerer 3', ['Metamagic: Quickened Spell', 'Level 2 Sorcerer spells'], 'The build’s full metamagic plan arrives at the level cap.'),
    ],
    gear: [
      g('Consumable', 'Water Bottle', 1, 'Camp supplies and traders', 'The Mage Hand’s ammunition. Keep a stack available; the hand throws it to apply Wet.'),
      g('Weapon', 'Mourning Frost', 1, 'Underdark cold-staff components', 'Cold-damage support and a free Ray of Frost; useful for a build that lives on cold riders.', ['Spellsparkler']),
      g('Weapon', 'Hand Crossbow +1', 1, 'Roah Moonglow, Shattered Sanctum', 'A DEX-based fallback attack that can trigger Sneak Attack with the hand as a flanker.', ['Any light crossbow']),
      g('Ring', 'Ring of Protection', 1, 'Steal the Sacred Idol quest', 'AC and saves on a Rogue who should not be surrounded.'),
      g('Armor', 'The Graceful Cloth', 1, 'Auntie Ethel’s caravan / Act 1 traders', '+2 DEX and advantage on Stealth; fits the ambusher’s scouting role.', ['Spidersilk Armour']),
      g('Cloak', 'Cloak of Protection', 2, 'Quartermaster Tulli, Last Light Inn', 'AC and saves for a relatively fragile experimental shell.', ['Cloak of the Weave']),
      g('Helmet', 'Hood of the Weave', 3, 'Act 3 spellcaster loot', '+2 spell save DC for the save-based spells the build does have.', ['Helmet of Arcane Acuity']),
      g('Weapon', 'Markoheshkir', 3, 'Ramazith’s Tower', 'Arcane Battery can refund a slot for Chromatic Orb or another leveled spell; the staff is contested by other casters.', ['Staff of Spellpower']),
      g('Consumable', 'Scroll of Snilloc’s Snowball Swarm', 1, 'Scribes and traders', 'A save-based cold AoE that benefits from Magical Ambush; use it on Wet enemies.', ['Scroll of Ice Storm']),
    ],
    earlyGame: {
      summary:
        'Rogue 3 supplies the Mage Hand and Sorcerer 1 supplies the first cold cantrip and Tempestuous Magic. Use the hand to make Wet targets for the party rather than trying to solo every fight. Metamagic does not arrive until levels 11–12, so the early build is a normal Rogue with a clever support trick.',
      tips: [
        'Mage Hand is the real reason to take Arcane Trickster; keep it alive and keep bottles in supply.',
        'Ray of Frost uses Charisma when learned from Sorcerer and Intelligence when learned from Arcane Trickster. This build leans on the Sorcerer version.',
        'Tempestuous Magic requires a levelled spell, not a cantrip. Cast Chromatic Orb before flying away.',
        'Twinned Spell costs one sorcery point for a cantrip; Quickened Spell costs three. At Sorcerer 3 your points are limited, so do not assume both are available every turn.',
        'The second off-hand attack and high-level Rogue features are not part of this shell; this is a spell/utility Rogue, not a dual-crossbow Thief.',
      ],
      powerSpikes: [
        { level: 3, note: 'Mage Hand Legerdemain: water-bottle Wet and permanent flanking.' },
        { level: 4, note: 'Storm Sorcerer: Ray of Frost, Chromatic Orb and Tempestuous Magic.' },
        { level: 8, note: 'Rogue 7: Evasion and level 2 Rogue spell slots.' },
        { level: 10, note: 'Magical Ambush: save-based spells and scrolls become harder to resist.' },
        { level: 11, note: 'Twinned Spell: one-point two-target Ray of Frost.' },
        { level: 12, note: 'Quickened Spell: the full metamagic cold-cantrip plan.' },
      ],
    },
    provides: ['Mage Hand flank', 'Wet setup', 'Control', 'Lockpicking', 'Flight'],
    wants: ['Cold damage dealers', 'Lightning damage dealers', 'Frontline', 'Wet setup'],
    synergyTags: ['rogue', 'sorcerer', 'arcane-trickster', 'storm-sorcery', 'dex', 'cha', 'control', 'wet', 'cold', 'mage-hand', 'metamagic', 'flight', 'scout'],
    resourceFit: {
      hair: { value: 4, ability: 'DEX', why: '17 → 18 DEX improves the Rogue’s weapon attacks, AC and skills and sets up a 20-DEX ASI at level 9.' },
      vigour: { value: 0, ability: 'STR', why: 'No Strength scaling; this is a DEX/CHA caster Rogue.' },
      mirror: { value: 4, ability: 'CHA', why: '22 CHA with the final ASI improves Sorcerer cantrips, spell DC and face checks. Choose DEX if the Mirror is not paired with the level-5 half-feat.' },
    },
    pros: [
      'Twinned Ray of Frost turns two Wet targets into an efficient one-point cold burst.',
      'Mage Hand supplies both Wet and a Sneak Attack flanker, giving the Rogue a real action-economy trick.',
      'Tempestuous Magic lets the character cast and leave melee without opportunity attacks.',
    ],
    cons: [
      'Experimental: the 9/3 split is original theorycraft and has no published validation.',
      'Metamagic arrives at the very end; before level 11 the build is mostly a normal Arcane Trickster.',
      'DEX/CHA/INT split makes the Rogue’s save-based spells less reliable; sorcery points are very limited at Sorcerer 3.',
    ],
    sources: [
      { label: 'bg3.wiki — Mage Hand Legerdemain', url: 'https://bg3.wiki/wiki/Mage_Hand_Legerdemain' },
      { label: 'bg3.wiki — Metamagic: Twinned Spell', url: 'https://bg3.wiki/wiki/Metamagic:_Twinned_Spell' },
      { label: 'bg3.wiki — Storm Sorcery', url: 'https://bg3.wiki/wiki/Storm_Sorcery' },
      { label: 'bg3.wiki — Ray of Frost', url: 'https://bg3.wiki/wiki/Ray_of_Frost' },
    ],
  },
]
