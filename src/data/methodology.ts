import type { BuildSource } from '../types'

export interface GradeCriterion {
  name: string
  weight: number
  description: string
}

export const PARTY_SCORE_MODEL = [
  {
    name: 'Clear speed',
    max: 45,
    description:
      'Top-three average damage (25), average build power (10), and early-game tempo (10). This is the largest block because a fast kill is a valid alternative to a frontline.',
  },
  {
    name: 'Control & action economy',
    max: 25,
    description:
      'Controller/control-tag presence (15) plus Action Surge, Extra Attack, surprise, Haste, smite, metamagic and crit tags (10). Disabling enemies is another way to reduce incoming damage.',
  },
  {
    name: 'Combo setup',
    max: 20,
    description:
      'Documented pairwise synergies at two points per strength, capped at 20. These are the actual setup/payoff rules, not just four characters with similar roles.',
  },
  {
    name: 'Consistency',
    max: 5,
    description:
      'Average survivability. A burst party can score low here without being disqualified; it simply needs to end fights or avoid being focused.',
  },
  {
    name: 'Utility',
    max: 5,
    description:
      'Average utility. Face, healing, scouting and support are useful, but they are not mandatory checklist items.',
  },
  {
    name: 'Buff overlap',
    max: -3,
    description:
      'Three points are subtracted for each duplicated non-stacking buff group. This is a coordination penalty, not a role requirement.',
  },
]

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
    ourGrade: 'S.',
    reasoning:
      'The meta version is Tavern Brawler + Hill/Cloud Giant Strength, not a DEX auto-attacker. The 6/3/3 split takes Thief at 9 and Ki Resonation at 12, and the daily STR elixir turns the build into a genuine damage engine.',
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
    ourGrade: 'A.',
    reasoning:
      'The Tavern Brawler version is a real damage meta, especially with Earth Myrmidon’s Grounded Thunder Strike. It remains below the top damage builds because of form-dependent timing and concentration/resource competition.',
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
    'Consensus top-three, and I agree. Take Warlock 2 first for Agonizing/Repelling Blast; leaving it until 12 delays the engine. The build loses a little for short-rest dependence, but it is the most complete ranged carry.',
  sorcadin:
    'S-tier, with the caveat that its best turns need setup and two good stats. If the party cannot provide Hold Person or another advantage engine, it is closer to A.',
  'gloomstalker-assassin':
    'S for the opening round and A for the rest of the fight. That averages to S because deleting one enemy before it acts is the most valuable thing a party can do on Honour Mode.',
  'swords-bard':
    'The best “glue” character in the game. I grade personal power here and team value in the Party Forge, hence A rather than the S it sometimes receives.',
  'open-hand-monk':
    'S-tier when built correctly. The previous DEX version was not the optimized Open Hand: the meta uses Tavern Brawler, Hill/Cloud Giant Strength and the 6/3/3 split. Ki and short rests are real constraints, but the damage is now genuinely top-tier.',
  'eldritch-knight-archer':
    'A. The Archer is viable and powerful, but the consensus EK meta is the Tavern Brawler Thrower/tank. This build keeps the bow variant for players who want ranged attacks and uses consumable arrows to compensate.',
  'life-cleric':
    'The safest support slot in the game. It is A for power and arguably S for first Honour Mode clear reliability — that distinction is intentional.',
  'moon-druid':
    'A. The Tavern Brawler version is the real damage meta, especially with Earth Myrmidon’s Grounded Thunder Strike. It is still below the top damage builds because of form-dependent timing and concentration/resource competition.',
  'evocation-wizard':
    'B because of the Act 1 fragility, not because of its ceiling. With a druid or cleric setting up Wet, it can play above this grade.',
  'wild-magic-sorcerer':
    'C for min/max, unranked for entertainment. The app will not pretend that uncontrolled randomness is optimisation.',
  'rakish-duelist':
    'Viable and published. The 5/7 Hexblade/Swashbuckler shell is real; the Rogue-first order is what makes it work. It is not a top-meta pick and is no longer labelled as unpublished theorycraft.',
  'twin-reaper':
    'Original theorycraft built around Death Domain’s Reaper and an INT-based wizard chassis. The level 1 is excellent; the question is whether two-target cantrips remain useful after the party’s real engines come online. Death Cleric does not grant heavy armour.',
  lockadin:
    'S because short-rest smite slots and two auras are a complete package. It is not dependent on the old extra-attack interaction; treat it as a durable smite engine that happens to have a Warlock battery.',
  bardadin:
    'A. The published 2 Paladin / 10 Swords Bard Bardadin is a burst/face hybrid with Extra Attack, Magical Secrets and one reaction smite. It is not the 6/6 Aura of Protection variant, and it remains MAD and bonus-action hungry.',
  'giant-barbarian':
    'S. Tavern Brawler + Strength elixirs turns the Giant shell into a genuine meta thrower. The 10/2 version keeps Mighty Impel; 6/4/2 is the bonus-action alternative.',
  'tempest-storm-sorcerer':
    'A. Wet + maximized lightning is one of the best burst combos in the game, but it needs a party member to supply the water and a turn to set up.',
  bladesinger:
    'A. It is one of the best Patch 8 additions because DEX covers weapon attacks while INT covers spells and Bladesong AC. The early game keeps it from S. It is not an INT-to-attack build.',
  'stars-druid':
    'A. Starry Form is flexible enough to cover damage, healing and concentration, and Light Cleric 1 makes the early game safe with Warding Flare and heavy armour. It is a support-grade A, not a raw-damage one.',
  'light-cleric':
    'A. Warding Flare and Radiance of Dawn give a cleric real control and AoE while preserving the class’s support floor. It is the pick when the party already has enough healing.',
  'divination-wizard':
    'A. Portent is the best dice manipulation in the game, but the exact 8/4 shell is a custom optimization rather than a published consensus build. It is marked experimental until the split is validated.',
  'ancients-paladin':
    'A for power and S for first-clear safety. The auras are extraordinary, but the personal damage ceiling is below the top paladin multiclasses.',
  'wild-magic-barbarian':
    'B. The barbarian chassis is strong enough that the chaos table is a bonus rather than a liability. It is still less efficient than a focused Fighter or Rogue multiclass.',
  'lore-bard':
    'B. Early Magical Secrets and Cutting Words are excellent, but the build is a force multiplier rather than a personal-power pick. Its party score will usually be higher than its tier.',
  'shadow-monk':
    'A. The Tavern Brawler/Strength-elixir version is the optimized unarmed setup, but Shadow remains below Open Hand because it needs Darkness and positioning to reach the same consistency.',
  'glamour-bard':
    'B. Temporary HP and bonus-action Command are useful, but the build has very little personal damage and needs the party to supply the kills.',
  'hunter-ranger':
    'B. It is reliable, simple and strong with consumables, but the optimized dip is War Cleric 1, not Barbarian. The Barbarian version is a melee Minsc flavour build, not an archer meta pick.',
  'arcane-archer':
    'B. Strong level 3 arrows and Fighter feats make it useful early, but War Cleric 1 is the better finish. Pure 12 is the simple alternative.',
  'draconic-sorcerer':
    'B. A good, durable pure Sorcerer, but the Sorlock’s short-rest battery is more efficient for a dedicated min/max run.',
  'tank-rogue':
    'B. The dedicated Tank Rogue is a STR/Heavy Armour Master defensive niche, not a DEX/Life build. It is durable and useful, but its damage keeps it out of the general meta.',
  'drunken-master':
    'B. Tavern Brawler and Strength elixirs make it functional, but the subclass remains off-meta. Open Hand and Shadow are stronger uses of the same Ki.',
  'beast-master-ranger':
    'B. The companion is valuable action economy, but published Beast Master builds favor a Cleric dip over Fighter. War Cleric 1 is the optimized version; pure Ranger 12 is the third-feat alternative.',
  swashbuckler:
    'B. A good pure-Rogue package with easy Sneak Attack and free disengages, but it lacks the burst of the multiclass Rogue builds.',
  'trickery-cleric':
    'C for optimisation. It is a fine roleplay and Shadowheart pick, but Life and Light Cleric are stronger in every min/max party.',
  'champion-fighter':
    'B, not C. Pure Champion is viable but not top meta; its best use is often the three-level dip in the Throwzerker. A Tavern Brawler Champion thrower is strong but lacks bonus-action throws.',
  'four-elements-monk':
    'C. Tavern Brawler + Strength elixirs gives it real unarmed damage, but the Ki costs and split priorities keep it off-meta. It is a completeness pick, not an optimization pick.',
  'arcane-trickster':
    'B. This is a utility/control build, not a damage meta pick. Mage Hand flanking and water-bottle Wet setups are real mechanics, and cold scrolls give it a legitimate elemental plan. It is here for variety and to make the party’s cold/lightning damage better.',
  'rivington-rat':
    'A. Corrected to a 12 Eldritch Knight archer after direct feedback; the old Thief/Cleric version was a misinterpretation. This is a clean implementation of the split, with the exact Reddit thread still available to match if a link is supplied.',
  'rat-bat':
    'B. A published Gamestegy build-around with real damage-rider interactions. It is gear- and setup-dependent, so it is not a general meta recommendation, but it is exactly the kind of variety the library should include.',
  'battle-master':
    'A. A strong, simple Fighter with Trip Attack, Precision and Action Surge. It is not as explosive as a Throwzerker, but it is reliable and useful in every fight. Battle Master is also a premium dip for other martial builds.',
  'shadow-blade-bardadin':
    'A. A published variant with enormous psychic burst, but it gives up Magical Secrets, Counterspell and Aura of Protection. The late full build and one-reaction smite limit keep it below the standard Bardadin.',
  'nature-cleric':
    'A. A genuinely useful Nature Cleric: Shillelagh Torch is excellent early, and Spirit Guardians plus Spike Growth gives the build a real control engine. It is a support/control A, not a raw-damage S.',
  'eldritch-charger':
    'A. The two-handed EK is a legitimate published variant with excellent action economy at Fighter 11. The 8-STR setup needs daily Strength elixirs or a permanent STR item; without one, use the natural-STR variant.',
  'double-ambusher':
    'A. A strong dual hand-crossbow build with a better opening round than most ranged options. It lacks the Assassin’s automatic surprise crits, and its second off-hand shot does not arrive until level 12.',
  rimetender:
    'B. Original theorycraft with a real party-safe Ice Storm combo. Mage Hand and Sculpt Spells work, but the exact 8/4 shell is unproven and Ice Storm arrives at level 11.',
  'storm-thief':
    'B. Original theorycraft built around one-point Twinned Ray of Frost, Quickened cantrips and Tempestuous Magic. The metamagic payoff arrives at levels 11–12 and the exact 9/3 split is unproven.',
  'storm-acuity-controller':
    'S for ceiling, with a Viable meta label. The item-triggered Acuity and lightning burst are exceptional, but the build needs contested gear and careful party positioning around electrified water.',
  'abjuration-tank':
    'A. A published defensive build that turns Arcane Ward and damage reflection into a real tank. It is a support/frontline pick rather than a damage meta; Warding Bond and the reflection setup matter.',
  'cold-sorcerer':
    'A. A published, resource-efficient cold caster. Create Water plus Twinned/Quickened Ray of Frost is strong, but the build depends on attack rolls and a few contested cantrip-damage items.',
  'fire-sorlock':
    'S for ceiling, with a Viable meta label. The Hat of Fire Acuity and Scorching Ray engine is exceptional, but the Strange Ox setup and several contested Act 3 items keep it from being a universal recommendation.',
  'frostbite-trickster':
    'A. A genuinely creative Patch 8 Arcane Trickster that uses Mage Hand, Magical Ambush, Portent and Frozen vulnerability. It is more setup-dependent and bug-sensitive than a conventional Rogue.',
  'control-martial':
    'S for control and all-purpose value, with a Viable meta label. The 10/1/1 shell and Acuity/Mystic Scoundrel engine are excellent, but the respec and contested gear make it a specialized draft pick.',
  'radiant-orb-cleric':
    'A. The linked thread is a question, so this is the community-answer 1/2/9 implementation rather than an authored guide. Dragon Starry Form, Storm Sorcerer mobility and Light Cleric orbs form a coherent support build.',
  'thunder-blood-barbarian':
    'B. The DEX path has a real martial-control engine, but the source prose lists one level too many and the normalized 8/1/3 version loses Barbarian 9. The STR 10/2 path is the cleaner implementation.',
  'thunder-blood-barbarian-str':
    'A. The clean STR path from the Thunder Blood guide: Tiger’s Bloodlust, GWM, Aspect of the Tiger and Action Surge. It is a strong control/damage build, but gear and setup dependent.',
  'goomba-stomp':
    'C for optimization, as intended. Hamarhraft plus Step of the Wind is a real guaranteed-damage loop, but it is tedious and the class split comes from a comment because the post does not supply one.',
  bowsinger:
    'A. A published consumable-heavy control archer with Acuity, Mystic Scoundrel and Titanstring. It is powerful but wants many contested items and arrows, so it is not a low-resource pick.',
  nightbringer:
    'A. A video-era crit-fishing Sorlock/Fighter with many attack rolls and Action Surge. The 6/2/4 split is supported by the timestamps/mirror, but the mirrored subclass notes conflict and the build predates Patch 8.',
  'giant-barb-archer':
    'A. A published EIP generalist plan with Elemental Cleaver on a bow, Thief setup and Fighter action economy. The post is a workshop of variants, so only the generalist 6/4/2 is claimed here.',
}

export const METHODOLOGY_LIMITATIONS = [
  'Power scores are an editorial heuristic, not a DPR simulation. Boss HP, hit chance, resistance and fight length change the exact order.',
  'Grades assume Patch 8 mechanics and a four-character party, not solo Honour Mode and not a specific item-duplication bug.',
  'Reddit blocked direct crawling during research. Named Reddit builds are sourced from an accessible post or user-supplied text; if neither is available, I do not invent a replacement shell and call it the original.',
  'Experimental builds are explicitly unproven. Treat their grades as hypotheses and test them before committing a no-reload run.',
  'Party scores are heuristic encounter-clear estimates, not combat simulations. They do not require a tank or healer, and a low consistency score can still be valid for a burst party that ends fights in one or two rounds.',
]
export interface MechanicsAuditNote {
  title: string
  rule: string
  sourceUrl: string
}

/**
 * Rules corrections made after checking the actual game mechanics. These are
 * here so future edits do not reintroduce plausible-sounding but wrong combos.
 */
export const MECHANICS_AUDIT: MechanicsAuditNote[] = [
  {
    title: 'Haste and Extra Attack',
    rule: 'In Honour Mode, additional actions other than Action Surge do not benefit from Extra Attack. Haste grants one extra attack, not a full attack sequence. Outside Honour Mode it is a full extra Attack action.',
    sourceUrl: 'https://bg3.wiki/wiki/List_of_sources_of_additional_resources',
  },
  {
    title: 'Action Surge is the exception',
    rule: 'Action Surge still benefits from Extra Attack in Honour Mode. A Fighter 11 with Haste and Action Surge gets 3 + 3 + 1 attacks in Honour Mode, not 3 + 3 + 3.',
    sourceUrl: 'https://bg3.wiki/wiki/List_of_sources_of_additional_resources',
  },
  {
    title: 'Divine Smite is a reaction',
    rule: 'Divine Smite triggers on a melee weapon hit and consumes a spell slot. There is one reaction per turn, so Extra Attack creates more chances to land it, not multiple smites per turn.',
    sourceUrl: 'https://bg3.wiki/wiki/Divine_Smite_(reaction)',
  },
  {
    title: 'Ranged Flourish does not use thrown melee weapons',
    rule: 'Slashing Flourish (Ranged) requires a ranged weapon. Returning Pike is a melee weapon with the Thrown property, so the old “Flourish the pike” synergy was removed. The flourish also only affects the bard’s own attacks.',
    sourceUrl: 'https://bg3.wiki/wiki/Slashing_Flourish_(Ranged)',
  },
  {
    title: 'Dropping a weapon is not a free throw',
    rule: 'Command: Drop does not give the thrower a free attack. Picking up and re-equipping a dropped weapon costs an action, so the old “return to sender” combo was removed.',
    sourceUrl: 'https://bg3.wiki/wiki/Command:_Drop',
  },
  {
    title: 'Arcane Acuity is duration, not generic damage-built stacks',
    rule: 'Each turn of Arcane Acuity grants +1 to spell attack and save DC, up to 10 turns. Taking damage removes two turns. The Elixir of Battlemage’s Power grants three turns; it does not build Acuity through spell damage. Specific items are exceptions with their own triggers: Gloves of Battlemage’s Power grants Acuity on a weapon attack spell hit, and Hat of Storm Scion’s Power grants it when the wearer deals thunder damage.',
    sourceUrl: 'https://bg3.wiki/wiki/Gloves_of_Battlemage%27s_Power',
  },
  {
    title: 'Tides of Chaos has a defined surge risk',
    rule: 'After use, the next levelled spell has a 50% chance to trigger a Wild Magic Surge instead of the normal 5%. The charge recharges on a short or long rest. There is no DM fiat involved.',
    sourceUrl: 'https://bg3.wiki/wiki/Tides_of_Chaos',
  },
  {
    title: 'Tavern Brawler + Strength elixirs is the unarmed meta',
    rule: 'Tavern Brawler adds the Strength modifier an additional time to unarmed/improvised/Throw attack and damage rolls. Hill Giant Strength sets STR to 21 and Cloud Giant Strength to 27; for a Monk, this is added on top of Dexterity-based unarmed attacks. Without one of those elixirs (or Club of Hill Giant Strength), a dumped-STR Tavern Brawler is a liability.',
    sourceUrl: 'https://bg3.wiki/wiki/Tavern_Brawler',
  },
]
