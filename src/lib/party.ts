import { NON_STACKING_BUFFS, SYNERGY_RULES } from '../data/synergies'
import { RESOURCE_BY_ID } from '../data/resources'
import { isScoutCapable } from '../data/scouting'
import type {
  Ability,
  Build,
  PartyAnalysis,
  PartyOptions,
  ResourceId,
  ResourceRecommendation,
  Role,
} from '../types'

export const PARTY_SIZE = 4

/**
 * Encounter-clear scoring weights. These intentionally do not require a
 * tank, healer, face, or any other predetermined role: a party can win by
 * deleting the encounter before those roles matter.
 */
export const PARTY_SCORE_WEIGHTS = {
  offense: 25,
  power: 10,
  tempo: 10,
  control: 15,
  actionEconomy: 10,
  combos: 20,
  consistency: 5,
  utility: 5,
} as const

const ACTION_ECONOMY_WEIGHTS: Record<string, number> = {
  'action-surge': 2,
  'extra-attack': 1,
  surprise: 2,
  haste: 1,
  smite: 1,
  metamagic: 1,
  crit: 1,
  'mystic-scoundrel': 2,
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))
const round1 = (value: number) => Math.round(value * 10) / 10
const average = (values: number[]) =>
  values.length === 0 ? 0 : values.reduce((sum, value) => sum + value, 0) / values.length

export function resourceScore(build: Build, resourceId: ResourceId): number {
  const fit = build.resourceFit[resourceId]
  if (fit.value <= 0) return 0
  const statBonus =
    resourceId === 'hair' ? build.ratings.earlyGame / 10 : build.ratings.damage / 10
  return fit.value * 10 + statBonus
}

export function rankResourceCandidates(
  builds: Build[],
  resourceId: ResourceId,
): { build: Build; score: number }[] {
  return builds
    .map((build) => ({ build, score: resourceScore(build, resourceId) }))
    .sort((a, b) => b.score - a.score)
}

export function recommendResource(
  builds: Build[],
  resourceId: ResourceId,
): ResourceRecommendation {
  const resource = RESOURCE_BY_ID[resourceId]
  const ranked = rankResourceCandidates(builds, resourceId)
  const top = ranked[0]

  if (!top || top.score <= 0) {
    return {
      resourceId,
      buildId: null,
      ability: 'STR',
      score: 0,
      reason:
        resourceId === 'vigour'
          ? 'No Strength-based character in this party. The Potion of Everlasting Vigour has no good home — leave it for a different run.'
          : `No build in this party can make good use of ${resource.name}.`,
    }
  }

  const fit = top.build.resourceFit[resourceId]
  const ability: Ability =
    fit.ability ??
    (resource.allowedAbilities.includes(top.build.primaryAbility)
      ? top.build.primaryAbility
      : resource.allowedAbilities[0])

  return {
    resourceId,
    buildId: top.build.id,
    ability,
    score: top.score,
    reason: fit.why,
  }
}

export function findSynergies(builds: Build[]): PartyAnalysis['synergies'] {
  const found: PartyAnalysis['synergies'] = []
  const seen = new Set<string>()

  for (const rule of SYNERGY_RULES) {
    for (let i = 0; i < builds.length; i++) {
      for (let j = i + 1; j < builds.length; j++) {
        const first = builds[i]
        const second = builds[j]
        const forward =
          first.synergyTags.includes(rule.a) && second.synergyTags.includes(rule.b)
        const reverse =
          second.synergyTags.includes(rule.a) && first.synergyTags.includes(rule.b)
        if (!forward && !reverse) continue
        const key = `${rule.id}:${[first.id, second.id].sort().join(':')}`
        if (seen.has(key)) continue
        seen.add(key)
        found.push({ rule, builds: [first.id, second.id] })
      }
    }
  }

  return found.sort((a, b) => b.rule.strength - a.rule.strength)
}

function scoreBreakdown(builds: Build[], synergies: PartyAnalysis['synergies']) {
  if (builds.length === 0) {
    return {
      offense: 0,
      power: 0,
      tempo: 0,
      control: 0,
      actionEconomy: 0,
      combos: 0,
      consistency: 0,
      utility: 0,
      overlapPenalty: 0,
    }
  }

  // Three damage dealers plus a buffer/support is a normal efficient shell,
  // so offense uses the top three damage ratings rather than punishing a
  // single low-damage support. A four-damage burst party still maxes it.
  const topDamage = builds
    .map((build) => build.ratings.damage)
    .sort((a, b) => b - a)
    .slice(0, 3)
  const offense =
    clamp((average(topDamage) - 55) / 45, 0, 1) * PARTY_SCORE_WEIGHTS.offense
  const power =
    clamp((average(builds.map((build) => build.power)) - 60) / 40, 0, 1) *
    PARTY_SCORE_WEIGHTS.power
  const tempo =
    clamp((average(builds.map((build) => build.ratings.earlyGame)) - 50) / 50, 0, 1) *
    PARTY_SCORE_WEIGHTS.tempo

  const control = Math.min(
    PARTY_SCORE_WEIGHTS.control,
    builds.reduce(
      (sum, build) =>
        sum +
        (build.roles.includes('Controller') ? 3 : 0) +
        (build.synergyTags.includes('control') ? 1 : 0),
      0,
    ),
  )

  const actionEconomy = Math.min(
    PARTY_SCORE_WEIGHTS.actionEconomy,
    builds.reduce(
      (sum, build) =>
        sum +
        Object.entries(ACTION_ECONOMY_WEIGHTS).reduce(
          (tagSum, [tag, weight]) => tagSum + (build.synergyTags.includes(tag) ? weight : 0),
          0,
        ),
      0,
    ),
  )

  const synergyStrength = synergies.reduce((sum, entry) => sum + entry.rule.strength, 0)
  const combos = Math.min(PARTY_SCORE_WEIGHTS.combos, synergyStrength * 2)
  const consistency =
    (average(builds.map((build) => build.ratings.survivability)) / 100) *
    PARTY_SCORE_WEIGHTS.consistency
  const utility =
    (average(builds.map((build) => build.ratings.utility)) / 100) * PARTY_SCORE_WEIGHTS.utility

  return {
    offense: round1(offense),
    power: round1(power),
    tempo: round1(tempo),
    control: round1(control),
    actionEconomy: round1(actionEconomy),
    combos: round1(combos),
    consistency: round1(consistency),
    utility: round1(utility),
    overlapPenalty: 0,
  }
}

export function analyzeParty(builds: Build[], options: PartyOptions = {}): PartyAnalysis {
  const roles = [...new Set(builds.flatMap((b) => b.roles))]
  const scoutCovered = builds.some((b) => isScoutCapable(b.id)) || Boolean(options.hirelingScout)
  const roleCoverage = {
    Frontline: roles.includes('Frontline'),
    Tank: roles.includes('Tank'),
    'Melee DPS': roles.includes('Melee DPS'),
    'Ranged DPS': roles.includes('Ranged DPS'),
    'Caster DPS': roles.includes('Caster DPS'),
    Controller: roles.includes('Controller'),
    Support: roles.includes('Support'),
    Healer: roles.includes('Healer'),
    Face: roles.includes('Face'),
    Scout: scoutCovered,
  } satisfies Record<Role, boolean>

  const duplicateBuffs: PartyAnalysis['duplicateBuffs'] = []
  for (const buff of NON_STACKING_BUFFS) {
    const providers = builds.filter((b) => b.provides.includes(buff))
    if (providers.length > 1) {
      duplicateBuffs.push({ buff, buildNames: providers.map((b) => b.name) })
    }
  }

  const synergies = findSynergies(builds)
  const breakdown = scoreBreakdown(builds, synergies)
  breakdown.overlapPenalty = round1(duplicateBuffs.length * 3)

  const warnings: string[] = []
  if (builds.length < PARTY_SIZE) {
    warnings.push(
      `${PARTY_SIZE - builds.length} slot${builds.length === PARTY_SIZE - 1 ? '' : 's'} still open — add a build from the library.`,
    )
  }
  if (!scoutCovered) {
    warnings.push(
      'No scouting/lockpicking coverage: use a DEX character with Sleight of Hand (Urchin works), any Bard, or enable the hireling scout option. A Rogue is not required.',
    )
  }
  if (builds.length > 0 && builds.every((b) => !b.roles.includes('Ranged DPS'))) {
    warnings.push('No ranged weapon user: flying enemies and high ledges will be annoying.')
  }
  if (builds.length > 0 && breakdown.consistency < 2.5) {
    warnings.push(
      'Low durability: this party needs to end fights quickly or use consumables/control to avoid being focused.',
    )
  }
  for (const duplicate of duplicateBuffs) {
    if (duplicate.buff === 'Haste' || duplicate.buff === 'Spirit Guardians') {
      warnings.push(
        `${duplicate.buff} is covered by ${duplicate.buildNames.join(' and ')} — coordinate targets instead of overlapping.`,
      )
    } else {
      warnings.push(
        `${duplicate.buff} does not stack with itself. ${duplicate.buildNames.join(' and ')} overlap; let one source cover it.`,
      )
    }
  }

  const rawScore =
    breakdown.offense +
    breakdown.power +
    breakdown.tempo +
    breakdown.control +
    breakdown.actionEconomy +
    breakdown.combos +
    breakdown.consistency +
    breakdown.utility -
    breakdown.overlapPenalty

  const recommendations = (['hair', 'vigour', 'mirror'] as ResourceId[]).map((id) =>
    recommendResource(builds, id),
  )

  return {
    roleCoverage,
    duplicateBuffs,
    synergies,
    synergyScore: builds.length === 0 ? 0 : Math.round(clamp(rawScore, 0, 100)),
    scoreBreakdown: breakdown,
    warnings,
    recommendations,
  }
}
