import { ABILITY_NAMES } from '../types'
import type { Ability, Build, ResourceId } from '../types'
import { RESOURCE_BY_ID } from '../data/resources'

export function abilityModifier(score: number): number {
  return Math.floor((score - 10) / 2)
}

export function formatModifier(score: number): string {
  const mod = abilityModifier(score)
  return mod >= 0 ? `+${mod}` : `${mod}`
}

/**
 * Rough projected score before ASI/feats: point buy + the usual +2/+1
 * racial assignment. Used only to make resource breakpoints visible.
 */
export function projectedScore(build: Build, ability: Ability): number {
  let score = build.pointBuy[ability]
  if (ability === build.primaryAbility) score += 2
  else if (ability === build.secondaryAbility) score += 1
  return score
}

export function scoreWithResource(
  build: Build,
  ability: Ability,
  resourceId: ResourceId,
): number {
  const resource = RESOURCE_BY_ID[resourceId]
  if (!resource.allowedAbilities.includes(ability)) return projectedScore(build, ability)
  return projectedScore(build, ability) + resource.amount
}

export function breakpointNote(
  build: Build,
  ability: Ability,
  resourceId: ResourceId,
): string {
  const before = projectedScore(build, ability)
  const after = scoreWithResource(build, ability, resourceId)
  const beforeMod = abilityModifier(before)
  const afterMod = abilityModifier(after)
  const name = ABILITY_NAMES[ability]
  if (afterMod > beforeMod) {
    return `${name}: ${before} → ${after} (${formatModifier(before)} → ${formatModifier(afterMod)})`
  }
  return `${name}: ${before} → ${after} (no new modifier breakpoint)`
}
