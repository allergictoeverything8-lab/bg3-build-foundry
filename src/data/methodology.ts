import type { BuildSource } from '../types'

export interface GradeCriterion {
  name: string
  weight: number
  description: string
}

/**
 * This is the rubric behind the letter grades. It is deliberately not a
 * copy of any single tier list: I weighted the things that matter when
 * one player runs the whole party through a full playthrough.
 */
export const GRADE_CRITERIA: GradeCriterion[] = [
  {
    name: 'Full-run damage',
    weight: 30,
    description:
      'Sustained damage and burst across all three acts, not just a level 12 training-dummy number. A build that only comes online at 11 loses points here.',
  },
  {
    name: 'Party contribution',
    weight: 25,
    description:
      'Auras, control, healing, skill coverage, and whether the other three characters get better when this one is in the party.',
  },
  {
    name: 'Early game (levels 1–4)',
    weight: 20,
    description:
      'How much the build carries before its level 5–6 engine exists. This matters most on Tactician and Honour Mode, where Act 1 ends runs.',
  },
  {
    name: 'Survivability & consistency',
    weight: 15,
    description:
      'AC, HP, saves, concentration protection, and whether a bad surprise or failed save ends the run. Variance is penalised.',
  },
  {
    name: 'Resource independence',
    weight: 10,
    description:
      'Whether the build works without one specific legendary, without all three finite stat boosts, and without fighting teammates for the same items.',
  },
]

export const GRADE_THRESHOLDS = [
  { tier: 'S', range: '92–100', note: 'Build-around power; the party should draft around it.' },
  { tier: 'A', range: '82–91', note: 'Excellent and reliable; never a wasted slot.' },
  { tier: 'B', range: '72–81', note: 'Strong, but with a weak phase, resource conflict, or consistency issue.' },
  { tier: 'C', range: 'Below 72', note: 'Playable or fun, but not an efficient min/max choice.' },
]

export interface ConsensusSource extends BuildSource {
  whatItAdds: string
}

/**
 * Sources used as input, not as authorities to copy. They disagree with
 * each other; the app's grades are my synthesis.
 */
export const CONSENSUS_SOURCES: ConsensusSource[] = [
  {
    label: 'Gamestegy — build database & tier list',
    url: 'https://gamestegy.com/bg3/builds',
    whatItAdds:
      'Detailed 1–12 progressions and itemisation. Useful for structure; its tier list sometimes ranks around patch-specific interactions, so I re-graded for a full 1–12 run.',
  },
  {
    label: 'PC Gamer — Patch 8 multiclass guide',
    url: 'https://www.pcgamer.com/baldurs-gate-3-multiclass-builds/',
    whatItAdds:
      'Good baseline for how Extra Attack and class features interact after Patch 8.',
  },
  {
    label: 'Hack the Minotaur — Honour Mode rankings',
    url: 'https://hacktheminotaur.com/baldurs-gate-3/bg3-best-builds-for-honor-mode-ranked/',
    whatItAdds:
      'Honour Mode party context: Swords Bard, Life Cleric, Moon Druid and Open Hand Monk all rank highly here. I value that, but weight personal power more heavily.',
  },
  {
    label: 'Switchblade Gaming — multiclass builds',
    url: 'https://www.switchbladegaming.com/baldurs-gate-3/best-multiclass-builds/',
    whatItAdds:
      'Useful level-split comparisons for Sorcadin, Gloomstalker Assassin and Sorlock.',
  },
  {
    label: 'AlcastHQ — Patch 8 build/subclass tier lists',
    url: 'https://alcasthq.com/bg3-patch8-subclass-tier-list/',
    whatItAdds:
      'Patch 8 subclass evaluations, especially the new subclasses that need testing rather than inherited pre-patch rankings.',
  },
  {
    label: 'Steam Community — full-party Honour Mode guides',
    url: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3151174681',
    whatItAdds:
      'A crucial correction to “best build” lists: they often ignore that four characters must share one item pool. The resource-independence criterion comes directly from this failure mode.',
  },
  {
    label: 'bg3.wiki — mechanics, items and permanent bonuses',
    url: 'https://bg3.wiki/wiki/Permanent_bonuses',
    whatItAdds:
      'Rules verification. In particular, the Necromancy of Thay is not a +1 ability-score item, so it is excluded from the allocator.',
  },
  {
    label: 'r/BG3Builds and Steam forum discussion',
    url: 'https://www.reddit.com/r/BG3Builds/',
    whatItAdds:
      'Community testing and counterexamples. Reddit blocked direct crawling in this environment, so I used indexed discussion snippets and cross-posted community guides, then checked claims against the wiki and in-game mechanics.',
  },
]

export interface DivergenceNote {
  buildId: string
  consensus: string
  ourGrade: string
  reasoning: string
}

export const DIVERGENCE_NOTES: DivergenceNote[] = [
  {
    buildId: 'sorcadin',
    consensus: 'Often ranked #1 overall in multiclass tier lists.',
    ourGrade: 'S, but #3 behind Throwzerker and Sorlock.',
    reasoning:
      'The burst is real, but it is MAD (STR + CHA), short-rest dependent, and competes with the party for the same permanent stat boosts. In a full-party context those costs matter.',
  },
  {
    buildId: 'swords-bard',
    consensus: 'Frequently S-tier in Honour Mode party guides.',
    ourGrade: 'A.',
    reasoning:
      'It is the best generalist in the game and can absolutely anchor a safe party. It gets A rather than S because its personal damage ceiling is below the four S picks; its S-tier value appears when you credit the whole party, which my separate party score already does.',
  },
  {
    buildId: 'open-hand-monk',
    consensus: 'Regularly called one of the safest Honour Mode damage dealers.',
    ourGrade: 'A.',
    reasoning:
      'Stunning Strike is excellent, but the build is Ki-hungry and loses value in fights where the monk cannot reach the priority target. It also needs short rests that other builds may not want.',
  },
  {
    buildId: 'life-cleric',
    consensus: 'A staple of “easiest Honour Mode party” guides.',
    ourGrade: 'A, not S.',
    reasoning:
      'Bless and heavy-armour healing are enormously valuable, but the cleric does not personally carry a run. Its party contribution is scored separately in the Party Forge, so S is reserved for stronger individual engines.',
  },
  {
    buildId: 'moon-druid',
    consensus: 'Often S-tier for the early game and for no-reload runs.',
    ourGrade: 'B.',
    reasoning:
      'At level 2, Wild Shape is arguably the best feature in the game. Over 12 levels, though, STR/DEX items and permanent stat boosts do not improve wild-shape attacks, which is a major min/max cost.',
  },
  {
    buildId: 'wild-magic-sorcerer',
    consensus: 'Beloved, chaotic, and occasionally ranked high for fun.',
    ourGrade: 'C for optimisation.',
    reasoning:
      'A min/max framework should penalise uncontrolled variance. The chassis is fine; the surge table is the problem. Play it for joy, not for a no-reload clear.',
  },
]

export const BUILD_VERDICTS: Record<string, string> = {
  throwzerker:
    'Consensus #1 in several current lists, and I agree. It converts the party’s cheapest resources (Tavern Brawler, Returning Pike, STR boosts) into the most reliable full-run damage.',
  sorlock:
    'Consensus top-three, and I agree. It loses a little for short-rest dependence and mid-game timing, but it is the most complete ranged carry.',
  sorcadin:
    'S-tier, with the caveat that its best turns need setup and two good stats. If the party cannot provide Hold Person or another advantage engine, it is closer to A.',
  'gloomstalker-assassin':
    'S for the opening round and A for the rest of the fight. That averages to S because deleting one enemy before it acts is the most valuable thing a party can do on Honour Mode.',
  'swords-bard':
    'The best “glue” character in the game. I grade personal power here and team value in the Party Forge, hence A rather than the S it sometimes receives.',
  'open-hand-monk':
    'A high-floor, low-gear-cost damage dealer. It drops below S because Ki and short rests are real constraints across a full adventuring day.',
  'eldritch-knight-archer':
    'Not flashy, but Fighter feats plus three attacks at 11 is a legitimate A. It also makes the rest of the party easier to draft because it asks for so little.',
  'life-cleric':
    'The safest support slot in the game. It is A for power and arguably S for first Honour Mode clear reliability — that distinction is intentional.',
  'moon-druid':
    'B over a full run, S at level 2. A perfect example of why early-game and full-run power are separate numbers in this app.',
  'evocation-wizard':
    'B because of the Act 1 fragility, not because of its ceiling. With a druid or cleric setting up Wet, it can play above this grade.',
  'wild-magic-sorcerer':
    'C for min/max, unranked for entertainment. The app will not pretend that uncontrolled randomness is optimisation.',
  'rakish-duelist':
    'Original theorycraft, not a netdeck. Hexblade supplies CHA weapon attacks and Extra Attack; Swashbuckler supplies an isolated Sneak Attack that does not require advantage. It needs table testing before I would call it proven.',
  'twin-reaper':
    'Original theorycraft built around Death Domain’s Reaper and an INT-based wizard chassis. The level 1 is excellent; the question is whether two-target cantrips remain useful after the party’s real engines come online.',
}

export const METHODOLOGY_LIMITATIONS = [
  'Power scores are an editorial heuristic, not a DPR simulation. Boss HP, hit chance, resistance and fight length change the exact order.',
  'Grades assume Patch 8 mechanics and a four-character party, not solo Honour Mode and not a specific item-duplication bug.',
  'Reddit blocked direct crawling during research. I used indexed community discussion, cross-posted Steam guides, the wiki and other build sites, and I flag where my conclusion differs from them.',
  'Experimental builds are explicitly unproven. Treat their grades as hypotheses and test them before committing a no-reload run.',
]
