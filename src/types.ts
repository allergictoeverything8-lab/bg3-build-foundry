export type Ability = 'STR' | 'DEX' | 'CON' | 'INT' | 'WIS' | 'CHA'

export const ABILITIES: Ability[] = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA']

export const ABILITY_NAMES: Record<Ability, string> = {
  STR: 'Strength',
  DEX: 'Dexterity',
  CON: 'Constitution',
  INT: 'Intelligence',
  WIS: 'Wisdom',
  CHA: 'Charisma',
}

export type Tier = 'S' | 'A' | 'B' | 'C'

export type Role =
  | 'Frontline'
  | 'Tank'
  | 'Melee DPS'
  | 'Ranged DPS'
  | 'Caster DPS'
  | 'Controller'
  | 'Support'
  | 'Healer'
  | 'Face'
  | 'Scout'

export type Act = 1 | 2 | 3

export type ResourceId = 'hair' | 'vigour' | 'mirror'

export interface ClassLevel {
  className: string
  subclass?: string
  levels: number
}

export interface LevelStep {
  level: number
  /** Short label, e.g. "Paladin 2" or "Fighter 1 (Action Surge)". */
  title: string
  picks: string[]
  note?: string
}

export interface GearItem {
  slot: string
  name: string
  act: Act
  /** Where/how to get it. */
  source: string
  note?: string
  /** Alternative items that fill the same role. */
  alternatives?: string[]
  /** If true, the build still functions without it. */
  optional?: boolean
}

export interface PowerSpike {
  level: number
  note: string
}

export interface Combo {
  name: string
  description: string
}

export interface ResourceFit {
  /** 0-5: how much this build wants the resource. */
  value: number
  /** Preferred ability for +1/+2 resources. */
  ability?: Ability
  why: string
}

export interface BuildSource {
  label: string
  url: string
}

export interface DailyStatOverride {
  ability: Ability
  value: number
  source: string
}

export interface Build {
  id: string
  name: string
  tagline: string
  /** True for original theorycraft not lifted from an existing guide. */
  experimental?: boolean
  /** Companion this suits best, if any. */
  companion?: string
  split: string
  classes: ClassLevel[]
  race: string[]
  background?: string
  difficulty: 'Easy' | 'Moderate' | 'Advanced'
  tier: Tier
  /** Overall power 0-100 used for sorting within tiers. */
  power: number
  ratings: {
    damage: number
    survivability: number
    utility: number
    /** How strong before level 5. */
    earlyGame: number
  }
  roles: Role[]
  /** Main stat the build scales with. */
  primaryAbility: Ability
  /** Secondary stat, e.g. DEX for AC or CON for concentration. */
  secondaryAbility?: Ability
  /** Daily set-score effects (e.g. Hill Giant Strength) for projected stat displays. */
  dailyStatOverrides?: DailyStatOverride[]
  /** 15-point-buy spread before racial bonuses. */
  pointBuy: Record<Ability, number>
  /** ASI/feat plan at 4/8/12 in short form. */
  feats: string[]
  damageType: string
  /** One-paragraph overview of how the build plays. */
  overview: string
  /** Explanation of the mechanics that make it strong. */
  mechanics: string[]
  combos: Combo[]
  leveling: LevelStep[]
  gear: GearItem[]
  earlyGame: {
    summary: string
    tips: string[]
    powerSpikes: PowerSpike[]
  }
  /** Party-wide buffs/auras this character can supply. */
  provides: string[]
  /** Mechanics this build wants from teammates. */
  wants: string[]
  /** Tags used to match synergies. */
  synergyTags: string[]
  resourceFit: Record<ResourceId, ResourceFit>
  pros: string[]
  cons: string[]
  sources?: BuildSource[]
}

export interface FiniteResource {
  id: ResourceId
  name: string
  bonus: string
  act: Act
  location: string
  howTo: string[]
  notes: string[]
  /** Abilities this resource can be applied to. */
  allowedAbilities: Ability[]
  /** Flat amount added. */
  amount: number
  missable: boolean
}

export interface SynergyRule {
  id: string
  a: string
  b: string
  title: string
  description: string
  strength: 1 | 2 | 3
  /** Exact in-game interaction, including mode-specific rules. */
  mechanics: string
  /** Action/resource cost to execute the combo. */
  actionCost: string
  /** Conditions that must be true for the combo to work. */
  requirements: string[]
  /** Reference for the underlying rule. */
  sourceUrl?: string
}

export interface EarlyGameTip {
  title: string
  body: string
  icon: string
}

export interface PartyScoreBreakdown {
  /** Top-three damage average, 0–25. */
  offense: number
  /** Average build power, 0–10. */
  power: number
  /** Average early-game rating, 0–10. */
  tempo: number
  /** Controller/control-tag score, 0–15. */
  control: number
  /** Action-economy tags, 0–10. */
  actionEconomy: number
  /** Documented pairwise combos, 0–20. */
  combos: number
  /** Average survivability rating, 0–5. */
  consistency: number
  /** Average utility rating, 0–5. */
  utility: number
  /** Three points per duplicated non-stacking buff group. */
  overlapPenalty: number
}

export interface PartyAnalysis {
  roleCoverage: Record<Role, boolean>
  duplicateBuffs: { buff: string; buildNames: string[] }[]
  synergies: { rule: SynergyRule; builds: [string, string] }[]
  synergyScore: number
  scoreBreakdown: PartyScoreBreakdown
  warnings: string[]
  recommendations: ResourceRecommendation[]
}

export interface PartyOptions {
  /** Use an out-of-combat hireling for lockpicking/pickpocketing/scouting. */
  hirelingScout?: boolean
}

export interface ResourceRecommendation {
  resourceId: ResourceId
  buildId: string | null
  ability: Ability
  score: number
  reason: string
}
export type GimmickKind = 'Elixir' | 'Potion' | 'Arrow' | 'Scroll' | 'Bomb' | 'Item'

export interface Gimmick {
  id: string
  name: string
  kind: GimmickKind
  act: Act
  /** Short effect summary. */
  effect: string
  /** How long it lasts / when it resets. */
  duration: string
  /** Where to get it. */
  source: string
  /** Action/resource cost to use it. */
  actionCost: string
  /** Exact mechanical details and mode-specific limits. */
  mechanics: string
  /** What it does and why it matters. */
  description: string
  /** The min/max trick. */
  minMax: string
  /** Build ids or role names it is best on. */
  bestFor: string[]
  /** Rules that keep the gimmick from being a trap. */
  caveats: string[]
  tags: string[]
}

export interface BuildGimmick {
  gimmickId: string
  note: string
}
