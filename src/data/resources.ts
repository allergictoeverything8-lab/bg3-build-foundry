import type { EarlyGameTip, FiniteResource } from '../types'

/**
 * The three permanent, party-wide ability boosts. These are the resources
 * that create real min/max tension: one decision, one character, whole
 * playthrough. (The Necromancy of Thay is NOT included on purpose — it
 * improves Wisdom saving throws, not the Wisdom score.)
 */
export const FINITE_RESOURCES: FiniteResource[] = [
  {
    id: 'hair',
    name: "Auntie Ethel's Hair",
    bonus: '+1 to one ability score',
    act: 1,
    location: 'Riverside Teahouse / Sunlit Wetlands (Act 1)',
    howTo: [
      'Accept her offer to remove the parasite at the Riverside Teahouse, or',
      'During Save Mayrina, let Ethel leave with Mayrina instead of killing her.',
    ],
    notes: [
      'Only one per playthrough, and it must be used from the inventory by the character who will keep it.',
      'Best used to turn an odd score into an even one (17 → 18 is a free +1 modifier).',
      'Because it arrives around level 4-5, it is strongest on whoever carries the early game.',
    ],
    allowedAbilities: ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'],
    amount: 1,
    missable: true,
  },
  {
    id: 'vigour',
    name: 'Potion of Everlasting Vigour',
    bonus: '+2 Strength',
    act: 2,
    location: 'Araj Oblodra, Moonrise Towers (Act 2)',
    howTo: [
      'Reach Moonrise Towers in Act 2 and find Araj Oblodra, the drow alchemist.',
      'Bring Astarion, then let him bite her (or persuade him to do it) to receive the Potion.',
    ],
    notes: [
      'Missable if Astarion is not recruited, refuses, or Araj is killed before the request.',
      'Worthless on a party with no Strength-based character — do not force it onto a caster.',
      'Throw-based and Great Weapon Master builds convert this into the most damage.',
      'Stacks with Hag’s Hair: a 17 STR thrower can reach 20 before the late game.',
    ],
    allowedAbilities: ['STR'],
    amount: 2,
    missable: true,
  },
  {
    id: 'mirror',
    name: 'Mirror of Loss',
    bonus: '+2 to one ability score (+1 Charisma on a successful prayer)',
    act: 3,
    location: 'House of Grief, Lower City (Act 3)',
    howTo: [
      'Complete the House of Grief questline and interact with the Mirror of Loss.',
      'Offer a memory, then pass the follow-up Religion checks to keep the bonus.',
    ],
    notes: [
      'Arrives too late to help the early game, so it is best spent on a main stat or an odd CON/DEX.',
      'The +1 Charisma rider makes it attractive on a party face even if their main stat is already even.',
      'If a character’s stat line is already capped by items, hand it to the next-best damage dealer.',
    ],
    allowedAbilities: ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'],
    amount: 2,
    missable: true,
  },
]

export const RESOURCE_BY_ID = Object.fromEntries(
  FINITE_RESOURCES.map((r) => [r.id, r]),
) as Record<FiniteResource['id'], FiniteResource>

export interface ActInfo {
  act: 1 | 2 | 3
  name: string
  levels: string
  summary: string
  unlocks: string[]
}

export const ACT_TIMELINE: ActInfo[] = [
  {
    act: 1,
    name: 'Act 1 — Wilderness, Underdark & Grymforge',
    levels: 'Levels 1–5',
    summary:
      'The hardest part of a min/max run. Builds are missing key feats, Extra Attack and level 3 spells, so positioning and consumables carry the party.',
    unlocks: [
      'Level 4: first feat or ASI — Tavern Brawler, Sharpshooter, Great Weapon Master come online.',
      'Level 5: Extra Attack and level 3 spells — most martial builds “switch on” here.',
      'Auntie Ethel’s Hair is the only permanent ability boost available in Act 1.',
      'Key Act 1 gear: Returning Pike, Titanstring Bow, Blood of Lathander, Phalar Aluve, Mourning Frost.',
    ],
  },
  {
    act: 2,
    name: 'Act 2 — Shadow-Cursed Lands & Moonrise',
    levels: 'Levels 5–9',
    summary:
      'Builds gain their subclass capstones and level 6 spells. Party coordination (wet, reverb, hold-person setups) starts deleting priority targets.',
    unlocks: [
      'Level 6: Extra Attack for Swords Bards / Bladesingers, level 3 spells for half-casters.',
      'Level 7-8: second ASI or feat; multiclass pivots begin.',
      'Act 2 gear: Yuan-Ti Scale Mail, Cloak of Protection, Risky Ring, Luminous/Reverb setups.',
      'Potion of Everlasting Vigour comes from Araj Oblodra in Moonrise Towers (Astarion required).',
      'This is where control + burst combos become reliable enough for Honour Mode.',
    ],
  },
  {
    act: 3,
    name: 'Act 3 — Rivington & Baldur’s Gate',
    levels: 'Levels 9–12',
    summary:
      'Final feats, level 6 spells and legendary gear. The Mirror of Loss is the last permanent stat decision of the run.',
    unlocks: [
      'Level 11: Fighter/Ranger/Barbarian third attack; Monk and caster capstones.',
      'Level 12: final feat — Alert, Lucky, or a last +2 ASI.',
      'Mirror of Loss (+2 any ability) is available in the House of Grief.',
      'Legendary gear: Markoheshkir, Nyrulna, Balduran’s Giantslayer, Helldusk Armour.',
    ],
  },
]

export const EARLY_GAME_TIPS: EarlyGameTip[] = [
  {
    title: 'Levels 1–4 are a different game',
    body: 'Most min/max builds are missing their engine before level 5. Play the early game as a party of generic adventurers: use the environment, surprise rounds and consumables instead of relying on your build.',
    icon: 'Sprout',
  },
  {
    title: 'High ground wins fights',
    body: 'Ranged attacks from high ground get +2 to hit, while attacking upward suffers -2. Before every fight, move your archers and casters onto a ledge or roof. Shove enemies off the same ledges for fall damage.',
    icon: 'Mountain',
  },
  {
    title: 'Spend consumables early',
    body: 'Scrolls, elemental arrows and elixirs are common enough to replace, and they are strongest when you have no build online. Use Arrows of Many Targets and Fireball scrolls on the early boss rooms instead of hoarding them.',
    icon: 'FlaskConical',
  },
  {
    title: 'Surprise and focus fire',
    body: 'Stealth one character into position, start with your biggest control or burst, then focus the same target until it drops. Action economy beats raw stats: a dead enemy deals zero damage.',
    icon: 'Crosshair',
  },
  {
    title: 'Rest whenever you need resources',
    body: 'Most quests do not have hidden timers. Use partial and full rests freely to refresh spell slots, Ki, Rage and superiority dice. Camp supplies are for spending.',
    icon: 'Tent',
  },
  {
    title: 'Let the face talk',
    body: 'Dialogue checks use the character who clicks the option. Keep your highest-Charisma character in the active party and select them before important conversations; swap back to the scout for locks and traps.',
    icon: 'MessagesSquare',
  },
  {
    title: 'Respec at the first real wall',
    body: 'Withers respecs a character for 100 gold. A common min/max pattern is to open with a temporary ranged or control setup, then respec into the intended build once the level 5-6 power spike is close.',
    icon: 'RefreshCw',
  },
]
