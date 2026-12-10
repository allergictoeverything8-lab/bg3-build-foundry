# Build Foundry — BG3 Min/Max Planner

A fan-made, client-only Baldur’s Gate 3 party planner focused on the things most build sites
leave out: **team composition**, **finite party-wide resources**, **early-game plans before
level 5**, and **independent letter grades**.

## Run it

```bash
npm install
npm run dev
```

Then open the local Vite URL. `npm run build` produces a static `dist/` bundle; `npm run lint`
runs oxlint.

## What is in the app

- **Build Library** — 59 builds, including 55 established archetypes and 4
  experimental builds (The Divination Controller, The Twin Reaper, The
  Rimetender and The Storm Thief). Each has:
  - exact 1–12 class order and feat plan
  - early-game plan for levels 1–4 and explicit power spikes
  - gear grouped by Act 1/2/3 with acquisition notes
  - key combos, party fit, and how much it wants each finite stat resource
  - a meta-audit status: Core meta, Viable, Off-meta, or Experimental, with sources
- **Party Forge** — four-slot party builder with encounter-clear efficiency scoring,
  pairwise synergy detection, buff-overlap warnings, best-addition suggestions, and resource
  assignment. Clear speed is 45 points, control/action economy 25, combo setup 20,
  consistency/utility 10; each duplicated non-stacking buff group subtracts 3. No tank or
  healer is required.
- **Finite resource allocator** — Hag’s Hair (+1, Act 1), Potion of Everlasting Vigour (+2 STR,
  Act 2), and Mirror of Loss (+2, Act 3). Recommendations are explainable and can be manually
  overridden. Projected stat breakpoints update with the assignment.
- **Power Rankings** — S/A/B/C grades with a published rubric and explicit divergences from
  popular consensus.
- **Gimmick Lab** — elixirs, potions, arrows, scrolls and throwables, with per-build loadouts
  and a party-wide consumable planner. Covers the STR-dump Titanstring trick, Potion of
  Speed turns, one-elixir-per-character rules, Mage Hand water bottles, cold scrolls and
  thieves’ tools.
- **Scouting Guide** — explains how Bards, Urchin monks and an optimized hireling can cover
  lockpicking/pickpocketing without a Rogue, including an optimized Guild Pickpocket setup
  and an Emerald Grove looting routine.
- **Act & Resource Guide** — early-game survival rules, act-by-act unlocks, a table of when
  every build comes online, and common allocation mistakes.
- **Methodology** — grading weights, sources used, where our grades disagree with common tier
  lists, and limitations.

Party selection and manual resource assignments persist in `localStorage`.

## Project layout

```
src/
  data/
    builds.ts        # core builds + merged library export
    builds-extra.ts  # expanded 23-build roster
    builds-community.ts # community/variety builds
    builds-variants.ts # four published variants + two original theorycraft builds
    builds-named.ts  # source-verified named builds from public guides
    builds-linked.ts # user-linked Reddit/YouTube builds with source notes
    gimmicks.ts      # consumables, rules and per-build loadouts
    meta.ts          # per-build meta statuses, optimized splits and sources
    scouting.ts      # skill-based scout coverage + hireling guide
    resources.ts     # finite resources, act timeline, early-game guide
    synergies.ts     # pairwise team-synergy rules and non-stacking buffs
    methodology.ts   # grading rubric, verdicts, sources, divergences
  lib/
    party.ts         # encounter-clear scoring, synergy detection, resource recommendation
    stats.ts         # ability modifiers, projected stat breakpoints
  store/
    PartyContext.tsx # party + assignments with localStorage persistence
  pages/             # dashboard, library, build detail, party, tiers, guide, methodology
  components/        # layout, cards, tier badges, rating bars
```

## Adding or changing a build

Add an object to `BUILDS` in `src/data/builds.ts`. The type in `src/types.ts` is the contract:
class splits must total 12, `leveling` must contain levels 1–12, and every build needs a
`resourceFit` entry for `hair`, `vigour`, and `mirror`. Add an optional `verdict` in
`src/data/methodology.ts`, and set `experimental: true` for unproven theorycraft.

The party engine automatically picks up new builds, roles, tags, and resource fits. Add a
`meta.ts` entry with the build's meta status, optimized split, research note, and sources;
add a `gimmicks.ts` loadout; and add a `scouting.ts` entry if it can cover lockpicking or
pickpocketing.

## Research and grading honesty

Grades are a synthesis of public build guides, Honour Mode party reports, Steam community
testing, wiki mechanics, and community discussion — not copied from any single tier list.
Direct Reddit crawling was blocked in the authoring environment, so r/BG3Builds consensus is
represented through indexed discussion snippets and cross-posted community guides; the app
states this explicitly on the Methodology page.

Named community builds are source-first: if a post is accessible, its split, order, feats,
and gear are used; if it is not accessible, the app does not invent a shell and call it the
original. Direct Reddit access is blocked in this environment, so user-supplied links or
pasted post text are the fallback for exact Reddit-only builds.

Power scores are an editorial heuristic, not a DPR simulation. Patch 8 mechanics are assumed.
Experimental builds are hypotheses and should be tested before a no-reload run.

## Meta audit

Every build has a meta-audit entry in `src/data/meta.ts` with its status, the optimized
split or variant, a research note, and source links. The Build Library can be filtered by
Core meta, Viable, Off-meta, or Experimental. Off-meta builds remain for variety and
roleplay; they are not presented as optimized.

Recent meta corrections include:

- Open Hand Monk: Tavern Brawler + Hill/Cloud Giant Strength, 6/3/3 split, S-tier.
- Sorlock: Warlock 2 first for Agonizing/Repelling Blast, then Sorcerer 10.
- Bladesinger: DEX-based weapon attacks; Bladesong does not turn them into INT attacks.
- Moon Druid: Tavern Brawler at 4 and Earth Myrmidon for Grounded Thunder Strike.
- Tank Rogue: STR/Heavy Armour Master with a Tempest Cleric dip, not DEX/Life.
- Hunter/Beast Master/Arcane Archer: War Cleric 1 is the optimized dip.
- Rakish Duelist: published Rogue-first 5/7 shell, no longer labelled experimental.
- Rivington Rat: corrected to a 12 Eldritch Knight archer; the old Thief/Cleric version was a misinterpretation.
- Storm Acuity Controller: published 11 Storm Sorcerer / 1 Hexblade with item-triggered Acuity, not generic spell-damage stacking.
- Abjuration Tank and Cold Sorcerer: added from their published Gamestegy progressions with tier/meta/gimmick coverage.
- Bardadin: aligned to the published Gamestegy 2 Paladin / 10 Swords Bard build; the old 6/6 Aura version was a different variant.
- Fire Sorlock, Frostbite Trickster, Control Martial, Thunder Blood, Bowsinger, Nightbringer and Giant Barb Archer: added from user-supplied Reddit/video sources; ambiguous/community-answer cases are documented.
- Shadow Blade Bardadin, Nature Cleric, Two-Handed Eldritch Knight and Dual Hand
  Crossbow Thief: added as published, mechanics-checked variants.
- Rimetender and Storm Thief: added as original Mage Hand/Wet theorycraft and
  labelled Experimental.

## Mechanics accuracy

Every synergy rule now records its exact action cost, prerequisites, limits, and a rules
reference. The Methodology page includes a mechanics audit covering the cases most often
misstated by theorycraft:

- Honour Mode Haste grants one extra attack; Action Surge is the exception and keeps
  Extra Attack.
- Divine Smite is a reaction, so it is once per turn even with Extra Attack.
- Ranged Slashing Flourish requires a ranged weapon; thrown melee weapons do not qualify.
- Command: Drop does not create a free throw; re-equipping a dropped weapon costs an action.
- Arcane Acuity is duration-based, not built by dealing spell damage.
- Tides of Chaos has a defined 50% surge risk after use, not DM fiat.
