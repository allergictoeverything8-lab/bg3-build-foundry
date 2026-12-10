import type { Build } from '../types'

export type ScoutSkill = 'Lockpicking' | 'Pickpocketing' | 'Stealth' | 'Perception'

/**
 * Builds that can cover scouting/lockpicking without a dedicated Rogue.
 * Bards can take Sleight of Hand from their flexible skill list; Urchin
 * characters get Sleight of Hand and Stealth from their background.
 */
export const SCOUT_CAPABLE: Record<string, ScoutSkill[]> = {
  'open-hand-monk': ['Lockpicking', 'Pickpocketing', 'Stealth', 'Perception'],
  'shadow-monk': ['Lockpicking', 'Pickpocketing', 'Stealth', 'Perception'],
  'drunken-master': ['Lockpicking', 'Pickpocketing', 'Stealth', 'Perception'],
  'four-elements-monk': ['Lockpicking', 'Pickpocketing', 'Stealth', 'Perception'],
  'swords-bard': ['Lockpicking', 'Pickpocketing', 'Stealth'],
  bardadin: ['Lockpicking', 'Pickpocketing', 'Stealth'],
  'lore-bard': ['Lockpicking', 'Pickpocketing', 'Stealth'],
  'glamour-bard': ['Lockpicking', 'Pickpocketing', 'Stealth'],
  'gloomstalker-assassin': ['Lockpicking', 'Pickpocketing', 'Stealth', 'Perception'],
  'tank-rogue': ['Lockpicking', 'Pickpocketing', 'Stealth'],
  swashbuckler: ['Lockpicking', 'Pickpocketing', 'Stealth'],
  'rakish-duelist': ['Lockpicking', 'Pickpocketing', 'Stealth'],
  'arcane-trickster': ['Lockpicking', 'Pickpocketing', 'Stealth', 'Perception'],
  'frostbite-trickster': ['Lockpicking', 'Pickpocketing', 'Stealth', 'Perception'],
  'control-martial': ['Lockpicking', 'Pickpocketing', 'Stealth'],
  nightbringer: ['Lockpicking', 'Pickpocketing'],
  'fire-sorlock': ['Lockpicking', 'Pickpocketing'],
  'rivington-rat': ['Lockpicking', 'Pickpocketing', 'Stealth', 'Perception'],
  'shadow-blade-bardadin': ['Lockpicking', 'Pickpocketing', 'Stealth'],
  'double-ambusher': ['Lockpicking', 'Pickpocketing', 'Stealth', 'Perception'],
  rimetender: ['Lockpicking', 'Pickpocketing', 'Stealth', 'Perception'],
  'storm-thief': ['Lockpicking', 'Pickpocketing', 'Stealth', 'Perception'],
}

export function isScoutCapable(buildId: string): boolean {
  return Boolean(SCOUT_CAPABLE[buildId])
}

export function getScoutSkills(buildId: string): ScoutSkill[] {
  return SCOUT_CAPABLE[buildId] ?? []
}

export function buildHasScoutCoverage(build: Build): boolean {
  return isScoutCapable(build.id)
}

export const HIRELING_SCOUT = {
  name: 'The Guild Pickpocket',
  role: 'Pickpocket / lockpick hireling',
  summary:
    'A dedicated thief you can leave at camp or slot into the party for a shopping trip. It is the most action-economy-efficient way to loot Emerald Grove and fund the early game without sacrificing a combat build. This is a separate utility concept, not the Rivington Rat build.',
  setup: [
    'Recruit a hireling from Withers and respec them into Rogue 1 / Trickery Cleric 1 / Thief 11.',
    'Take Urchin or Charlatan for Sleight of Hand and Stealth, then Expertise in Sleight of Hand and Stealth.',
    'Prioritise Dexterity and Charisma. Keep thieves’ tools in the hireling’s inventory and give them the best light armour and lockpicks you find.',
    'At Rogue 11, Reliable Talent makes proficient ability checks roll at least 10, which turns pickpocketing and lockpicking into a reliable routine.',
  ],
  routine: [
    'Send the hireling out alone and enter turn-based mode before approaching a merchant.',
    'Hide outside the NPC’s vision cone, then pickpocket. Opening and closing the pickpocket window is safe while unseen.',
    'Steal small, high-value items, send them to a party member, and sell them back to the same merchant to empty the shop’s inventory and gold.',
    'If the hireling is caught, the rest of the party is usually not dragged into the fight. Resurrect or re-recruit the hireling and try again elsewhere.',
    'Companions and hirelings earn XP and keep pace with the party’s level even while waiting at camp. Add the hireling to the active party when you want to make their level-up choices, then dismiss them back to camp after the shopping trip.',
  ],
  notes: [
    'A hireling cannot pick locks or steal during combat turns for your party; this is an exploration tool, not a combat role.',
    'Lockpicking and pickpocketing still require thieves’ tools and the normal checks; Reliable Talent is what removes most of the variance.',
    'Bards can cover the same skills through their flexible skill list, and an Urchin monk can do it with Dexterity and background proficiencies. A dedicated hireling just does it more efficiently.',
  ],
  sourceUrl: 'https://gamestegy.com/post/bg3/1590/pickpocket-build',
}
