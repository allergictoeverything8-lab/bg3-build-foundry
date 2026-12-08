import type { BuildGimmick, Gimmick } from '../types'

export const GIMMICKS: Gimmick[] = [
  {
    id: 'elixir-hill-giant-strength',
    name: 'Elixir of Hill Giant Strength',
    kind: 'Elixir',
    act: 1,
    effect: 'Sets Strength to 21 until your next long rest.',
    duration: 'Until long rest',
    source: 'Alchemists, traders and crafting recipes in Act 1 onward.',
    description:
      'The classic min/max elixir. A character can dump Strength to 8 and still attack with 21 Strength every day. It is especially powerful with weapons that add Strength to damage.',
    minMax:
      'Put 8 STR on a Titanstring Bow archer, then drink this before combat: +5 damage per arrow without spending a single point on STR. A Tavern Brawler thrower also loves the 21.',
    bestFor: ['gloomstalker-assassin', 'eldritch-knight-archer', 'hunter-ranger', 'arcane-archer', 'beast-master-ranger', 'throwzerker'],
    caveats: [
      'It sets Strength to 21; it does not add +21.',
      'Drinking another elixir replaces this effect.',
      'The effect ends on a long rest, so drink it after resting.',
    ],
    tags: ['strength', 'elixir', 'titanstring', 'tavern-brawler'],
  },
  {
    id: 'elixir-cloud-giant-strength',
    name: 'Elixir of Cloud Giant Strength',
    kind: 'Elixir',
    act: 3,
    effect: 'Sets Strength to 27 until your next long rest.',
    duration: 'Until long rest',
    source: 'Act 3 alchemists and high-tier traders.',
    description:
      'The late-game upgrade to Hill Giant Strength. The +8 modifier is the largest Strength breakpoint in normal play and turns any STR-scaling build into a different damage class.',
    minMax:
      'Give it to the Tavern Brawler thrower or the STR-dumped Titanstring archer. With Tavern Brawler, the extra modifier is applied to both attack and damage in a way no +2 ASI can match.',
    bestFor: ['throwzerker', 'giant-barbarian', 'lockadin', 'sorcadin', 'champion-fighter'],
    caveats: [
      'Only one elixir can be active per character.',
      'Do not use it on someone whose Strength is already 27.',
      'It is a long-rest consumable, so stockpile it for boss days.',
    ],
    tags: ['strength', 'elixir', 'tavern-brawler', 'titanstring'],
  },
  {
    id: 'elixir-bloodlust',
    name: 'Elixir of Bloodlust',
    kind: 'Elixir',
    act: 1,
    effect: 'On reducing an enemy to 0 HP, gain temporary HP and an extra action.',
    duration: 'Until long rest',
    source: 'Alchemists and crafting recipes in Act 1 onward.',
    description:
      'An action-economy elixir. The first kill each turn can snowball into another kill, which is why it is strongest on characters with many attacks.',
    minMax:
      'Use it on the monk, thrower or archer that will secure the first kill. The extra action can start a chain that clears an encounter before enemies act again.',
    bestFor: ['throwzerker', 'open-hand-monk', 'shadow-monk', 'drunken-master', 'four-elements-monk', 'swashbuckler'],
    caveats: [
      'The extra action triggers on kills; it is weaker against a single high-HP boss.',
      'Only one elixir can be active per character.',
      'The extra action is lost if you do not secure the kill.',
    ],
    tags: ['action-economy', 'elixir', 'martial'],
  },
  {
    id: 'elixir-peerless-focus',
    name: 'Elixir of Peerless Focus',
    kind: 'Elixir',
    act: 1,
    effect: 'Advantage on Concentration saves and against being Charmed; magic cannot put you to sleep.',
    duration: 'Until long rest',
    source: 'Alchemists, traders and crafting recipes.',
    description:
      'The concentration caster’s elixir. It does not add damage directly, but it keeps Haste, Hypnotic Pattern, Spirit Guardians and other fight-winning spells active through chip damage.',
    minMax:
      'Give it to the character holding the party’s most important concentration spell. A maintained Haste is worth more than a small damage elixir.',
    bestFor: ['sorlock', 'swords-bard', 'lore-bard', 'glamour-bard', 'life-cleric', 'light-cleric', 'moon-druid', 'stars-druid', 'evocation-wizard', 'divination-wizard', 'bladesinger'],
    caveats: [
      'Only one elixir can be active per character.',
      'It does not prevent all concentration loss; avoid taking hits that force high-DC checks when possible.',
      'If the build has no concentration spell worth protecting, choose another elixir.',
    ],
    tags: ['concentration', 'elixir', 'caster'],
  },
  {
    id: 'elixir-battlemage-power',
    name: 'Elixir of Battlemage’s Power',
    kind: 'Elixir',
    act: 2,
    effect: 'Gain Arcane Acuity for several turns, improving spell attack and save DC as you damage enemies.',
    duration: 'Short combat duration; refreshes on long rest',
    source: 'Alchemists and traders in Acts 2–3.',
    description:
      'A spell-damage elixir for characters that can stack Arcane Acuity quickly. It is best on multi-hit spellcasters who can build stacks before the important save-or-suck spell.',
    minMax:
      'Cast a multi-hit spell to build Acuity, then land the control spell. It is especially strong on Eldritch Blast and Magic Missile users.',
    bestFor: ['sorlock', 'tempest-storm-sorcerer', 'draconic-sorcerer', 'evocation-wizard', 'divination-wizard', 'twin-reaper'],
    caveats: [
      'Only one elixir can be active per character.',
      'The short duration means timing matters; do not drink it at the start of a long dungeon crawl.',
      'If the build is not casting spells, it is wasted.',
    ],
    tags: ['spell-dc', 'elixir', 'caster'],
  },
  {
    id: 'elixir-viciousness',
    name: 'Elixir of Viciousness',
    kind: 'Elixir',
    act: 1,
    effect: 'Your weapon attacks crit on a roll of 19 or 20.',
    duration: 'Until long rest',
    source: 'Alchemists and traders.',
    description:
      'A crit-fishing elixir for characters with many attack rolls. It is especially good when combined with effects that trigger on critical hits.',
    minMax:
      'Use it on the character with the most attacks, not the one with the biggest single hit. More attack rolls means more crits.',
    bestFor: ['swashbuckler', 'open-hand-monk', 'shadow-monk', 'drunken-master', 'rakish-duelist'],
    caveats: [
      'Only one elixir can be active per character.',
      'It does not affect spells that are not weapon attacks.',
      'The value drops if you already have an expanded crit range.',
    ],
    tags: ['crit', 'elixir', 'martial'],
  },
  {
    id: 'elixir-heroism',
    name: 'Elixir of Heroism',
    kind: 'Elixir',
    act: 1,
    effect: 'Gain temporary hit points and the effect of Bless until your next long rest.',
    duration: 'Until long rest',
    source: 'Alchemists and traders.',
    description:
      'A defensive elixir that also frees the cleric from casting Bless on you. It is a strong choice for a character who needs to survive the opening round.',
    minMax:
      'Give it to a frontline character who is not already receiving Bless. You save a party member’s concentration and gain temporary HP at the same time.',
    bestFor: ['tank-rogue', 'ancients-paladin', 'light-cleric', 'life-cleric', 'champion-fighter'],
    caveats: [
      'Only one elixir can be active per character.',
      'If a cleric is already casting Bless on the same target, the buff is redundant.',
      'It is defensive, not a damage boost.',
    ],
    tags: ['defense', 'elixir', 'bless'],
  },
  {
    id: 'potion-speed',
    name: 'Potion of Speed',
    kind: 'Potion',
    act: 1,
    effect: 'Gain Haste for 3 turns, then become Lethargic for 1 turn.',
    duration: '3 turns, then 1 turn of Lethargy',
    source: 'Traders, chests and enemy loot.',
    description:
      'A no-concentration Haste that can be used by any character. It is one of the strongest consumables in the game because it grants an extra action immediately.',
    minMax:
      'Drink it on the damage dealer for a boss turn. Because it is a potion, it can be used alongside an elixir, but it does not stack with the Haste spell.',
    bestFor: ['throwzerker', 'sorcadin', 'gloomstalker-assassin', 'open-hand-monk', 'sorlock'],
    caveats: [
      'Lethargy prevents actions, bonus actions and reactions for one turn when the effect ends.',
      'Do not drink it if the character is already Hasted.',
      'Save it for the turn that matters; 3 turns is short.',
    ],
    tags: ['haste', 'potion', 'action-economy'],
  },
  {
    id: 'potion-flying',
    name: 'Potion of Flying',
    kind: 'Potion',
    act: 1,
    effect: 'Gain the ability to fly for several turns.',
    duration: 'Several turns',
    source: 'Traders and chests.',
    description:
      'Mobility in a bottle. It lets a melee character ignore terrain and reach backline targets, and it lets an archer take a position no one else can reach.',
    minMax:
      'Use it to bypass a boss arena’s terrain or to put a thrower directly on top of a priority target. It also prevents opportunity attacks while airborne.',
    bestFor: ['throwzerker', 'giant-barbarian', 'open-hand-monk', 'shadow-monk'],
    caveats: [
      'Flying is not teleportation; you still need a path and movement.',
      'Some enemies can knock you down or punish clustered movement.',
      'It is a potion, so it can be used alongside an elixir.',
    ],
    tags: ['mobility', 'potion'],
  },
  {
    id: 'potion-invisibility',
    name: 'Potion of Invisibility',
    kind: 'Potion',
    act: 1,
    effect: 'Become Invisible until you attack or cast a spell.',
    duration: 'Until you break it or it expires',
    source: 'Traders, alchemists and enemy loot.',
    description:
      'A scouting and setup tool. It lets you position for a surprise round, escape a bad fight or set up a critical opening attack.',
    minMax:
      'Use it on the Gloomstalker/Assassin before combat to guarantee a better opening position, or on a squishy caster to escape focus.',
    bestFor: ['gloomstalker-assassin', 'shadow-monk', 'swashbuckler', 'tank-rogue'],
    caveats: [
      'Attacking or casting breaks the effect.',
      'It is not a substitute for the party’s stealth plan.',
      'It is a potion, so it can be used alongside an elixir.',
    ],
    tags: ['stealth', 'potion', 'surprise'],
  },
  {
    id: 'potion-throw-healing',
    name: 'Throwable healing potions',
    kind: 'Potion',
    act: 1,
    effect: 'Throw a healing potion to heal a small cluster of allies.',
    duration: 'Instant',
    source: 'Alchemists, traders and enemy loot.',
    description:
      'Healing potions can be thrown, which turns them into a ranged, area heal. They are one of the best early-game answers to a party that is grouped up and low on HP.',
    minMax:
      'Keep a few on the character with high Strength or a good throwing position. A bonus-action heal from the cleric is usually better, but a thrown potion can save two characters at once.',
    bestFor: ['throwzerker', 'tank-rogue', 'life-cleric', 'champion-fighter'],
    caveats: [
      'Throwing uses the same action economy as any other throw.',
      'Do not throw your last potion if the healer is already safe.',
      'The area is small; cluster the party deliberately.',
    ],
    tags: ['healing', 'potion', 'action-economy'],
  },
  {
    id: 'arrow-many-targets',
    name: 'Arrow of Many Targets',
    kind: 'Arrow',
    act: 1,
    effect: 'Hits multiple targets in an area with a single arrow.',
    duration: 'Single use',
    source: 'Traders, crafters and enemy loot.',
    description:
      'A consumable that turns one attack roll into several. It is strongest on characters with many attacks and on surprise rounds where every target is vulnerable.',
    minMax:
      'Open a surprise round with a multi-target arrow, then use Horde Breaker or Action Surge to repeat the effect. It is one of the best early consumables in the game.',
    bestFor: ['gloomstalker-assassin', 'eldritch-knight-archer', 'hunter-ranger', 'arcane-archer', 'beast-master-ranger'],
    caveats: [
      'Arrows are consumable and can be expensive to replace.',
      'Friendly positioning matters; do not cluster allies if the enemy can exploit it.',
      'Save the best arrows for fights with multiple priority targets.',
    ],
    tags: ['arrow', 'multi-target', 'ranged'],
  },
  {
    id: 'arrow-slaying',
    name: 'Arrow of Slaying',
    kind: 'Arrow',
    act: 1,
    effect: 'Deals heavy bonus damage to a specific creature type.',
    duration: 'Single use',
    source: 'Traders, crafters and enemy loot.',
    description:
      'A boss-killing consumable when the creature type matches. It is especially valuable against humanoids, undead and other common late-game enemy types.',
    minMax:
      'Give it to the character with the highest attack bonus so the arrow is not wasted, and use it on the turn when the boss is already controlled.',
    bestFor: ['gloomstalker-assassin', 'eldritch-knight-archer', 'hunter-ranger', 'arcane-archer', 'beast-master-ranger'],
    caveats: [
      'The bonus depends on creature type.',
      'Arrows are single-use; do not hoard them for a fight that never comes.',
      'A missed shot wastes the arrow.',
    ],
    tags: ['arrow', 'boss', 'ranged'],
  },
  {
    id: 'smokepowder-bomb',
    name: 'Smokepowder Bomb',
    kind: 'Bomb',
    act: 1,
    effect: 'A thrown bomb that deals heavy physical damage in an area.',
    duration: 'Single use',
    source: 'Traders, chests and enemy supplies.',
    description:
      'One of the strongest early-game consumables. It does not care about your class, spell slots or build, which makes it a perfect Act 1 equalizer.',
    minMax:
      'Use it on a grouped enemy pull before your build comes online. A single bomb can trivialize an early fight that would otherwise cost potions and HP.',
    bestFor: ['throwzerker', 'giant-barbarian', 'champion-fighter', 'tank-rogue'],
    caveats: [
      'Friendly fire is real; check the blast area.',
      'Throwing it may require line of sight and a clear arc.',
      'Save it for grouped enemies or a dangerous early boss.',
    ],
    tags: ['bomb', 'early-game', 'aoe'],
  },
  {
    id: 'scroll-counterspell',
    name: 'Scroll of Counterspell',
    kind: 'Scroll',
    act: 1,
    effect: 'Lets any character cast Counterspell as a reaction.',
    duration: 'Single use',
    source: 'Scribes, traders and enemy spellcasters.',
    description:
      'A reaction that stops an enemy spell. It is valuable on characters who otherwise have no answer to enemy casters.',
    minMax:
      'Give it to a Fighter, Rogue or other non-caster who has a reaction available. You get a second Counterspell without spending a spell slot.',
    bestFor: ['eldritch-knight-archer', 'tank-rogue', 'champion-fighter', 'swords-bard'],
    caveats: [
      'Scrolls are single-use.',
      'You still need to identify the enemy spell and have a reaction available.',
      'A dedicated caster may prefer to use their own Counterspell.',
    ],
    tags: ['scroll', 'counterspell', 'reaction'],
  },
  {
    id: 'scroll-haste',
    name: 'Scroll of Haste',
    kind: 'Scroll',
    act: 1,
    effect: 'Lets any character cast Haste using a scroll.',
    duration: 'Concentration, up to 10 turns',
    source: 'Scribes and traders.',
    description:
      'A way to give Haste to a party without a dedicated caster, or to preserve spell slots on the character who normally casts it.',
    minMax:
      'Use it on a boss turn when the caster cannot afford the slot. The recipient gets an extra action, and the scroll user can concentrate while the real caster does something else.',
    bestFor: ['champion-fighter', 'eldritch-knight-archer', 'swords-bard', 'lockadin'],
    caveats: [
      'It requires concentration and can be broken by damage.',
      'Scrolls are single-use.',
      'It does not stack with Potion of Speed or another Haste effect.',
    ],
    tags: ['scroll', 'haste', 'concentration'],
  },
  {
    id: 'titanstring-bow',
    name: 'Titanstring Bow + STR elixir',
    kind: 'Item',
    act: 1,
    effect: 'Adds your Strength modifier to ranged weapon damage.',
    duration: 'While equipped',
    source: 'Brem, Zhentarim Hideout, Act 1.',
    description:
      'The most famous STR-dump gimmick in the game. The bow uses Strength for damage, not attack rolls, so an Elixir of Hill Giant Strength turns 8 STR into +5 damage per arrow.',
    minMax:
      'Leave STR at 8, take Titanstring Bow, and drink Hill Giant Strength (or Cloud Giant Strength later). You get the damage of a STR build without paying any point-buy cost.',
    bestFor: ['gloomstalker-assassin', 'eldritch-knight-archer', 'hunter-ranger', 'arcane-archer', 'beast-master-ranger'],
    caveats: [
      'The bow adds STR to damage, but attack rolls still use Dexterity.',
      'If your STR is already high, the elixir is less valuable.',
      'Cloud Giant Strength is better, but Hill Giant Strength is available much earlier.',
    ],
    tags: ['titanstring', 'strength', 'item', 'archer'],
  },
]

export const GIMMICK_BY_ID: Record<string, Gimmick> = Object.fromEntries(
  GIMMICKS.map((gimmick) => [gimmick.id, gimmick]),
)

export const GIMMICK_RULES = [
  {
    title: 'Only one elixir per character',
    body: 'Drinking a new elixir replaces the old one. The loadouts below assign one primary elixir per character; do not stack Hill Giant Strength and Bloodlust on the same person.',
  },
  {
    title: 'Potions are a separate slot',
    body: 'Potions such as Speed, Flying and Invisibility are not elixirs. They can be used alongside your daily elixir, which is why Potion of Speed is such a powerful min/max tool.',
  },
  {
    title: 'Drink after the last long rest',
    body: 'Most elixirs last until long rest. Drink them after resting, not before, and do not waste a Cloud Giant Strength on a day of shopping and dialogue.',
  },
  {
    title: 'Consumables are part of the build',
    body: 'Arrows, bombs, scrolls and potions are not a backup plan. On Tactician and Honour Mode, using them early is often the difference between a clean Act 1 and a reload.',
  },
]

/**
 * Recommended consumable loadouts. The first entry is the primary pick and
 * should be the build's only elixir; later entries should be potions, arrows,
 * scrolls or items that do not conflict with the one-elixir rule.
 */
export const BUILD_GIMMICKS: Record<string, BuildGimmick[]> = {
  throwzerker: [
    { gimmickId: 'elixir-cloud-giant-strength', note: '27 STR is the biggest Tavern Brawler breakpoint in the game.' },
    { gimmickId: 'potion-speed', note: 'A no-concentration extra action for a boss turn.' },
  ],
  sorlock: [
    { gimmickId: 'elixir-peerless-focus', note: 'Protect Twinned Haste or Hypnotic Pattern.' },
    { gimmickId: 'elixir-battlemage-power', note: 'Alternative when you are casting multi-hit spells before a control spell.' },
  ],
  sorcadin: [
    { gimmickId: 'elixir-cloud-giant-strength', note: 'Turns a two-handed smite build into a STR carry.' },
    { gimmickId: 'potion-speed', note: 'Extra action for a crit-smite turn.' },
  ],
  'gloomstalker-assassin': [
    { gimmickId: 'titanstring-bow', note: '8 STR + Hill Giant Strength is +5 damage per arrow.' },
    { gimmickId: 'elixir-hill-giant-strength', note: 'The daily elixir that makes the Titanstring gimmick work.' },
    { gimmickId: 'arrow-many-targets', note: 'Open the surprise round with a multi-target volley.' },
  ],
  'swords-bard': [
    { gimmickId: 'elixir-peerless-focus', note: 'Protect Haste or Hypnotic Pattern.' },
    { gimmickId: 'scroll-counterspell', note: 'An extra reaction before Magical Secrets comes online.' },
  ],
  'open-hand-monk': [
    { gimmickId: 'elixir-bloodlust', note: 'A kill becomes another action and another Flurry.' },
    { gimmickId: 'potion-speed', note: 'Extra action for a stun-and-burst turn.' },
  ],
  'eldritch-knight-archer': [
    { gimmickId: 'titanstring-bow', note: 'Dump STR and let the elixir supply the modifier.' },
    { gimmickId: 'elixir-hill-giant-strength', note: '+5 damage per arrow with the bow.' },
    { gimmickId: 'arrow-many-targets', note: 'Three attacks and a multi-target arrow clear packs.' },
  ],
  'life-cleric': [
    { gimmickId: 'elixir-peerless-focus', note: 'Protect Bless or Spirit Guardians.' },
    { gimmickId: 'potion-throw-healing', note: 'A backup AoE heal when the party is clustered.' },
  ],
  'moon-druid': [
    { gimmickId: 'elixir-peerless-focus', note: 'Protect Spike Growth, Sleet Storm or another control spell.' },
  ],
  'evocation-wizard': [
    { gimmickId: 'elixir-battlemage-power', note: 'Build Acuity before the control spell.' },
    { gimmickId: 'elixir-peerless-focus', note: 'Alternative for long concentration fights.' },
  ],
  'wild-magic-sorcerer': [
    { gimmickId: 'elixir-peerless-focus', note: 'Protect the concentration spell the surge did not ruin.' },
  ],
  'rakish-duelist': [
    { gimmickId: 'elixir-bloodlust', note: 'A kill becomes another action for the duelist.' },
    { gimmickId: 'elixir-viciousness', note: 'Alternative for crit-focused isolated attacks.' },
  ],
  'twin-reaper': [
    { gimmickId: 'elixir-battlemage-power', note: 'Build Acuity, then force the important save.' },
    { gimmickId: 'elixir-peerless-focus', note: 'Alternative for concentration control.' },
  ],
  lockadin: [
    { gimmickId: 'elixir-cloud-giant-strength', note: '27 STR for the greatsword smite turns.' },
    { gimmickId: 'potion-speed', note: 'Extra action for a boss burst.' },
  ],
  bardadin: [
    { gimmickId: 'elixir-cloud-giant-strength', note: 'A STR-carry version of the Bardadin.' },
    { gimmickId: 'potion-speed', note: 'Extra action for flourish + smite turns.' },
  ],
  'giant-barbarian': [
    { gimmickId: 'elixir-cloud-giant-strength', note: 'The largest possible Tavern Brawler modifier.' },
    { gimmickId: 'potion-flying', note: 'Reach backline targets and ignore terrain.' },
  ],
  'tempest-storm-sorcerer': [
    { gimmickId: 'elixir-battlemage-power', note: 'Build Acuity before the maximized lightning spell.' },
    { gimmickId: 'elixir-peerless-focus', note: 'Alternative when protecting Haste.' },
  ],
  bladesinger: [
    { gimmickId: 'elixir-peerless-focus', note: 'Protect Haste or another concentration spell.' },
    { gimmickId: 'elixir-battlemage-power', note: 'Alternative for spell-heavy fights.' },
  ],
  'stars-druid': [
    { gimmickId: 'elixir-peerless-focus', note: 'Stack with Dragon form for very reliable concentration.' },
  ],
  'light-cleric': [
    { gimmickId: 'elixir-peerless-focus', note: 'Protect Spirit Guardians or Bless.' },
  ],
  'divination-wizard': [
    { gimmickId: 'elixir-peerless-focus', note: 'Protect the control spell you just forced with Portent.' },
    { gimmickId: 'elixir-battlemage-power', note: 'Alternative for spell-save setup.' },
  ],
  'ancients-paladin': [
    { gimmickId: 'elixir-heroism', note: 'Temporary HP and Bless without spending the cleric’s concentration.' },
    { gimmickId: 'potion-speed', note: 'Extra action for a smite turn.' },
  ],
  'wild-magic-barbarian': [
    { gimmickId: 'elixir-bloodlust', note: 'A kill becomes another action for the two-handed weapon.' },
    { gimmickId: 'elixir-cloud-giant-strength', note: 'Alternative for raw STR damage.' },
  ],
  'lore-bard': [
    { gimmickId: 'elixir-peerless-focus', note: 'Protect Haste, Hypnotic Pattern or another control spell.' },
  ],
  'shadow-monk': [
    { gimmickId: 'elixir-bloodlust', note: 'A kill becomes another action and Flurry.' },
    { gimmickId: 'potion-invisibility', note: 'Set up the perfect shadow/surprise position.' },
  ],
  'glamour-bard': [
    { gimmickId: 'elixir-peerless-focus', note: 'Protect the party’s concentration spell.' },
  ],
  'hunter-ranger': [
    { gimmickId: 'titanstring-bow', note: 'Dump STR and let the elixir supply the damage modifier.' },
    { gimmickId: 'elixir-hill-giant-strength', note: '+5 damage per arrow.' },
    { gimmickId: 'arrow-many-targets', note: 'Horde Breaker and multi-target arrows clear packs.' },
  ],
  'arcane-archer': [
    { gimmickId: 'titanstring-bow', note: 'STR elixir turns dumped STR into per-arrow damage.' },
    { gimmickId: 'elixir-hill-giant-strength', note: 'The daily STR elixir for the bow.' },
    { gimmickId: 'arrow-many-targets', note: 'Use with the best Arcane Arrow turns.' },
  ],
  'draconic-sorcerer': [
    { gimmickId: 'elixir-peerless-focus', note: 'Protect Twinned Haste.' },
  ],
  'tank-rogue': [
    { gimmickId: 'elixir-heroism', note: 'Temporary HP and Bless on a character who holds the line.' },
    { gimmickId: 'potion-throw-healing', note: 'Use bonus-action mobility to rescue clustered allies.' },
  ],
  'drunken-master': [
    { gimmickId: 'elixir-bloodlust', note: 'A kill becomes another action and Flurry.' },
    { gimmickId: 'potion-speed', note: 'Extra action for a hit-and-run burst.' },
  ],
  'beast-master-ranger': [
    { gimmickId: 'titanstring-bow', note: 'Dump STR and let the elixir supply the modifier.' },
    { gimmickId: 'elixir-hill-giant-strength', note: '+5 damage per arrow.' },
    { gimmickId: 'arrow-many-targets', note: 'Arrows plus the companion create extra attack rolls.' },
  ],
  swashbuckler: [
    { gimmickId: 'elixir-bloodlust', note: 'A kill becomes another action for isolated-target attacks.' },
    { gimmickId: 'elixir-viciousness', note: 'Alternative for a crit-focused duel.' },
  ],
  'trickery-cleric': [
    { gimmickId: 'elixir-peerless-focus', note: 'Protect Spirit Guardians or another concentration spell.' },
  ],
  'champion-fighter': [
    { gimmickId: 'elixir-cloud-giant-strength', note: '27 STR for a simple two-handed crit build.' },
    { gimmickId: 'potion-speed', note: 'Extra action for an Action Surge turn.' },
  ],
  'four-elements-monk': [
    { gimmickId: 'elixir-bloodlust', note: 'A kill becomes another action and Flurry.' },
  ],
}

export function getBuildGimmicks(buildId: string): BuildGimmick[] {
  return BUILD_GIMMICKS[buildId] ?? []
}
export interface ResolvedBuildGimmick extends BuildGimmick {
  gimmick: Gimmick
  slot: string
}

export function getGimmickLoadout(buildId: string): ResolvedBuildGimmick[] {
  let elixirSeen = false
  return getBuildGimmicks(buildId).map((entry) => {
    const gimmick = GIMMICK_BY_ID[entry.gimmickId]
    let slot = gimmick.kind as string
    if (gimmick.kind === 'Elixir') {
      slot = elixirSeen ? 'Alternative elixir' : 'Primary elixir'
      elixirSeen = true
    }
    return { ...entry, gimmick, slot }
  })
}
