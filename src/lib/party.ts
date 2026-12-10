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

export const REQUIRED_ROLES: { label: string; test: (roles: Role[]) => boolean }[] = [
  { label: 'Frontline / tank', test: (r) => r.includes('Frontline') || r.includes('Tank') },
  { label: 'Healer / support', test: (r) => r.includes('Healer') || r.includes('Support') },
  { label: 'Party face (CHA)', test: (r) => r.includes('Face') },
  {
    label: 'Ranged or spell damage',
    test: (r) => r.includes('Ranged DPS') || r.includes('Caster DPS'),
  },
]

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

  const missing = REQUIRED_ROLES.filter((r) => !r.test(roles)).map((r) => r.label)

  const duplicateBuffs: PartyAnalysis['duplicateBuffs'] = []
  for (const buff of NON_STACKING_BUFFS) {
    const providers = builds.filter((b) => b.provides.includes(buff))
    if (providers.length > 1) {
      duplicateBuffs.push({ buff, buildNames: providers.map((b) => b.name) })
    }
  }

  const synergies = findSynergies(builds)

  const warnings: string[] = []
  if (builds.length < PARTY_SIZE) {
    warnings.push(
      `${PARTY_SIZE - builds.length} slot${builds.length === PARTY_SIZE - 1 ? '' : 's'} still open — add a build from the library.`,
    )
  }
  if (missing.length > 0) {
    warnings.push(`Missing coverage: ${missing.join(', ')}.`)
  }
  if (!scoutCovered) {
    warnings.push(
      'No scouting/lockpicking coverage: use a DEX character with Sleight of Hand (Urchin works), any Bard, or enable the hireling scout option. A Rogue is not required.',
    )
  }
  if (builds.length > 0 && builds.every((b) => !b.roles.includes('Ranged DPS'))) {
    warnings.push('No ranged weapon user: flying enemies and high ledges will be annoying.')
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

  const coverageScore = REQUIRED_ROLES.filter((r) => r.test(roles)).length * 10
  const synergyScoreRaw = synergies.reduce((sum, s) => sum + s.rule.strength, 0)
  const synergyScore = Math.max(
    0,
    Math.min(100, 20 + coverageScore + Math.min(40, synergyScoreRaw * 3) - duplicateBuffs.length * 4),
  )

  const recommendations = (['hair', 'vigour', 'mirror'] as ResourceId[]).map((id) =>
    recommendResource(builds, id),
  )

  return {
    roleCoverage,
    missingRoles: missing as Role[],
    duplicateBuffs,
    synergies,
    synergyScore: builds.length === 0 ? 0 : synergyScore,
    warnings,
    recommendations,
  }
}
