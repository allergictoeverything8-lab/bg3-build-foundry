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
    actionCost: 'Bonus action to drink.',
    mechanics:
      'Sets STR to 21 (not +21). Lasts until long rest and is replaced by any other elixir. Attack/damage rolls use the new modifier; Titanstring damage uses it even though attack rolls use DEX.',
    description:
      'The classic min/max elixir. A character can dump Strength to 8 and still attack with 21 Strength every day. It is especially powerful with weapons that add Strength to damage.',
    minMax:
      'Put 8 STR on a Titanstring Bow archer, then drink this before combat: +5 damage per arrow without spending a single point on STR. A Tavern Brawler thrower also loves the 21.',
    bestFor: ['throwzerker', 'giant-barbarian', 'open-hand-monk', 'shadow-monk', 'drunken-master', 'four-elements-monk', 'gloomstalker-assassin', 'eldritch-knight-archer', 'hunter-ranger', 'arcane-archer', 'beast-master-ranger'],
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
    actionCost: 'Bonus action to drink.',
    mechanics:
      'Sets STR to 27 (not +27). Lasts until long rest and is replaced by any other elixir. The +8 modifier is applied to attack/damage rolls that use Strength, including Tavern Brawler throws and Titanstring damage.',
    description:
      'The late-game upgrade to Hill Giant Strength. The +8 modifier is the largest Strength breakpoint in normal play and turns any STR-scaling build into a different damage class.',
    minMax:
      'Give it to the Tavern Brawler thrower or the STR-dumped Titanstring archer. With Tavern Brawler, the extra modifier is applied to both attack and damage in a way no +2 ASI can match.',
    bestFor: ['throwzerker', 'giant-barbarian', 'open-hand-monk', 'shadow-monk', 'drunken-master', 'four-elements-monk', 'lockadin', 'sorcadin', 'champion-fighter'],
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
    actionCost: 'Bonus action to drink.',
    mechanics:
      'Once per turn when you kill a hostile creature: gain 5 temporary HP and an extra action. Non-lethal KOs do not trigger it. In Honour Mode the extra action does not benefit from Extra Attack; it does not grant an extra bonus action either.',
    description:
      'An action-economy elixir. The first kill each turn can snowball into another kill, which is why it is strongest on characters with many attacks.',
    minMax:
      'Use it on the monk, thrower or archer that will secure the first kill. The extra action can start a chain that clears an encounter before enemies act again.',
    bestFor: ['throwzerker', 'swashbuckler'],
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
    actionCost: 'Bonus action to drink.',
    mechanics:
      'Advantage on Concentration saves and saves against being Charmed; magic cannot put you to sleep. Lasts until long rest and is replaced by any other elixir.',
    description:
      'The concentration caster’s elixir. It does not add damage directly, but it keeps Haste, Hypnotic Pattern, Spirit Guardians and other fight-winning spells active through chip damage.',
    minMax:
      'Give it to the character holding the party’s most important concentration spell. A maintained Haste is worth more than a small damage elixir.',
    bestFor: ['sorlock', 'swords-bard', 'lore-bard', 'glamour-bard', 'life-cleric', 'light-cleric', 'moon-druid', 'stars-druid', 'evocation-wizard', 'divination-wizard', 'bladesinger', 'storm-acuity-controller', 'abjuration-tank', 'cold-sorcerer'],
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
    effect: 'Gain 3 turns of Arcane Acuity (+1 spell attack and save DC per turn remaining).',
    duration: '3 turns; taking damage reduces the duration by 2 turns',
    source: 'Alchemists and traders in Acts 2–3.',
    actionCost: 'Bonus action to drink.',
    mechanics:
      'Each turn of Arcane Acuity grants +1 to spell attack rolls and spell save DC, up to 10 turns. Taking damage removes 2 turns of duration. The elixir guarantees at least 3 turns and is replaced by any other elixir. It does not build additional Acuity from spell damage.',
    description:
      'A spell-damage elixir that gives a large early boost to spell attack and save DC. It is strongest when the caster can avoid damage and spend the duration on the spells that matter.',
    minMax:
      'Drink it before the important fight, then avoid damage to preserve the duration. Use your highest-DC control spell while the bonus is at its peak, rather than spending the first turn building stacks.',
    bestFor: ['sorlock', 'tempest-storm-sorcerer', 'draconic-sorcerer', 'evocation-wizard', 'divination-wizard', 'twin-reaper', 'storm-acuity-controller', 'cold-sorcerer'],
    caveats: [
      'Only one elixir can be active per character.',
      'Taking damage reduces the duration by 2 turns.',
      'Do not drink it at the start of a long dungeon crawl; save it for the fight where spell DC matters.',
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
    actionCost: 'Bonus action to drink.',
    mechanics:
      'Weapon attack rolls crit on 19 or 20. Does not affect spells that are not weapon attacks. Lasts until long rest and is replaced by any other elixir.',
    description:
      'A crit-fishing elixir for characters with many attack rolls. It is especially good when combined with effects that trigger on critical hits.',
    minMax:
      'Use it on the character with the most attacks, not the one with the biggest single hit. More attack rolls means more crits.',
    bestFor: ['swashbuckler', 'rakish-duelist'],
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
    actionCost: 'Bonus action to drink.',
    mechanics:
      'Gain 10 temporary HP and the effect of Bless. This is the same Bless buff as the spell and does not stack with another Bless. Lasts until long rest and is replaced by any other elixir.',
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
    actionCost: 'Bonus action to drink.',
    mechanics:
      'Gain Haste for 3 turns, then Lethargy for 1 turn (no actions, bonus actions or reactions). No concentration; does not stack with the Haste spell or another Haste. In Honour Mode the extra action grants only one attack, not a full Extra Attack sequence.',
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
    effect: 'Gain Flight for 10 turns.',
    duration: '10 turns',
    source: 'Traders and chests.',
    actionCost: 'Bonus action to drink.',
    mechanics:
      'Grants Flight for 10 turns. Fly uses movement, up to 18 m per turn. It is not teleportation and does not grant Disengage, so leaving an enemy’s reach can still provoke an opportunity attack.',
    description:
      'Mobility in a bottle. It lets a melee character ignore terrain and reach backline targets, and it lets an archer take a position no one else can reach.',
    minMax:
      'Use it to bypass a boss arena’s terrain or to put a thrower directly on top of a priority target. It does not make you immune to opportunity attacks.',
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
    effect: 'Become Invisible for up to 10 turns; most actions break it.',
    duration: '10 turns, or until broken',
    source: 'Traders, alchemists and enemy loot.',
    actionCost: 'Bonus action to drink, or Action to throw (18 m range, 1 m radius).',
    mechanics:
      'Invisible for 10 turns. Ends early if you attack, cast a spell, interact with an object, take an action or bonus action, or are damaged. It is primarily a scouting/setup tool, not a free attack buff.',
    description:
      'A scouting and setup tool. It lets you position for a surprise round, escape a bad fight or set up a critical opening attack.',
    minMax:
      'Use it on the Gloomstalker/Assassin before combat to improve your opening position, or on a squishy caster to escape focus.',
    bestFor: ['gloomstalker-assassin', 'shadow-monk', 'swashbuckler', 'tank-rogue'],
    caveats: [
      'Attacking, casting, interacting with an object, taking an action or bonus action, or being damaged ends the effect.',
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
    actionCost: 'Normal throw action and range.',
    mechanics:
      'Throwing a healing potion creates a healing area where it lands, so it can heal multiple nearby creatures without a spell slot. The throw uses the normal throw action and can be affected by line of sight.',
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
    effect: 'Primary target takes full damage; up to 3 secondary targets take half.',
    duration: 'Single use',
    source: 'Traders, crafters and enemy loot.',
    actionCost: 'Ranged weapon attack; consumes the arrow.',
    mechanics:
      'Primary target takes normal weapon damage; up to three other targets within 18 m take half of the damage source (weapon + enchantment + ability modifier). It is not three full extra attacks.',
    description:
      'A consumable that turns one attack roll into several. It is strongest on characters with many attacks and on surprise rounds where every target is vulnerable.',
    minMax:
      'Open a surprise round with a multi-target arrow, then use Horde Breaker or Action Surge to repeat the effect. It is one of the best early consumables in the game.',
    bestFor: ['gloomstalker-assassin', 'eldritch-knight-archer', 'rivington-rat', 'hunter-ranger', 'arcane-archer', 'beast-master-ranger'],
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
    effect: 'Doubles weapon damage against the listed creature type.',
    duration: 'Single use',
    source: 'Traders, crafters and enemy loot.',
    actionCost: 'Ranged weapon attack; consumes the arrow.',
    mechanics:
      'Doubles weapon damage against the listed creature type, with no saving throw and no extra damage roll. Other creature types take normal damage.',
    description:
      'A boss-killing consumable when the creature type matches. It is especially valuable against humanoids, undead and other common late-game enemy types.',
    minMax:
      'Give it to the character with the highest attack bonus so the arrow is not wasted, and use it on the turn when the boss is already controlled.',
    bestFor: ['gloomstalker-assassin', 'eldritch-knight-archer', 'rivington-rat', 'hunter-ranger', 'arcane-archer', 'beast-master-ranger'],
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
    effect: '3d4+9 Force damage in an area (DEX save halves).',
    duration: 'Single use',
    source: 'Traders, chests and enemy supplies.',
    actionCost: 'Action to throw.',
    mechanics:
      'Deals 3d4+9 Force damage in an area; a Dexterity save halves the damage. It affects allies as well as enemies, so check the blast area and line of sight before throwing.',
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
    actionCost: 'Reaction when a creature casts a spell; consumes the scroll.',
    mechanics:
      'Casts Counterspell at the scroll’s fixed level; you cannot upcast it. It can be used by any class, but the scroll is consumed on use.',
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
    actionCost: 'Action to cast Haste from the scroll.',
    mechanics:
      'Same Haste as the spell: concentration, 10 turns, then Lethargy. In Honour Mode the extra action grants only one attack; outside it can be a full Attack action. Does not stack with Potion of Speed or another Haste.',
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
    actionCost: 'Passive while equipped.',
    mechanics:
      'Adds your current Strength modifier to damage with ranged weapon attacks made with this bow. Attack rolls still use Dexterity; the damage modifier uses the actual STR score, including a set-score elixir.',
    description:
      'The most famous STR-dump gimmick in the game. The bow uses Strength for damage, not attack rolls, so an Elixir of Hill Giant Strength turns 8 STR into +5 damage per arrow.',
    minMax:
      'Leave STR at 8, take Titanstring Bow, and drink Hill Giant Strength (or Cloud Giant Strength later). You get the damage of a STR build without paying any point-buy cost.',
    bestFor: ['gloomstalker-assassin', 'eldritch-knight-archer', 'rivington-rat', 'hunter-ranger', 'arcane-archer', 'beast-master-ranger'],
    caveats: [
      'The bow adds STR to damage, but attack rolls still use Dexterity.',
      'If your STR is already high, the elixir is less valuable.',
      'Cloud Giant Strength is better, but Hill Giant Strength is available much earlier.',
    ],
    tags: ['titanstring', 'strength', 'item', 'archer'],
  },
  {
    id: 'water-bottle-mage-hand',
    name: 'Water Bottle + Mage Hand',
    kind: 'Item',
    act: 1,
    effect: 'Apply Wet from stealth without spending your own action.',
    duration: 'Instant setup; Wet lasts on the target',
    source: 'Water bottles from camp supplies and traders; Mage Hand Legerdemain from Arcane Trickster 3.',
    actionCost: 'Drop the bottle near the hand for free; the hand uses its action/bonus action to throw it.',
    mechanics:
      'Dropping an item for the Mage Hand to throw does not cost an action. The hand throws the bottle, creating a water surface and applying Wet, which doubles Cold and Lightning damage. The hand’s invisibility ends when it acts, but it still counts as an ally for Sneak Attack. Re-summon or short rest to restore the hand.',
    description:
      'The Arcane Trickster’s signature utility trick. It turns a cheap consumable into a no-action setup for the party’s cold or lightning damage.',
    minMax:
      'Summon the hand outside allies’ vision to avoid the See Invisibility bug, position it near the target, drop a bottle, and let it throw. Then cast Ray of Frost or a cold scroll while the target is Wet.',
    bestFor: ['arcane-trickster', 'rimetender', 'storm-thief', 'tempest-storm-sorcerer', 'evocation-wizard', 'divination-wizard'],
    caveats: [
      'The hand’s invisibility breaks when it acts; it still flanks after becoming visible.',
      'Dropping the bottle is free, but the hand still needs its own action to throw it.',
      'Water bottles are consumed; keep a stack in camp supplies.',
    ],
    tags: ['mage-hand', 'wet', 'cold', 'utility', 'item'],
  },
  {
    id: 'scroll-ice-storm',
    name: 'Scroll of Ice Storm',
    kind: 'Scroll',
    act: 2,
    effect: 'Cast Ice Storm without spending a spell slot.',
    duration: 'Single use',
    source: 'Scribes and traders in Acts 2–3.',
    actionCost: 'Action to cast from the scroll.',
    mechanics:
      'Ice Storm deals cold damage and creates an ice surface. Wet doubles the cold component, and creatures moving on the ice can fall prone. The scroll is consumed on use.',
    description:
      'A way for an Arcane Trickster or other non-wizard to use a level 4 cold spell despite limited spell slots.',
    minMax:
      'Apply Wet first with a Mage Hand water bottle or Create Water, then cast the scroll. The cold damage is doubled and the ice adds control.',
    bestFor: ['arcane-trickster', 'rimetender', 'storm-thief', 'evocation-wizard', 'divination-wizard', 'tempest-storm-sorcerer'],
    caveats: [
      'The scroll is single-use.',
      'The ice surface can affect allies too.',
      'Wet doubles the cold component, not the bludgeoning component.',
    ],
    tags: ['scroll', 'cold', 'wet', 'control'],
  },
  {
    id: 'scroll-cone-of-cold',
    name: 'Scroll of Cone of Cold',
    kind: 'Scroll',
    act: 3,
    effect: 'Cast Cone of Cold without spending a spell slot.',
    duration: 'Single use',
    source: 'Scribes and traders in Act 3.',
    actionCost: 'Action to cast from the scroll.',
    mechanics:
      'Cone of Cold is a large cold AoE. Wet doubles the cold damage, making it a strong finisher against grouped enemies. The scroll is consumed on use.',
    description:
      'A late-game scroll that gives a Rogue or other non-caster access to a large cold nuke.',
    minMax:
      'Soak the group with water bottles or Create Water, then use the scroll from a safe angle. It is a fight-ending button when the positioning is right.',
    bestFor: ['arcane-trickster', 'rimetender', 'storm-thief', 'evocation-wizard', 'divination-wizard'],
    caveats: [
      'The scroll is single-use.',
      'Allies in the cone can be affected.',
      'Positioning matters; do not hit your own frontline.',
    ],
    tags: ['scroll', 'cold', 'wet', 'aoe'],
  },
  {
    id: 'thieves-tools',
    name: 'Thieves’ Tools + Reliable Talent',
    kind: 'Item',
    act: 1,
    effect: 'Pick locks and disarm traps with consistent ability checks.',
    duration: 'Until used',
    source: 'Camp supplies and traders.',
    actionCost: 'Interact with a lock/trap; consumes one tool on use.',
    mechanics:
      'Lockpicking uses Dexterity and thieves’ tools. Reliable Talent at Rogue 11 makes proficient checks roll at least 10, which removes most failure variance. A character without the Rogue feature can still attempt locks, but with less consistency.',
    description:
      'The core of a dedicated pickpocket/lockpick hireling. It is an exploration tool, not a combat item.',
    minMax:
      'Keep a stack of thieves’ tools on the character who handles locks. On the Guild Pickpocket hireling, Reliable Talent makes the checks reliable enough to plan a looting route around them.',
    bestFor: ['open-hand-monk', 'swords-bard', 'lore-bard', 'glamour-bard', 'tank-rogue'],
    caveats: [
      'Thieves’ tools are consumed on use.',
      'Reliable Talent is a Rogue 11 feature; before then, checks still have variance.',
      'A hireling can handle locks out of combat but cannot replace a combat party member.',
    ],
    tags: ['lockpicking', 'utility', 'item'],
  },
  {
    id: 'shadow-blade-upcast',
    name: 'Shadow Blade (upcast)',
    kind: 'Item',
    act: 1,
    effect: 'Create a finesse psychic shortsword that deals 2d8 at base level, 3d8 at 3rd–4th and 4d8 at 5th–6th.',
    duration: 'Until long rest; casting consumes a spell slot',
    source: 'Shadow Blade spell from Sorcerer 3 or another eligible spellcaster.',
    actionCost: 'Action to cast; Quickened Spell can make it a bonus action. Consumes a spell slot.',
    mechanics:
      'Shadow Blade is a light, finesse psychic weapon that uses Dexterity for attacks and grants advantage against targets in dim light or darkness. Upcasting improves the damage to 3d8 with a 3rd- or 4th-level slot and 4d8 with a 5th- or 6th-level slot. It is not concentration, but Divine Smite is still limited to one reaction per turn.',
    description:
      'A spell-slot weapon that scales far beyond a normal shortsword. The build’s entire offensive plan is to make enough high-quality attacks with the Blade to justify the slot and action spent creating it.',
    minMax:
      'Quickened Shadow Blade lets the caster attack in the same turn it is created. At Bard 6, a 5th-level Blade and Extra Attack provide two 4d8 swings; Savage Attacker improves the weapon and smite dice.',
    bestFor: ['shadow-blade-bardadin'],
    caveats: [
      'The Blade costs a spell slot and an action unless you spend metamagic on it.',
      'It is not 5d8 at 6th level; 5th–6th both produce 4d8.',
      'Psychic resistance, immunity and dim-light positioning can reduce the payoff.',
      'Divine Smite remains once per turn because it uses a reaction.',
    ],
    tags: ['shadow-blade', 'psychic', 'spell', 'melee', 'finesse'],
  },
  {
    id: 'dual-hand-crossbows',
    name: 'Dual hand crossbows',
    kind: 'Item',
    act: 1,
    effect: 'Spend each bonus action on an off-hand crossbow shot; Thief supplies two bonus actions.',
    duration: 'While both hand crossbows are equipped',
    source: 'Roah Moonglow in the Shattered Sanctum; later traders and Act 2 crossbows.',
    actionCost: 'One bonus action per off-hand attack. Thief provides a second bonus action, not a free automatic attack.',
    mechanics:
      'Dual-wielding does not by itself grant an attack. A hand crossbow off-hand shot costs a bonus action, and Thief’s second bonus action allows a second off-hand shot. Two-Weapon Fighting adds the ability modifier to off-hand damage. Action Surge grants more Attack actions, not more bonus actions.',
    description:
      'A ranged action-economy trick: the main-hand attacks, Dread Ambusher and Action Surge supply the action shots, while Thief supplies two bonus-action off-hand shots.',
    minMax:
      'On a Gloomstalker 5 / Thief 4 / Fighter 3 build at level 12, the opening turn can produce two main-hand attacks, one Dread Ambusher attack and two off-hand shots; Action Surge adds two more main-hand attacks.',
    bestFor: ['double-ambusher', 'arcane-trickster'],
    caveats: [
      'Do not assume dual-wielding alone creates a free attack.',
      'The second off-hand shot requires Thief; most Rogue builds have only one bonus action.',
      'Two-Weapon Fighting is needed for the full ability modifier on off-hand damage.',
    ],
    tags: ['hand-crossbow', 'dual-wield', 'thief', 'ranged', 'action-economy'],
  },
  {
    id: 'watersparkers-electrified-water',
    name: 'The Watersparkers + Create Water',
    kind: 'Item',
    act: 1,
    effect: 'Electrify a water surface; enemies in it take lightning damage and can be Wet for doubled cold/lightning damage.',
    duration: 'The surface lasts a few turns; re-enter the water to reactivate it',
    source: 'The Watersparkers boots are in a gilded chest in Minthara’s area of the Shattered Sanctum. Create Water comes from Storm Sorcery or the Tempest Cleric dip.',
    actionCost: 'Create Water uses an action and a spell slot; enter the water during combat to electrify it.',
    mechanics:
      'The Watersparkers electrify water when the wearer enters it during combat, or stands in it as combat starts. Electrified water damages creatures in the area and can be re-activated by leaving and re-entering after it expires. The Sparkswall protects the wearer from the electrocution. Water-based Wet targets take doubled Cold and Lightning damage, but allies standing in the water are also affected.',
    description:
      'A terrain engine for Storm Sorcerer and other lightning/cold builds. It adds damage on enemy turns and supplies the Wet condition that makes the main spells hit harder.',
    minMax:
      'Cast Create Water, optionally Extended/upcast, then enter it with The Watersparkers and The Sparkswall equipped. Follow with Lightning Bolt or Chain Lightning while enemies are Wet and taking electrified-surface damage.',
    bestFor: ['storm-acuity-controller', 'cold-sorcerer', 'tempest-storm-sorcerer'],
    caveats: [
      'Allies can be damaged and debuffed by the electrified water; keep melee allies out of it.',
      'The effect expires after a few turns and needs re-entry to reactivate.',
      'The Sparkswall is the defensive pairing that protects the wearer from electrocution.',
    ],
    tags: ['water', 'wet', 'lightning', 'cold', 'terrain', 'item'],
  },
  {
    id: 'gloves-battlemage-power',
    name: 'Gloves of Battlemage’s Power',
    kind: 'Item',
    act: 2,
    effect: 'Gain Arcane Acuity when you hit a target with a spell or cantrip that uses a weapon.',
    duration: 'Arcane Acuity lasts in turns; taking damage removes two turns',
    source: 'Tollhouse north of Moonrise Towers, in a locked upper-floor room.',
    actionCost: 'Passive trigger on a weapon attack spell; the spell still costs its normal action/slot.',
    mechanics:
      'The gloves grant Arcane Acuity when you hit with a weapon attack spell such as Booming Blade. Arcane Acuity gives +1 to spell attack rolls and spell save DC per turn remaining, capped at 10 turns. This is an item-specific trigger, not a generic reward for dealing spell damage. Taking damage removes two turns of duration.',
    description:
      'A spellcaster glove that rewards weapon-attack cantrips. It is especially valuable for Storm Acuity setups that use Booming Blade before a high-DC control spell.',
    minMax:
      'Bind a weapon with Hexblade’s Bind Hexed Weapon, hit with Booming Blade (often with Metamagic: Extended Spell and a thunder rider), then cast the control spell that benefits from the elevated spell DC.',
    bestFor: ['storm-acuity-controller'],
    caveats: [
      'It only triggers on a spell/cantrip that uses a weapon attack, not ordinary spell damage.',
      'Taking damage reduces Arcane Acuity duration by two turns.',
      'Highly contested by other weapon-cantrip gish builds.',
    ],
    tags: ['arcane-acuity', 'spell-dc', 'booming-blade', 'item', 'gloves'],
  },
  {
    id: 'hat-of-fire-acuity',
    name: 'Hat of Fire Acuity',
    kind: 'Item',
    act: 2,
    effect: 'Dealing fire damage grants two turns of Arcane Acuity (+1 spell attack and save DC per turn remaining).',
    duration: 'Arcane Acuity lasts in turns, up to 10; taking damage removes two turns',
    source: 'Drops from the Strange Ox at Last Light Inn stables. It must not be killed in Act 1.',
    actionCost: 'Passive trigger whenever the wearer deals fire damage.',
    mechanics:
      'Each qualifying fire-damage instance grants two turns of Arcane Acuity. Scorching Ray is ideal because each projectile is a separate fire damage source. Acuity adds +1 to spell attack rolls and spell save DC per turn remaining, caps at 10 turns, and loses two turns whenever the wearer takes damage.',
    description:
      'The Fire Sorlock’s core item. A multi-projectile fire spell can build the full Acuity engine before the control spell or next damage cast.',
    minMax:
      'Cast Scorching Ray with enough projectiles to reach 10 Acuity, then use the elevated spell attack/DC for more rays or an Extended Command. Spellmight Gloves should be toggled off for the first setup cast if hit chance is a concern.',
    bestFor: ['fire-sorlock', 'draconic-sorcerer'],
    caveats: [
      'The Strange Ox must survive Act 1; the hat is obtained at Last Light in Act 2.',
      'Taking damage removes two turns of Acuity, so protect concentration and positioning.',
      'This is a fire-specific trigger, not generic spell-damage Acuity.',
    ],
    tags: ['arcane-acuity', 'fire', 'scorching-ray', 'item', 'helmet'],
  },
  {
    id: 'drakethroat-reverb',
    name: 'Drakethroat Glaive + Thunder Imbue',
    kind: 'Item',
    act: 2,
    effect: 'Use Draconic Elemental Weapon to add 1d4 thunder damage to a chosen weapon, enabling thunder-on-hit Reverberation and Daze effects.',
    duration: 'Until the weapon imbue ends / long rest',
    source: 'Drakethroat Glaive in Moonrise Towers; cast Draconic Elemental Weapon on the target weapon.',
    actionCost: 'Action to cast the weapon imbue; then make weapon attacks.',
    mechanics:
      'Drakethroat Glaive casts Draconic Elemental Weapon. Choose thunder and apply it to the weapon that will make the attacks. The Thunder Blood guide drops the target weapon, equips the glaive, casts the imbue, then picks the weapon back up. Thunder damage works with Gloves of Belligerent Skies, Boots of Stormy Clamour and Ring of Spiteful Thunder for Reverberation/Daze.',
    description:
      'The shared weapon-imbue engine for the Thunder Blood Barbarian and other reverb builds. It turns ordinary weapon hits into thunder-damage condition triggers.',
    minMax:
      'Set up the imbue before combat, then attack with Boots of Stormy Clamour and Gloves of Belligerent Skies. The resulting Bleed/Reverberation can force Prone, and Ring of Spiteful Thunder adds Daze pressure.',
    bestFor: ['thunder-blood-barbarian', 'thunder-blood-barbarian-str', 'giant-barb-archer'],
    caveats: [
      'The imbue setup is easier before combat; dropping/picking up weapons mid-fight costs actions.',
      'It does not replace the class/weapon features that apply Bleed or Maimed.',
      'The glaive is contested by several other elemental weapon builds.',
    ],
    tags: ['thunder', 'reverberation', 'weapon-imbue', 'item', 'drakethroat'],
  },
  {
    id: 'hamarhraft-goomba-stomp',
    name: 'Hamarhraft + Step of the Wind',
    kind: 'Item',
    act: 1,
    effect: 'Every jump landing deals 1d4 thunder damage in a 3 m radius; Step of the Wind removes the jump’s bonus-action cost.',
    duration: 'Passive while Hamarhraft is equipped and movement remains',
    source: 'Hamarhraft is in a gilded chest in the burning building at Waukeen’s Rest; Step of the Wind comes from Monk 2.',
    actionCost: 'Movement to jump; Step of the Wind costs Ki but not a bonus action. No attack roll or saving throw.',
    mechanics:
      'Hamarhraft triggers on landing from a jump, not on takeoff. The damage is guaranteed and does not require an attack roll or saving throw. Step of the Wind turns Jump into a movement action, so more movement means more landings. Longstrider, Enhance Leap, Dash, Haste, Mobile, Athlete and movement-speed items all increase the number of potential jumps.',
    description:
      'A deliberately silly meme engine: turn movement speed into repeated 1d4 thunder shockwaves. The original post supplies the mechanics; a comment supplies the class completion used by the app.',
    minMax:
      'Use Step of the Wind before Dash, then jump repeatedly with Hamarhraft equipped. Haste, Longstrider, Enhance Leap and movement items create more landings; the practical limit is how many jumps you are willing to perform.',
    bestFor: ['goomba-stomp'],
    caveats: [
      'No attack roll or save is required, but the 3 m landing radius means positioning matters.',
      'Movement and Dash interactions can be order-dependent; test the current patch before committing a run.',
      'The original post does not define a level split; the app uses the comment’s completion and labels it accordingly.',
    ],
    tags: ['jump', 'thunder', 'hamarhraft', 'movement', 'meme', 'item'],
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
    body: 'Potions such as Speed, Flying and Invisibility are not elixirs. They can be used alongside your daily elixir. Potion of Speed grants one extra attack in Honour Mode; outside Honour Mode it grants a full extra Attack action. It still does not stack with the Haste spell.',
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
    { gimmickId: 'potion-speed', note: 'No-concentration extra action; one attack in Honour Mode.' },
  ],
  sorlock: [
    { gimmickId: 'elixir-peerless-focus', note: 'Protect Twinned Haste or Hypnotic Pattern.' },
    { gimmickId: 'elixir-battlemage-power', note: 'Alternative when you need spell DC for a control-heavy fight.' },
  ],
  sorcadin: [
    { gimmickId: 'elixir-cloud-giant-strength', note: 'Turns a two-handed smite build into a STR carry.' },
    { gimmickId: 'potion-speed', note: 'One extra attack in Honour Mode; the reaction smite is still once per turn.' },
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
    { gimmickId: 'elixir-hill-giant-strength', note: 'Sets STR to 21; the core Tavern Brawler damage engine.' },
    { gimmickId: 'elixir-cloud-giant-strength', note: 'Act 3 upgrade to 27 STR.' },
    { gimmickId: 'potion-speed', note: 'Extra action for a burst turn; one attack in Honour Mode.' },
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
    { gimmickId: 'elixir-battlemage-power', note: 'Boost save DC before the control spell.' },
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
    { gimmickId: 'elixir-battlemage-power', note: 'Boost DC, then force the important save.' },
    { gimmickId: 'elixir-peerless-focus', note: 'Alternative for concentration control.' },
  ],
  lockadin: [
    { gimmickId: 'elixir-cloud-giant-strength', note: '27 STR for the greatsword smite turns.' },
    { gimmickId: 'potion-speed', note: 'One extra attack in Honour Mode; the reaction smite is still once per turn.' },
  ],
  bardadin: [
    { gimmickId: 'elixir-hill-giant-strength', note: 'The source’s early Strength setup for Great Weapon Master.' },
    { gimmickId: 'elixir-cloud-giant-strength', note: 'Act 3 upgrade to 27 STR, or use Gauntlets of Frost Giant Strength.' },
    { gimmickId: 'potion-speed', note: 'One extra attack in Honour Mode; Divine Smite is still one reaction per turn.' },
  ],
  'giant-barbarian': [
    { gimmickId: 'elixir-cloud-giant-strength', note: 'The largest possible Tavern Brawler modifier.' },
    { gimmickId: 'potion-flying', note: 'Reach backline targets and ignore terrain.' },
  ],
  'tempest-storm-sorcerer': [
    { gimmickId: 'elixir-battlemage-power', note: 'Boost spell DC before the maximized lightning.' },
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
    { gimmickId: 'elixir-hill-giant-strength', note: 'Sets STR to 21 for Tavern Brawler.' },
    { gimmickId: 'elixir-cloud-giant-strength', note: 'Act 3 upgrade to 27 STR.' },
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
    { gimmickId: 'elixir-hill-giant-strength', note: 'Sets STR to 21 for Tavern Brawler.' },
    { gimmickId: 'elixir-cloud-giant-strength', note: 'Act 3 upgrade to 27 STR.' },
    { gimmickId: 'potion-speed', note: 'Extra action for a hit-and-run burst; one attack in Honour Mode.' },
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
    { gimmickId: 'potion-speed', note: 'Extra action for an Action Surge turn; one attack in Honour Mode.' },
  ],
  'four-elements-monk': [
    { gimmickId: 'elixir-hill-giant-strength', note: 'Sets STR to 21 for Tavern Brawler.' },
    { gimmickId: 'elixir-cloud-giant-strength', note: 'Act 3 upgrade to 27 STR.' },
    { gimmickId: 'potion-speed', note: 'Extra action for an elemental/unarmed burst; one attack in Honour Mode.' },
  ],
  'arcane-trickster': [
    { gimmickId: 'water-bottle-mage-hand', note: 'The hand throws a bottle to apply Wet; then Ray of Frost or a cold scroll exploits the doubled damage.' },
    { gimmickId: 'scroll-ice-storm', note: 'A level 4 cold spell the Rogue cannot learn normally; use it on Wet targets.' },
    { gimmickId: 'scroll-cone-of-cold', note: 'Late-game cold finisher for grouped Wet enemies.' },
  ],
  'rivington-rat': [
    { gimmickId: 'arrow-many-targets', note: 'Three attacks per action makes multi-target arrows a strong control volley.' },
    { gimmickId: 'potion-speed', note: 'An extra attack on the opening turn; one extra attack in Honour Mode.' },
    { gimmickId: 'titanstring-bow', note: 'Only with Hill Giant Strength; the normal DEX bow plan does not need it.' },
  ],
  'rat-bat': [
    { gimmickId: 'elixir-bloodlust', note: 'A kill becomes another action for a cleanup chain.' },
    { gimmickId: 'potion-speed', note: 'Extra action for a Horde Breaker turn; one attack in Honour Mode.' },
  ],
  'battle-master': [
    { gimmickId: 'elixir-cloud-giant-strength', note: '27 STR for a simple, huge Great Weapon Master turn.' },
    { gimmickId: 'potion-speed', note: 'Extra action for an Action Surge turn; one attack in Honour Mode.' },
  ],
  'shadow-blade-bardadin': [
    { gimmickId: 'shadow-blade-upcast', note: 'Create the 4d8 psychic weapon with your highest-level slot; Quickened lets you attack in the same turn.' },
    { gimmickId: 'potion-speed', note: 'Extra action for a two-swing turn; one extra attack in Honour Mode.' },
  ],
  'nature-cleric': [
    { gimmickId: 'elixir-peerless-focus', note: 'Protect Spirit Guardians, Spike Growth or Sleet Storm through chip damage.' },
    { gimmickId: 'potion-throw-healing', note: 'A backup AoE heal that keeps your action available for control.' },
  ],
  'eldritch-charger': [
    { gimmickId: 'elixir-hill-giant-strength', note: 'The 8-STR setup needs 21 STR until a permanent Strength item is available.' },
    { gimmickId: 'elixir-cloud-giant-strength', note: 'Act 3 upgrade to 27 STR for the biggest Great Weapon Master turns.' },
    { gimmickId: 'potion-speed', note: 'Another action for an already-loaded Booming Blade/War Magic sequence.' },
  ],
  'double-ambusher': [
    { gimmickId: 'dual-hand-crossbows', note: 'Two bonus-action off-hand shots once Thief is online; Two-Weapon Fighting supplies the ability damage.' },
    { gimmickId: 'elixir-viciousness', note: 'More attack rolls mean more 19–20 crits, especially on the opening turn.' },
    { gimmickId: 'potion-speed', note: 'Extra main-hand attacks; the extra action is one attack in Honour Mode.' },
  ],
  rimetender: [
    { gimmickId: 'elixir-peerless-focus', note: 'Protect the Ice Storm or other concentration control that defines the turn.' },
    { gimmickId: 'water-bottle-mage-hand', note: 'The hand applies Wet before Ice Storm; the hand spends its action to throw.' },
    { gimmickId: 'scroll-ice-storm', note: 'A backup copy when the prepared spell or spell slot is not available.' },
  ],
  'storm-thief': [
    { gimmickId: 'water-bottle-mage-hand', note: 'Soak one or two targets before spending sorcery points on cold cantrips.' },
    { gimmickId: 'potion-speed', note: 'A no-slot extra action for a cantrip turn; it does not create more sorcery points.' },
    { gimmickId: 'elixir-battlemage-power', note: 'Boost attack and DC before a control-heavy spell/scroll turn.' },
  ],
  'storm-acuity-controller': [
    { gimmickId: 'gloves-battlemage-power', note: 'Booming Blade triggers the Acuity engine before the high-DC control spell.' },
    { gimmickId: 'watersparkers-electrified-water', note: 'Create Water plus The Watersparkers makes the Wet/electrified combat surface.' },
    { gimmickId: 'potion-speed', note: 'An extra action for setup or a lightning spell; one extra attack in Honour Mode.' },
    { gimmickId: 'elixir-peerless-focus', note: 'Protect Create Water or another concentration spell through chip damage.' },
  ],
  'abjuration-tank': [
    { gimmickId: 'elixir-peerless-focus', note: 'Protect the mitigation spell that keeps the tank stable.' },
    { gimmickId: 'potion-flying', note: 'Reach the enemies who need to attack the ward instead of your backline.' },
    { gimmickId: 'potion-speed', note: 'A setup action for water, reflection and control in one turn.' },
  ],
  'cold-sorcerer': [
    { gimmickId: 'elixir-battlemage-power', note: 'A direct three-turn spell attack/DC boost for the control spells.' },
    { gimmickId: 'elixir-peerless-focus', note: 'Alternative for protecting Haste or another concentration spell.' },
    { gimmickId: 'potion-speed', note: 'An extra action for a cantrip turn; it does not create more sorcery points.' },
  ],
  'fire-sorlock': [
    { gimmickId: 'hat-of-fire-acuity', note: 'The required engine: Scorching Ray builds two turns of Acuity per fire projectile.' },
    { gimmickId: 'elixir-bloodlust', note: 'The source’s default: a kill grants another action for more rays or control.' },
    { gimmickId: 'potion-speed', note: 'An extra action for the first big damage/control turn; one extra attack in Honour Mode.' },
  ],
  'frostbite-trickster': [
    { gimmickId: 'water-bottle-mage-hand', note: 'The hand throws the bottle to Freeze a Chilled target without spending your action.' },
    { gimmickId: 'arrow-slaying', note: 'A large single-hit payload for the Frozen vulnerability window.' },
    { gimmickId: 'potion-speed', note: 'Extra movement/action for the debuff-and-burst turns.' },
  ],
  'control-martial': [
    { gimmickId: 'titanstring-bow', note: 'Cloud Giant Strength gives +8 damage per hit for the main bow plan.' },
    { gimmickId: 'elixir-cloud-giant-strength', note: 'The source’s default elixir for Titanstring damage.' },
    { gimmickId: 'elixir-bloodlust', note: 'Alternative with The Deadshot: a kill grants another action.' },
    { gimmickId: 'arrow-many-targets', note: 'One attack can hit four targets and build Helmet of Arcane Acuity quickly.' },
  ],
  'radiant-orb-cleric': [
    { gimmickId: 'elixir-peerless-focus', note: 'Protect Spirit Guardians through chip damage; the build already has other concentration support.' },
    { gimmickId: 'potion-throw-healing', note: 'A backup party heal when the cleric is busy maintaining Spirit Guardians.' },
    { gimmickId: 'potion-speed', note: 'An extra action for positioning or another spell; one extra attack in Honour Mode.' },
  ],
  'thunder-blood-barbarian': [
    { gimmickId: 'drakethroat-reverb', note: 'The shared thunder-imbue engine for the Bleed/Reverberation control loop.' },
    { gimmickId: 'elixir-bloodlust', note: 'A kill grants another action for more weapon attacks and conditions.' },
    { gimmickId: 'potion-speed', note: 'More movement and an extra action for applying the control package.' },
  ],
  'thunder-blood-barbarian-str': [
    { gimmickId: 'drakethroat-reverb', note: 'The same thunder/Reverberation setup, now backing Great Weapon Master attacks.' },
    { gimmickId: 'elixir-cloud-giant-strength', note: 'An alternative to the finite STR resources for a big GWM turn.' },
    { gimmickId: 'potion-speed', note: 'Extra movement/action for the Barbarian’s control setup.' },
  ],
  'goomba-stomp': [
    { gimmickId: 'hamarhraft-goomba-stomp', note: 'The entire engine: repeated jump landings with Step of the Wind.' },
    { gimmickId: 'potion-speed', note: 'More movement and an extra Dash for more shockwaves.' },
    { gimmickId: 'potion-invisibility', note: 'Reach the landing zone or escape after the enemy reacts.' },
  ],
  bowsinger: [
    { gimmickId: 'titanstring-bow', note: 'Strength elixirs turn every Titanstring hit into a much larger damage roll.' },
    { gimmickId: 'elixir-cloud-giant-strength', note: '27 STR for the bow plan, or use Hill Giant Strength early.' },
    { gimmickId: 'arrow-many-targets', note: 'Build Acuity across several targets, then spend the bonus action on control.' },
    { gimmickId: 'arrow-slaying', note: 'The controlled-target finisher the guide is built around.' },
    { gimmickId: 'potion-speed', note: 'A pre-Act 3 way to cast and attack in the same turn.' },
  ],
  nightbringer: [
    { gimmickId: 'elixir-viciousness', note: 'Weapon attacks crit on 19–20; useful when the build uses weapon attacks between spell turns.' },
    { gimmickId: 'elixir-bloodlust', note: 'A kill grants another action for the Eldritch Blast/crit-fishing sequence.' },
    { gimmickId: 'potion-speed', note: 'Another action for more spell attacks and more crit rolls.' },
  ],
  'giant-barb-archer': [
    { gimmickId: 'drakethroat-reverb', note: 'Thunder imbue for the Reverberation variant and prismatic elemental plan.' },
    { gimmickId: 'arrow-many-targets', note: 'Spread elemental arrows and terrain effects across a group.' },
    { gimmickId: 'potion-speed', note: 'More movement and an extra action for terrain setup and volleys.' },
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
