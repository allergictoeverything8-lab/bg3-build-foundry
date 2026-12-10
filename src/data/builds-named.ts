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
 * Named builds whose progression comes from a specific public guide. These
 * are intentionally separated from original theorycraft so a familiar name
 * is never backed by an invented class split.
 */
export const NAMED_BUILDS: Build[] = [
  {
    id: 'storm-acuity-controller',
    name: 'Storm Acuity Controller',
    tagline: 'Storm Sorcerer 11 / Hexblade 1: electrified water, item-triggered Arcane Acuity and high-DC lightning control.',
    companion: 'Tav / Gale',
    split: 'Storm Sorcerer 11 / Hexblade 1',
    classes: [
      { className: 'Sorcerer', subclass: 'Storm Sorcery', levels: 11 },
      { className: 'Warlock', subclass: 'Hexblade', levels: 1 },
    ],
    race: ['High Half-Elf', 'Duergar', 'Wood Half-Elf', 'Githyanki'],
    background: 'Charlatan or Noble',
    difficulty: 'Advanced',
    tier: 'S',
    power: 92,
    ratings: { damage: 95, survivability: 69, utility: 94, earlyGame: 72 },
    roles: ['Caster DPS', 'Controller', 'Face'],
    primaryAbility: 'CHA',
    secondaryAbility: 'CON',
    pointBuy: ab(8, 15, 14, 8, 10, 15),
    feats: ['4: Dual Wielder (or +2 CHA)', '9: +2 CHA (or Alert)', 'Hag’s Hair: +1 CHA; Mirror of Loss: +2 CHA'],
    damageType: 'Lightning / thunder / cold (spells and weapon riders)',
    overview:
      'A Gamestegy build, credited to Grousedrum, that stacks Arcane Acuity through specific item triggers while using Storm Sorcerer lightning and electrified water. It is a high-ceiling, gear-dependent controller: Create Water supplies Wet, The Watersparkers electrifies it, and the Gloves of Battlemage’s Power/Hat of Storm Scion’s Power turn qualifying hits and thunder damage into spell attack and DC bonuses.',
    mechanics: [
      'Arcane Acuity gives +1 to spell attack rolls and spell save DC per turn remaining, to a maximum of 10 turns. Taking damage removes two turns. The Elixir of Battlemage’s Power only grants three turns; it does not itself build Acuity from spell damage.',
      'Gloves of Battlemage’s Power grant Acuity when you hit with a weapon attack spell, such as Booming Blade. Hat of Storm Scion’s Power grants it when you deal thunder damage. These item triggers are what the build uses; ordinary spell damage is not a generic stack engine.',
      'The Watersparkers electrify water when the wearer enters it during combat. Electrified water damages creatures standing in it, while the water also supplies Wet for doubled cold and lightning damage. The Sparkswall prevents the wearer from being damaged by the electrocution.',
      'Hexblade 1 supplies Bind Hexed Weapon, letting the build use Charisma for weapon attack rolls. Booming Blade with Metamagic: Extended Spell and a thunder-rider weapon provides a fast, if gear-intensive, Acuity setup.',
      'Heart of the Storm deals lightning or thunder damage when a levelled lightning/thunder spell is cast. Hat of Storm Scion’s Power turns that thunder into Acuity, while Luminous Armour + Callous Glow Ring can add radiant/Radiating Orb interactions.',
      'This is not a frontline-friendly party. Electrified water and its debuffs can hit allies, so the build is best with archers, throwers and other characters that can stay out of the water.',
    ],
    combos: [
      {
        name: 'Create Water → electrified terrain',
        description:
          'Cast Create Water, optionally upcast and Extended, then stand in it with The Watersparkers. Enemies in the water take lightning damage and are Wet, so follow with Lightning Bolt or Chain Lightning.',
      },
      {
        name: 'Booming Blade → Acuity control',
        description:
          'Bind a thunder-rider weapon, use Booming Blade with Metamagic: Extended Spell, and trigger the gloves/hat Acuity effects. Then land Confusion, Fear or Hold Monster with the elevated spell DC.',
      },
      {
        name: 'Heart of the Storm → thunder Acuity',
        description:
          'Cast a lightning or thunder spell with Heart of the Storm while wearing Hat of Storm Scion’s Power. The thunder rider supplies Acuity; add Luminous Armour and Callous Glow Ring for the Radiating Orb package.',
      },
      {
        name: 'Wet → Chain Lightning',
        description:
          'Set up Wet targets before casting Chain Lightning. The lightning component is doubled, and the build’s elevated spell attack/DC supports the follow-up control spell.',
      },
    ],
    leveling: [
      lv(1, 'Sorcerer 1 — Storm Sorcery', ['Tempestuous Magic', 'Ray of Frost', 'Friends', 'Minor Illusion', 'Magic Missile', 'Mage Armour'], 'Storm Sorcerer start for CON saves and the lightning chassis.'),
      lv(2, 'Sorcerer 2', ['Sorcery points', 'Metamagic: Twinned Spell', 'Metamagic: Extended Spell', 'Shield']),
      lv(3, 'Sorcerer 3', ['Metamagic: Quickened Spell', 'Cloud of Daggers']),
      lv(4, 'Sorcerer 4', ['Feat: Dual Wielder (or +2 CHA)', 'Booming Blade', 'Chromatic Orb'], 'Dual Wielder enables the two-staff Act 1 setup; take +2 CHA if you do not need it.'),
      lv(5, 'Sorcerer 5', ['Lightning Bolt'], 'The main lightning payoff.'),
      lv(6, 'Sorcerer 6', ['Heart of the Storm', 'Create Water', 'Call Lightning', 'Sleet Storm', 'Fear']),
      lv(7, 'Sorcerer 7', ['Confusion']),
      lv(8, 'Warlock 1 — Hexblade', ['Hex Warrior', 'Bind Hexed Weapon', 'Shield', 'Armour of Agathys'], 'The 11/1 split arrives at character level 8.'),
      lv(9, 'Sorcerer 8', ['Feat: +2 CHA (or Alert)', 'Blindness', 'Ice Storm']),
      lv(10, 'Sorcerer 9', ['Hold Monster']),
      lv(11, 'Sorcerer 10', ['Metamagic: Distant Spell or Heightened Spell', 'Hold Person / Dimension Door / Hypnotic Pattern']),
      lv(12, 'Sorcerer 11', ['Storm’s Fury', 'Chain Lightning', 'Globe of Invulnerability'], 'The full lightning and Acuity shell.'),
    ],
    gear: [
      g('Weapon', 'Melf’s First Staff', 1, 'Act 1 trader / quest loot', 'An early +1 spell save DC option while assembling the staff/shield setup.', ['The Spellsparkler', 'Rain Dancer']),
      g('Weapon', 'The Spellsparkler', 1, 'Waukeen’s Rest, rescue the Grand Duke', 'Lightning Charges add spell damage and can trigger Storm-related item effects.', ['Phalar Aluve']),
      g('Boots', 'The Watersparkers', 1, 'Gilded chest in Minthara’s area, Shattered Sanctum', 'Stand in water during combat to electrify it; the core terrain setup.', ['Boots of Stormy Clamour', 'Disintegrating Night Walkers']),
      g('Shield', 'The Sparkswall', 1, 'Act 1 loot', 'Protects the wearer from the electrocuted surface created by The Watersparkers.', ['Adamantine Shield']),
      g('Weapon', 'Cacophony', 1, 'Crèche Y’llek', 'A permanent thunder rider for Hat of Storm Scion’s Power and Booming Blade setups.', ['Phalar Aluve']),
      g('Gloves', 'Gloves of Battlemage’s Power', 2, 'Tollhouse, north of Moonrise Towers', 'The build’s weapon-spell Acuity engine; a core contested item.', ['Helmet of Arcane Acuity']),
      g('Helmet', 'Hat of Storm Scion’s Power', 2, 'Araj Oblodra, Moonrise Towers', 'Gain Arcane Acuity when dealing thunder damage, including Heart of the Storm and weapon riders.', ['Helmet of Arcane Acuity']),
      g('Armor', 'Luminous Armour', 2, 'Act 2 medium-armour loot', 'With Callous Glow Ring, radiant hits apply Radiating Orbs; powerful but dangerous around allies on electrified water.', ['Dark Justiciar Half-Plate', 'Yuan-Ti Scale Mail']),
      g('Weapon', 'Nyrulna', 3, 'Win Akabi’s jackpot, Circus of the Last Days', 'A bound Charisma weapon with a thunder rider for the hat.', ['Cacophony']),
      g('Weapon', 'Markoheshkir', 3, 'Ramazith’s Tower', 'Arcane Battery and the lightning-oriented Kereska’s Favour option.', ['Staff of Spellpower']),
      g('Amulet', 'Amulet of the Devout', 3, 'Act 3 trader / quest loot', '+2 spell save DC, even if the extra Channel Divinity is unused.', ['Spellcrux Amulet']),
    ],
    earlyGame: {
      summary:
        'The first seven levels are a Storm Sorcerer with Lightning Bolt, Create Water and Heart of the Storm. Hexblade arrives at 8, and the glove/hat Acuity engine is an Act 2 plan. Before that, use ordinary Wet + lightning combos rather than pretending the full controller exists.',
      tips: [
        'Create Water plus lightning is the baseline; The Watersparkers turns it into an electrified surface once you have the boots and a way to protect yourself.',
        'Do not stand allies in the water: electrified damage and Radiating Orb effects can hit them too.',
        'Booming Blade uses a weapon attack, and the Charisma-bound Hexblade plan is what makes the glove setup reliable.',
        'Gloves of Battlemage’s Power are contested; Helmet of Arcane Acuity is the fallback, but it only triggers on weapon hits rather than spell damage riders.',
      ],
      powerSpikes: [
        { level: 3, note: 'Quickened Spell for control plus another spell.' },
        { level: 5, note: 'Lightning Bolt: the first major Wet + lightning nuke.' },
        { level: 6, note: 'Heart of the Storm, Create Water and Sleet Storm.' },
        { level: 8, note: 'Hexblade: Bind Hexed Weapon for Charisma weapon attacks.' },
        { level: 9, note: '+2 CHA or Alert, and Ice Storm.' },
        { level: 12, note: 'Chain Lightning and Storm’s Fury complete the shell.' },
      ],
    },
    provides: ['Wet setup', 'Control', 'Arcane Acuity', 'Radiating Orbs'],
    wants: ['Ranged party', 'Hold Person', 'Cold damage dealers', 'Lightning damage dealers'],
    synergyTags: ['sorcerer', 'warlock', 'storm-sorcery', 'hexblade', 'cha', 'control', 'wet', 'lightning', 'thunder', 'radiating-orbs', 'arcane-acuity', 'metamagic', 'face', 'spellcaster'],
    resourceFit: {
      hair: { value: 5, ability: 'CHA', why: '17 → 18 CHA sets up 20 after the level-9 ASI and improves spell DC and bound weapon attacks.' },
      vigour: { value: 0, ability: 'STR', why: 'Bind Hexed Weapon uses Charisma; Strength is irrelevant.' },
      mirror: { value: 5, ability: 'CHA', why: 'Hag’s Hair + ASI + Mirror gives 22 CHA for the highest spell DC and bound attack rolls.' },
    },
    pros: [
      'Excellent lightning damage and high-DC control in one character.',
      'Item-triggered Acuity can exceed what a normal 3-turn elixir provides.',
      'Create Water and Heart of the Storm give it several independent setup routes.',
    ],
    cons: [
      'Highly dependent on contested gloves, hat, armour and boots.',
      'Electrified water and Radiating Orbs can harm or debuff your own melee allies.',
      'The full Acuity engine arrives in Act 2 and requires careful positioning and setup turns.',
    ],
    sources: [
      { label: 'Gamestegy — Storm Acuity Controller', url: 'https://gamestegy.com/post/bg3/1722/storm-acuity-controller' },
      { label: 'bg3.wiki — Gloves of Battlemage’s Power', url: 'https://bg3.wiki/wiki/Gloves_of_Battlemage%27s_Power' },
      { label: 'bg3.wiki — Hat of Storm Scion’s Power', url: 'https://bg3.wiki/wiki/Hat_of_Storm_Scion%27s_Power' },
      { label: 'bg3.wiki — The Watersparkers', url: 'https://bg3.wiki/wiki/The_Watersparkers' },
    ],
  },
  {
    id: 'abjuration-tank',
    name: 'The Abjuration Tank',
    tagline: 'Abjuration Wizard 10 / Tempest Cleric 1 / Draconic Sorcerer 1: Arcane Ward, Projected Ward and cold-reflecting Armour of Agathys.',
    companion: 'Gale / any',
    split: 'Abjuration Wizard 10 / Tempest Cleric 1 / Draconic Sorcerer 1',
    classes: [
      { className: 'Wizard', subclass: 'Abjuration School', levels: 10 },
      { className: 'Cleric', subclass: 'Tempest Domain', levels: 1 },
      { className: 'Sorcerer', subclass: 'Draconic Bloodline (White/Cold)', levels: 1 },
    ],
    race: ['Wood Half-Elf', 'Wood Elf', 'Githyanki', 'Lightfoot Halfling'],
    background: 'Sage or Acolyte',
    difficulty: 'Advanced',
    tier: 'A',
    power: 88,
    ratings: { damage: 73, survivability: 98, utility: 84, earlyGame: 74 },
    roles: ['Tank', 'Frontline', 'Controller', 'Support'],
    primaryAbility: 'INT',
    secondaryAbility: 'CON',
    pointBuy: ab(8, 14, 15, 15, 10, 8),
    feats: ['6: +2 INT (or Dual Wielder)', '10: +2 INT (or Heavy Armour Master)', 'Hag’s Hair: +1 INT; Mirror of Loss: +2 INT'],
    damageType: 'Cold (Armour of Agathys reflect) / fire (Fire Shield) / weapon + spells',
    overview:
      'The Gamestegy Ultimate Tank: a 10 Abjuration Wizard / 1 Tempest Cleric / 1 Draconic Sorcerer shell that turns incoming attacks into damage. Arcane Ward absorbs hits, Projected Ward protects allies, Armour of Agathys supplies temporary HP and cold reflection, and Fire Shield adds fire reflection. The build is defensive by design and does not need the Arcane Ward duplication exploit.',
    mechanics: [
      'Arcane Ward gains charges when you cast an Abjuration spell, up to twice your Wizard level. Each hit reduces incoming damage by the current charge count and then removes one charge. Counterspell always restores three charges, and Shield does not restore charges despite being Abjuration.',
      'Projected Ward at Wizard 6 lets you spend a reaction when a nearby ally takes damage, reducing it by the ward’s charge count and then losing one charge. Improved Abjuration at Wizard 10 restores ward charges on a short rest.',
      'Armour of Agathys comes from the White Draconic Sorcerer ancestry. It grants temporary HP and deals cold damage to melee attackers while those temporary HP remain; if the attacker is Wet, the cold reflection is doubled.',
      'Fire Shield: Chill supplies cold resistance and retaliates with fire damage against melee attackers. Combining it with Armour of Agathys creates two reflective damage types while Arcane Ward absorbs the incoming hit.',
      'Tempest Cleric 1 supplies Create or Destroy Water, heavy armour and Wrath of the Storm. The build uses the water to double its cold reflection, not to pretend the Cleric level is a damage carry.',
      'Warding Bond from a party cleric gives the tank resistance to damage, allowing Armour of Agathys temporary HP to last longer. The caster also takes the damage, so it is a planned party interaction, not free mitigation.',
    ],
    combos: [
      {
        name: 'Wet → Armour of Agathys reflection',
        description:
          'Cast Create or Destroy Water, activate Armour of Agathys, and stay where enemies must melee you. Their attacks consume the ward and trigger doubled cold reflection while the wet condition persists.',
      },
      {
        name: 'Fire Shield + Agathys',
        description:
          'Activate Fire Shield: Chill and Armour of Agathys before the fight. Melee attackers take both fire and cold reflection, while Arcane Ward and the temporary HP absorb their hit.',
      },
      {
        name: 'Abjuration recharge',
        description:
          'Cast Abjuration spells such as Counterspell, Globe of Invulnerability and other ward-compatible spells to rebuild charges. Shield does not recharge the ward.',
      },
      {
        name: 'Projected Ward ally save',
        description:
          'When an ally is about to take a heavy hit, spend your reaction on Projected Ward. The ward reduces the damage by its current charge count and loses one charge.',
      },
    ],
    leveling: [
      lv(1, 'Sorcerer 1 — Draconic Bloodline (White)', ['Armour of Agathys', 'Shield', 'Magic Missile', 'Friends', 'Mage Hand'], 'Sorcerer start for CON-save proficiency and cold ancestry.'),
      lv(2, 'Cleric 1 — Tempest Domain', ['Create or Destroy Water', 'Heavy armour proficiency', 'Wrath of the Storm', 'Blade Ward / Resistance']),
      lv(3, 'Wizard 1', ['Fire Bolt', 'Ray of Frost', 'Chromatic Orb', 'Thunderwave', 'Misty Step / Cloud of Daggers']),
      lv(4, 'Wizard 2 — Abjuration School', ['Arcane Ward', 'Abjuration Savant']),
      lv(5, 'Wizard 3', ['Cloud of Daggers', 'Web', 'Glyph of Warding', 'Fireball', 'Lightning Bolt']),
      lv(6, 'Wizard 4', ['Feat: +2 INT (or Dual Wielder)'], 'Dual Wielder is the Mourning Frost + Phalar Aluve variant.'),
      lv(7, 'Wizard 5', ['Counterspell', 'Fire Shield', 'Confusion', 'Ice Storm'], 'The reflection package starts working here.'),
      lv(8, 'Wizard 6', ['Projected Ward'], 'Protect allies with your remaining ward charge.'),
      lv(9, 'Wizard 7', ['Conjure Elemental', 'Cone of Cold', 'Hold Monster']),
      lv(10, 'Wizard 8', ['Feat: +2 INT (or Heavy Armour Master / Lucky)']),
      lv(11, 'Wizard 9', ['Chain Lightning', 'Globe of Invulnerability']),
      lv(12, 'Wizard 10', ['Improved Abjuration'], 'Short rests now help sustain the ward.'),
    ],
    gear: [
      g('Weapon', 'Mourning Frost', 1, 'Underdark cold-staff components', 'Cold support and a free Ray of Frost; the source’s reflection-focused staff.', ['Melf’s First Staff', 'The Spellsparkler']),
      g('Weapon', 'Phalar Aluve', 1, 'Underdark, near the Spider Lyre', 'An optional Dual Wielder stat stick/support weapon for the reflection setup.', ['Mourning Frost']),
      g('Shield', 'Adamantine Shield', 1, 'Adamantine Forge, Underdark', 'Critical-hit immunity and a strong defensive layer while the ward is active.', ['Safeguard Shield']),
      g('Helmet', 'Haste Helm', 1, 'Moss-Covered Chest, Blighted Village', 'Momentum helps reach the enemies who will attack you.', ['The Shadespell Circlet']),
      g('Cloak', 'Cloak of Protection', 2, 'Quartermaster Tulli, Last Light Inn', 'AC and saves for a character who intentionally takes hits.', ['Cloak of Displacement']),
      g('Shield', 'Ketheric’s Shield', 2, 'Ketheric Thorm, Moonrise Towers', '+1 spell save DC and a defensive shield for the caster.', ['Viconia’s Walking Fortress']),
      g('Amulet', 'Amulet of the Devout', 3, 'Act 3 trader / quest loot', '+2 spell save DC and an extra Channel Divinity charge for the Cleric dip.', ['Spellcrux Amulet']),
      g('Shield', 'Viconia’s Walking Fortress', 3, 'Viconia DeVir, Act 3', 'A high-defence shield for the tank role.', ['Ketheric’s Shield']),
      g('Helmet', 'Birthright', 3, 'Sorcerous Sundries, Lower City', '+2 INT improves the Wizard’s spell DC and control.', ['Hood of the Weave']),
      g('Armor', 'Helldusk Armour', 3, 'House of Hope', 'Heavy armour and strong defensive stats; Tempest Cleric supplies the proficiency.', ['Armour of Persistence']),
    ],
    earlyGame: {
      summary:
        'The opening levels are a three-class setup: Sorcerer 1 for Armour of Agathys, Cleric 1 for Create Water/heavy armour, and Wizard from level 3. Arcane Ward arrives at 4, but the reflection plan is not really online until Fire Shield at character level 7. Play a careful caster before then.',
      tips: [
        'Create Water first, then let enemies hit Armour of Agathys; Wet doubles the cold reflection.',
        'Arcane Ward gains charges from Abjuration casts, not from any spell. Shield is a notable exception that does not charge it.',
        'Do not intentionally tank hits before the temporary HP/ward setup is active; without mitigation, the build is just a squishy multiclass caster.',
        'Warding Bond is a party resource, not something this build can cast; ask the cleric to place it deliberately.',
      ],
      powerSpikes: [
        { level: 2, note: 'Tempest Cleric: Create Water and heavy armour.' },
        { level: 4, note: 'Abjuration School: Arcane Ward comes online.' },
        { level: 6, note: 'First feat, usually +2 INT or Dual Wielder.' },
        { level: 7, note: 'Fire Shield + Agathys: the reflection engine starts.' },
        { level: 8, note: 'Projected Ward: the ward can protect allies.' },
        { level: 12, note: 'Improved Abjuration and level 6 Wizard spells.' },
      ],
    },
    provides: ['Tank', 'Projected Ward', 'Wet setup', 'Control', 'Counterspell'],
    wants: ['Warding Bond', 'Bless', 'Ranged damage dealers'],
    synergyTags: ['wizard', 'cleric', 'sorcerer', 'abjuration', 'tempest', 'draconic', 'int', 'tank', 'frontline', 'control', 'cold', 'wet', 'spellcaster', 'projected-ward'],
    resourceFit: {
      hair: { value: 5, ability: 'INT', why: '17 → 18 INT lets the first ASI reach 20 and improves spell DC and control.' },
      vigour: { value: 0, ability: 'STR', why: 'No Strength scaling; Armour of Agathys does the reflecting.' },
      mirror: { value: 5, ability: 'INT', why: 'The source’s INT-heavy plan reaches very high spell DC with the two ASIs and Mirror.' },
    },
    pros: [
      'Exceptional survivability through Arcane Ward, Projected Ward and damage reflection.',
      'Useful in the party beyond its own damage: Counterspell, control and ally protection.',
      'No reliance on the infinite Arcane Ward bug.',
    ],
    cons: [
      'Complex three-class setup with several important mitigation pieces.',
      'Reflection is less impressive against ranged enemies, casters or enemies that refuse to melee.',
      'Warding Bond and other party mitigation compete for resources and cleric concentration.',
    ],
    sources: [
      { label: 'Gamestegy — Abjuration Wizard: Ultimate Tank', url: 'https://gamestegy.com/post/bg3/995/abjuration-wizard-build' },
      { label: 'bg3.wiki — Arcane Ward', url: 'https://bg3.wiki/wiki/Arcane_Ward' },
      { label: 'bg3.wiki — Projected Ward', url: 'https://bg3.wiki/wiki/Projected_Ward' },
      { label: 'bg3.wiki — Improved Abjuration', url: 'https://bg3.wiki/wiki/Improved_Abjuration' },
    ],
  },
  {
    id: 'cold-sorcerer',
    name: 'The Cold Sorcerer',
    tagline: 'Draconic Sorcerer 11 / Tempest Cleric 1: Create Water, Twinned/Quickened Ray of Frost and cantrip-damage gear.',
    companion: 'Tav / any',
    split: 'Draconic Sorcerer 11 / Tempest Cleric 1',
    classes: [
      { className: 'Sorcerer', subclass: 'Draconic Bloodline (White/Cold)', levels: 11 },
      { className: 'Cleric', subclass: 'Tempest Domain', levels: 1 },
    ],
    race: ['High Half-Elf', 'Human', 'Lightfoot Halfling', 'Drow'],
    background: 'Guild Artisan or Entertainer',
    difficulty: 'Moderate',
    tier: 'A',
    power: 89,
    ratings: { damage: 91, survivability: 75, utility: 85, earlyGame: 82 },
    roles: ['Caster DPS', 'Controller', 'Face'],
    primaryAbility: 'CHA',
    secondaryAbility: 'CON',
    pointBuy: ab(8, 15, 14, 8, 10, 15),
    feats: ['5: +2 CHA', '9: Alert (or Dual Wielder)', 'Hag’s Hair: +1 CHA; Mirror of Loss: +2 CHA'],
    damageType: 'Cold (Ray of Frost and cold spells)',
    overview:
      'The Gamestegy Cold Sorcerer: an 11 Draconic Sorcerer / 1 Tempest Cleric build built around a cantrip instead of limited high-level slots. Create Water supplies Wet, Ray of Frost is spammed through Twinned and Quickened Spell, and gear such as Necklace of Elemental Augmentation, Potent Robe and Gemini Gloves adds more damage or targets. The guide notes that 12 Sorcerer is a valid alternative if the party already supplies Wet.',
    mechanics: [
      'Wet doubles cold damage. The Tempest Cleric level supplies Create Water, heavy armour and a reaction, while Sorcerer supplies the Charisma-based cantrip damage and metamagic.',
      'Ray of Frost is an attack-roll cantrip, so it can miss and can critically hit. Hold Person/Hold Monster within 3 m creates automatic critical hits, and high-ground/advantage effects improve consistency.',
      'Twinned Spell can target two creatures with Ray of Frost for one sorcery point. Quickened Spell lets you cast it as a bonus action and use the action for another cast; both are limited by sorcery points, not by cantrip slots.',
      'Necklace of Elemental Augmentation adds the spellcasting modifier to elemental cantrip damage, and Draconic Elemental Affinity adds Charisma again. Potent Robe adds Charisma to cantrip damage and supplies temporary HP.',
      'Gemini Gloves makes a single-target cantrip target an additional creature once per short rest. This effectively gives another Ray of Frost target without spending a sorcery point.',
      'The 12 Sorcerer variant trades the Cleric’s water and heavy armour for CON-save proficiency and another feat. Use it only if the party already has a reliable source of Wet.',
    ],
    combos: [
      {
        name: 'Create Water → Twinned Ray of Frost',
        description:
          'Cast Create Water to make the area Wet, then use Twinned Ray of Frost on two affected targets for one sorcery point. Both cold hits benefit from Wet.',
      },
      {
        name: 'Quickened double cantrip',
        description:
          'Cast Quickened Ray of Frost as a bonus action and a normal Ray of Frost with the action. It costs three sorcery points and does not require spell slots.',
      },
      {
        name: 'Hold → critical Ray of Frost',
        description:
          'Use Hold Person or Hold Monster, step within 3 m, and fire Ray of Frost. The hit is a critical hit, and Wet doubles the cold damage.',
      },
      {
        name: 'Haste → three-cast turn',
        description:
          'With Haste active, a Quickened Ray of Frost and the normal action can produce three casts in one turn. The Haste action can cast a spell; the limitation is sorcery points and the one-turn setup.',
      },
    ],
    leveling: [
      lv(1, 'Cleric 1 — Tempest Domain', ['Create or Destroy Water', 'Heavy armour proficiency', 'Wrath of the Storm', 'Guidance / Resistance'], 'Respec into Cleric first for heavy armour and reliable water; Sorcerer remains the final class for item spellcasting.'),
      lv(2, 'Sorcerer 1 — Draconic Bloodline (White)', ['Ray of Frost', 'Fire Bolt', 'Friends', 'Magic Missile', 'Sleep'], 'Draconic Resilience and the cold cantrip chassis.'),
      lv(3, 'Sorcerer 2', ['Sorcery points', 'Metamagic: Twinned Spell', 'Metamagic: Extended Spell', 'Chromatic Orb']),
      lv(4, 'Sorcerer 3', ['Metamagic: Quickened Spell', 'Cloud of Daggers']),
      lv(5, 'Sorcerer 4', ['Feat: +2 CHA', 'Shield', 'Hold Person']),
      lv(6, 'Sorcerer 5', ['Sleet Storm']),
      lv(7, 'Sorcerer 6', ['Elemental Affinity', 'Counterspell', 'Haste']),
      lv(8, 'Sorcerer 7', ['Ice Storm']),
      lv(9, 'Sorcerer 8', ['Feat: Alert (or Dual Wielder)', 'Lightning Bolt / Confusion']),
      lv(10, 'Sorcerer 9', ['Cone of Cold']),
      lv(11, 'Sorcerer 10', ['Metamagic: Heightened Spell', 'Hold Monster']),
      lv(12, 'Sorcerer 11', ['Chain Lightning', 'Globe of Invulnerability']),
    ],
    gear: [
      g('Weapon', 'Mourning Frost', 1, 'Underdark cold-staff components', 'The core cold staff, with cold damage support and a free Ray of Frost.', ['Melf’s First Staff']),
      g('Weapon', 'The Spellsparkler', 1, 'Waukeen’s Rest, rescue the Grand Duke', 'Lightning Charges for additional spell damage; useful while assembling the cold set.', ['Melf’s First Staff']),
      g('Shield', 'Adamantine Shield', 1, 'Adamantine Forge, Underdark', 'Tempest Cleric supplies shield proficiency, and critical-hit immunity is valuable on a caster.', ['Safeguard Shield']),
      g('Amulet', 'Necklace of Elemental Augmentation', 1, 'Act 1 elemental-cantrip loot', 'Adds the spellcasting modifier to Ray of Frost and other elemental cantrips.', ['Pearl of Power Amulet']),
      g('Gloves', 'Winter’s Clutches', 1, 'Act 1 loot', 'Cold spells apply Encrusted with Frost, giving targets disadvantage on Dexterity saves and setting up control.', ['Daredevil Gloves']),
      g('Helmet', 'Coldbrim Hat', 2, 'Act 2 loot / traders', 'Another source of Encrusted with Frost, making Sleet Storm and other Dexterity-save effects more reliable.', ['Fistbreaker Helm']),
      g('Armor', 'Potent Robe', 2, 'Act 2 clothing loot', 'Adds Charisma to cantrip damage and grants temporary HP; the source’s late-game Ray of Frost robe.', ['The Protecty Sparkswall', 'Robe of Exquisite Focus']),
      g('Ring', 'Snowburst Ring', 2, 'Act 2 loot / traders', 'Cold damage creates ice surfaces, adding Prone control around the Ray of Frost plan.', ['Callous Glow Ring']),
      g('Gloves', 'Gemini Gloves', 3, 'Act 3 loot / traders', 'Once per short rest, make a single-target cantrip hit an additional target; ideal for Ray of Frost.', ['Winter’s Clutches', 'Spellmight Gloves']),
      g('Weapon', 'Markoheshkir', 3, 'Ramazith’s Tower', 'Choose Frost of Dark Winter for cold support and extra cold spells, or another favoured element if the party needs it.', ['Rhapsody']),
      g('Helmet', 'Hood of the Weave', 3, 'Act 3 spellcaster loot', '+2 spell save DC for the control half of the build.', ['Coldbrim Hat']),
      g('Armor', 'Robe of the Weave', 3, 'Act 3 spellcaster loot', 'A spell-DC alternative when you are not leaning entirely on Ray of Frost.', ['Potent Robe']),
    ],
    earlyGame: {
      summary:
        'Start with Tempest Cleric for Create Water and heavy armour, then take Sorcerer. Ray of Frost is the default attack from level 2, and Twinned/Quickened metamagic arrives at levels 3–4. The build is functional early because it does not need high-level spell slots to deal cold damage.',
      tips: [
        'Create Water first, then cast Ray of Frost on the Wet target; the order matters.',
        'Twinned Ray of Frost costs one sorcery point, while Quickened costs three; do not assume you can do both every turn.',
        'Use high ground and advantage before relying on Spellmight Gloves or low-hit-chance spells.',
        'Keep heavy armour from Tempest Cleric until you have a better robe; the Cleric dip is not just for water.',
      ],
      powerSpikes: [
        { level: 2, note: 'Draconic Sorcerer: Ray of Frost and cold ancestry.' },
        { level: 3, note: 'Twinned Spell: two targets for one sorcery point.' },
        { level: 4, note: 'Quickened Spell: a bonus-action cantrip.' },
        { level: 5, note: '+2 CHA and Hold Person for crit setups.' },
        { level: 7, note: 'Elemental Affinity, Counterspell and Haste.' },
        { level: 12, note: 'Chain Lightning and Globe of Invulnerability.' },
      ],
    },
    provides: ['Wet setup', 'Control', 'Face', 'Cold damage'],
    wants: ['Hold Person', 'Wet setup', 'Frontline', 'Cold damage dealers'],
    synergyTags: ['sorcerer', 'cleric', 'draconic', 'tempest', 'cha', 'control', 'wet', 'cold', 'ray-of-frost', 'metamagic', 'face', 'spellcaster'],
    resourceFit: {
      hair: { value: 5, ability: 'CHA', why: '17 → 18 CHA sets up 20 at level 5 and directly improves Ray of Frost, spell DC and face checks.' },
      vigour: { value: 0, ability: 'STR', why: 'No Strength scaling; the build is Charisma-based.' },
      mirror: { value: 5, ability: 'CHA', why: 'The source reaches 22+ CHA with ASIs and the Mirror, improving every cold attack and spell.' },
    },
    pros: [
      'Very resource-efficient: the main attack is a cantrip, not a spell slot.',
      'Twinned, Quickened and Gemini effects provide multiple ways to scale one cantrip.',
      'Create Water makes the build self-sufficient for the Wet + cold combo.',
    ],
    cons: [
      'Ray of Frost uses attack rolls and can miss; control and crit setups matter.',
      'The 11/1 version depends on its water setup and the party protecting concentration.',
      'Potent Robe, Gemini Gloves, Necklace of Elemental Augmentation and other pieces are contested by casters and clerics.',
    ],
    sources: [
      { label: 'Gamestegy — Best Cold Sorcerer Build', url: 'https://gamestegy.com/post/bg3/998/cold-sorcerer-build' },
      { label: 'bg3.wiki — Gemini Gloves', url: 'https://bg3.wiki/wiki/Gemini_Gloves' },
      { label: 'bg3.wiki — Potent Robe', url: 'https://bg3.wiki/wiki/Potent_Robe' },
      { label: 'bg3.wiki — Necklace of Elemental Augmentation', url: 'https://bg3.wiki/wiki/Necklace_of_Elemental_Augmentation' },
    ],
  },
]
