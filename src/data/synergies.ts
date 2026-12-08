import type { SynergyRule } from '../types'

/**
 * Pairwise team synergies. `a` and `b` match against Build.synergyTags.
 * Strength: 1 = nice, 2 = strong, 3 = build-around combo.
 *
 * Every rule now carries the exact action cost, prerequisites and limits so
 * the UI can distinguish real mechanics from theorycraft.
 */
export const SYNERGY_RULES: SynergyRule[] = [
  {
    id: 'haste-extra-attack',
    a: 'haste',
    b: 'extra-attack',
    title: 'Haste: full action outside Honour Mode, one attack in Honour Mode',
    description:
      'Haste is still excellent on a martial, but the extra attack rules depend on difficulty. Outside Honour Mode the extra action can be a full Attack action; in Honour Mode it grants only one attack, so do not plan around four or six hasted attacks.',
    strength: 3,
    mechanics:
      'In Honour Mode, additional actions other than Action Surge do not benefit from Extra Attack. A Hastened Fighter 11 attacks 3 times with the normal action and once with the Haste action (4 total), not 6. Outside Honour Mode it is 3 + 3 = 6.',
    actionCost: 'Action to cast Haste; the extra action is granted each turn while Hasted.',
    requirements: [
      'Recipient must have Extra Attack to gain anything beyond one attack outside Honour Mode.',
      'Haste requires concentration and does not stack with Potion of Speed or another Haste.',
      'When Haste ends, the target becomes Lethargic for 1 turn.',
    ],
    sourceUrl: 'https://bg3.wiki/wiki/List_of_sources_of_additional_resources',
  },
  {
    id: 'haste-action-surge',
    a: 'haste',
    b: 'action-surge',
    title: 'Action Surge is the Honour Mode exception',
    description:
      'Action Surge is the one extra-action source that still benefits from Extra Attack in Honour Mode. Haste adds one more attack on top, which is a very different calculation from the pre-Patch 5 “six hasted attacks” assumption.',
    strength: 3,
    mechanics:
      'A Fighter 11 with Haste and Action Surge can make 3 attacks with the normal action + 3 with Action Surge + 1 with the Haste action = 7 attacks in Honour Mode. Outside Honour Mode the Haste action also gets Extra Attack, for 9 total.',
    actionCost:
      'Bonus action for Action Surge (one per short rest) + Action for Haste + the normal Attack action.',
    requirements: [
      'Fighter 2 for Action Surge; Fighter 11 for three attacks per Attack action.',
      'Action Surge works with Extra Attack even in Honour Mode.',
      'Haste still requires concentration and still causes Lethargy when it ends.',
    ],
    sourceUrl: 'https://bg3.wiki/wiki/List_of_sources_of_additional_resources',
  },
  {
    id: 'hold-smite',
    a: 'hold-person',
    b: 'smite',
    title: 'Paralysis → automatic crit smite',
    description:
      'Hold Person on a humanoid gives the Paladin a guaranteed critical hit, but Divine Smite is a reaction and there is only one reaction per turn. The correct play is one large smite on the best attack, not a smite on every swing.',
    strength: 3,
    mechanics:
      'A Paralysed target takes an automatic critical hit from any attack made within 3 m. Divine Smite triggers as a reaction on a melee weapon hit, consumes the chosen spell slot, and can only be used once per turn. Smite damage itself also crits.',
    actionCost: 'Action to cast Hold Person + Attack action + one reaction and spell slot for Divine Smite.',
    requirements: [
      'Target must be humanoid; Hold Person does not work on beasts, undead, fiends, etc.',
      'WIS save negates; the target can repeat the save on later turns.',
      'Attacker must be within 3 m for the automatic critical hit.',
      'One reaction per turn means one Divine Smite per turn.',
    ],
    sourceUrl: 'https://bg3.wiki/wiki/Hold_Person',
  },
  {
    id: 'hold-archer',
    a: 'hold-person',
    b: 'archer',
    title: 'Paralysis → point-blank crit volley',
    description:
      'The archer can step within 3 m and fire at a paralysed target for automatic crits. This is a real combo, but it costs movement and positioning, and the archer must be close enough for the critical-hit rule.',
    strength: 2,
    mechanics:
      'Any attack that hits a Paralysed creature within 3 m is a critical hit. Ranged weapon attacks qualify, so the archer can move into 3 m, fire, then use remaining movement to retreat if possible.',
    actionCost: 'Action to cast Hold Person + movement into 3 m + ranged Attack action.',
    requirements: [
      'Target must be humanoid and fail its WIS save.',
      'The archer must be within 3 m, not at maximum bow range.',
      'Hold Person requires concentration.',
    ],
    sourceUrl: 'https://bg3.wiki/wiki/Hold_Person',
  },
  {
    id: 'wet-lightning',
    a: 'wet',
    b: 'lightning',
    title: 'Wet → lightning',
    description:
      'Create Water is an action, not a bonus action, and it does not require concentration. The druid can soak a group, then the lightning user can exploit the doubled damage.',
    strength: 2,
    mechanics:
      'Create Water creates a water surface in a 4.5 m radius and applies Wet. Wet doubles damage from Cold and Lightning. The water can also be frozen or electrified, so the order of spells matters.',
    actionCost: 'Action to cast Create Water + the lightning spell or arrow attack.',
    requirements: [
      'Create Water: 9 m range, 4.5 m radius, no concentration.',
      'Targets must be Wet when the lightning damage is dealt.',
      'Do not follow with fire if you want the Wet condition to remain.',
    ],
    sourceUrl: 'https://bg3.wiki/wiki/Create_Water',
  },
  {
    id: 'wet-cold',
    a: 'wet',
    b: 'cold',
    title: 'Wet → cold',
    description:
      'The same water setup doubles cold damage. Cold spells can also freeze the water surface, creating an ice surface that knocks enemies prone.',
    strength: 2,
    mechanics:
      'Wet doubles Cold damage. Cold damage on a water surface can create ice, and creatures moving across ice may fall prone. The setup costs an action and no concentration.',
    actionCost: 'Action to cast Create Water + the cold spell.',
    requirements: [
      'Create Water: 9 m range, 4.5 m radius, no concentration.',
      'Targets must be Wet when the cold damage is dealt.',
      'Ice control depends on enemies moving across the frozen surface.',
    ],
    sourceUrl: 'https://bg3.wiki/wiki/Create_Water',
  },
  {
    id: 'bless-martial',
    a: 'bless',
    b: 'martial',
    title: 'Bless the damage dealers',
    description:
      'Bless adds 1d4 to attack rolls and saving throws, not damage. It is still valuable on characters with many attacks, but it consumes the cleric’s concentration.',
    strength: 2,
    mechanics:
      'Bless affects up to 3 creatures and adds 1d4 to their attack rolls and saving throws. It does not add 1d4 to damage rolls. The caster must maintain concentration, so it competes with Spirit Guardians and other concentration spells.',
    actionCost: 'Action to cast Bless before or during combat.',
    requirements: [
      'Up to 3 targets.',
      'Concentration, 10 turns.',
      'Does not stack with another Bless.',
    ],
    sourceUrl: 'https://bg3.wiki/wiki/Bless',
  },
  {
    id: 'aura-spellcaster',
    a: 'aura-of-protection',
    b: 'spellcaster',
    title: 'Aura protects concentration',
    description:
      'Aura of Protection adds the Paladin’s Charisma modifier to nearby allies’ saving throws, including the Constitution saves made to maintain concentration.',
    strength: 3,
    mechanics:
      'Allies within 3 m of the Paladin add the Paladin’s CHA modifier (minimum +1) to all saving throws. The aura disappears if the Paladin is unconscious. It is passive and does not require concentration.',
    actionCost: 'Passive; no action or resource cost.',
    requirements: [
      'Paladin level 6+.',
      'Allies must stay within 3 m of the Paladin.',
      'The Paladin must not be unconscious.',
    ],
    sourceUrl: 'https://bg3.wiki/wiki/Aura_of_Protection',
  },
  {
    id: 'sculpt-frontline',
    a: 'sculpt-spells',
    b: 'frontline',
    title: 'Fireball the melee',
    description:
      'Sculpt Spells only applies to Evocation spells. Chosen allies automatically succeed on the save and take no damage, so the wizard can place Fireball on top of the frontline without friendly fire.',
    strength: 2,
    mechanics:
      'When you cast an Evocation spell, selected allies automatically succeed on their saving throws and take no damage. Enemies in the area still roll saves and take damage normally.',
    actionCost: 'Action to cast the Evocation spell.',
    requirements: [
      'Evocation Wizard level 2+.',
      'The spell must be an Evocation spell; not every wizard spell qualifies.',
      'Allies must be selected for Sculpt Spells when the spell is cast.',
    ],
    sourceUrl: 'https://bg3.wiki/wiki/Sculpt_Spells',
  },
  {
    id: 'stun-control',
    a: 'stunning-strike',
    b: 'control',
    title: 'Stun chains, not automatic crits',
    description:
      'Stunning Strike is a reliable way to remove a priority target’s turn, but it is a Constitution save, not an automatic stun. Stunned targets can be attacked with advantage; they are not automatically critically hit.',
    strength: 2,
    mechanics:
      'On a melee weapon hit, spend 1 Ki to force a CON save. On failure, the target is Stunned until the end of the monk’s next turn: it cannot move or take actions, and attacks against it have advantage. Paralysis, not Stun, is what causes automatic crits.',
    actionCost: '1 Ki on a melee weapon hit + the controller’s normal action.',
    requirements: [
      'Monk level 5+.',
      'Target must fail a Constitution save.',
      'Stun is not Paralysis: no automatic critical hits.',
    ],
    sourceUrl: 'https://bg3.wiki/wiki/Stunning_Strike',
  },
]

export const NON_STACKING_BUFFS = ['Bless', 'Aura of Protection', 'Haste', 'Spirit Guardians']
