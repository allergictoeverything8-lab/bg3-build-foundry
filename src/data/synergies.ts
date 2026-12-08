import type { SynergyRule } from '../types'

/**
 * Pairwise team synergies. `a` and `b` match against Build.synergyTags.
 * Strength: 1 = nice, 2 = strong, 3 = build-around combo.
 */
export const SYNERGY_RULES: SynergyRule[] = [
  {
    id: 'command-drop-throw',
    a: 'command-drop',
    b: 'throw',
    title: 'Disarm → return to sender',
    description:
      'Command: Drop makes an enemy drop its weapon at its feet. A Tavern Brawler thrower picks it up and hurls it straight back — a disarm, a damage roll and a stealthy “returning weapon” all at once.',
    strength: 3,
  },
  {
    id: 'flourish-throw',
    a: 'ranged-flourish',
    b: 'throw',
    title: 'Flourish the pike',
    description:
      'Thrown weapons count as ranged weapon attacks, so a Swords Bard’s Ranged Slashing Flourish applies to the thrower’s Returning Pike. Two targets, one bonus action, no ammunition management.',
    strength: 3,
  },
  {
    id: 'haste-extra-attack',
    a: 'haste',
    b: 'extra-attack',
    title: 'The extra action goes to work',
    description:
      'Haste is at its best on a character with Extra Attack: the extra action is another full attack sequence, not one swing. Keep the Haste caster’s concentration protected.',
    strength: 3,
  },
  {
    id: 'hold-smite',
    a: 'hold-person',
    b: 'smite',
    title: 'Paralysis → automatic crit smites',
    description:
      'Paralysed targets take automatic critical hits from melee attacks. A Paladin/Sorcadin holding level 2-3 smite slots can delete a humanoid boss in a single turn once Hold Person lands.',
    strength: 3,
  },
  {
    id: 'hold-archer',
    a: 'hold-person',
    b: 'archer',
    title: 'Crit setup for the backline',
    description:
      'Paralysis also causes automatic crits from ranged attacks inside 3 m. The archer can step up for one volley, then retreat behind the frontline.',
    strength: 2,
  },
  {
    id: 'wet-lightning',
    a: 'wet',
    b: 'lightning',
    title: 'Wet → lightning',
    description:
      'Create Water applies Wet, which doubles lightning damage and makes the target easier to electrify. One bonus action from the druid turns the archer’s lightning arrows into a burst tool.',
    strength: 2,
  },
  {
    id: 'wet-cold',
    a: 'wet',
    b: 'cold',
    title: 'Wet → cold',
    description:
      'Wet also doubles cold damage and enables freeze setups. The druid’s water plus the wizard’s cold spells provides reliable control even when raw damage will not break a target.',
    strength: 2,
  },
  {
    id: 'bless-martial',
    a: 'bless',
    b: 'martial',
    title: 'Bless the damage dealers',
    description:
      'Bless adds 1d4 to attacks and saves for three allies. The cleric can concentrate on it while the martial core makes the extra attacks — cast it before the fight when possible.',
    strength: 2,
  },
  {
    id: 'aura-spellcaster',
    a: 'aura-of-protection',
    b: 'spellcaster',
    title: 'Aura protects concentration',
    description:
      'Aura of Protection adds the Paladin’s Charisma modifier to nearby allies’ saving throws. That is a large boost to concentration checks and to saves against boss control effects.',
    strength: 3,
  },
  {
    id: 'sculpt-frontline',
    a: 'sculpt-spells',
    b: 'frontline',
    title: 'Fireball the melee',
    description:
      'Evocation’s Sculpt Spells lets allies automatically succeed on the save and take no damage. The frontline can hold enemies inside the wizard’s AoE without friendly-fire micromanagement.',
    strength: 2,
  },
  {
    id: 'stun-control',
    a: 'stunning-strike',
    b: 'control',
    title: 'Stun chains',
    description:
      'The monk can stun a priority target while the controller locks down the rest of the room. Together they buy the party a full round of free attacks.',
    strength: 2,
  },
  {
    id: 'summons-haste',
    a: 'summons',
    b: 'haste',
    title: 'More bodies, more actions',
    description:
      'Summons and wild-shape bodies soak attacks, block chokepoints and trigger on-kill effects. Haste on the real damage dealer ensures the extra action economy turns into kills.',
    strength: 1,
  },
]

export const NON_STACKING_BUFFS = ['Bless', 'Aura of Protection', 'Haste', 'Spirit Guardians']
