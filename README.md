**[▶ Play Jerry's version](https://jertyr.github.io/spire-guardians/)**

This is Jerry's version of [Spire Guardians, made by Jack T](https://github.com/jackbtyrrell/spire-guardians). It starts from Jack's version 20. **[Play Jack's original](https://jackbtyrrell.github.io/spire-guardians/)**

**[🎬 Watch the trailer](https://jackbtyrrell.github.io/spire-guardians/videos/spire-guardians-tales.mp4)**

# Spire Guardians: Jerry's version

## New in version 3

- **Saving fixed:** the game saves every couple of seconds, in the middle of a wave too. Continue says which game it goes back to, and starting a new Free Play game asks before it erases the old one.

## New in version 2

- **Plague Doctor:** a sickness tower. Sickness starts weak, gets worse, and jumps from monster to monster. Upgrades: Fever, Long Illness, Cough, then Contagion or Mutation, and the Outbreak legend. Healers cure it unless they are sick too, and Wind on a sick monster makes it SNEEZE.

## New in version 1

- **Star shards:** you earn some every game, even when you lose. Spend them on small hero boosts that last for good.
- **Stats page:** monsters beaten, damage by tower, best wave on each map, headshots and more.
- **The hero in Free Play:** he used to be only in the Campaign.
- **Rune Trap:** goes on the road and blows up when a monster steps on it.
- **Magnet:** pulls bats down to the ground, and rips off armor and shields.
- **Thief:** steals your gold and runs back to the portal. Beat it to get the gold back.
- **Shieldbearer:** takes most of the hits for the monsters right behind it.
- **Twin Gates:** a new chapter and Free Play map with two portals and two roads that meet.
- **Classic switch:** Free Play by Jack's original rules, to compare scores.

# About the game

A magic tower defense game for iPhone and iPad. Shadow monsters pour out of a portal and march toward the Crystal Spire. Build magic towers along the road to stop them!

## How to play

- Tap a tower at the bottom, tap a spot on the map, then tap the same spot again to build it.
- Tap a tower on the map to upgrade it. Every tower can get all of its upgrades.
- Press ▶ to send the next wave. Sending a wave early gives bonus gold.
- **Campaign:** seven chapters, each with its own problem to beat. Your hearts and your hero carry on from chapter to chapter.
- **Free Play:** pick a map. You have 20 lives and one second chance. Survive 30 waves and beat the Shadow Titan to win!

## What's in the game

- **Campaign:** seven chapters on their own maps:
  1. The First Night: learn the basics
  2. The Unseen: invisible monsters (you need towers that can see them)
  3. Stampede: tough and fast monsters (slow them down)
  4. Bat Storm: bats that fly around your towers (spread towers out, use range and Lightning)
  5. The Hive: splitters, healers and spawners
  6. Twin Gates: two roads, thieves and Shieldbearers
  7. Titan's Throne: every monster, then the Shadow Titan

  The campaign screen is a world map: each chapter's land has the colours and look of its level, and your hero walks the road to the next one after every win.
  Hearts last the whole campaign: 60 on Easy, 40 on Normal, 20 on Hard. Run out and you play that chapter again. **Elite** gives you 20 hearts, tougher monsters and no retries.
  Hearts you lose wait on the map at the chapter where you lost them. Replay that chapter without losing a heart to win them back. Replays use your real hearts and every tower you have unlocked so far, so lose more and they wait there too. (Elite replays are practice runs with their own 20 hearts.)
- **A hero:** the Spire Knight. Tap its button, then tap the map to move it. It fights and holds up monsters on the road (one at a time, more as it levels up). It starts out weak and levels up slowly, learning new powers (Shockwave, Rally, Hero's Eye and Blade Storm). It looks tougher as it levels up (a plume, a cape, gold trim), and at level 10 it turns into its golden **Final Form** and heals all the way. Replay cleared chapters from the map to train it: it keeps every bit of XP it earns.
- **6 Free Play maps:** Moonlit Meadow, Crystal Caves, Twin Falls, Ember Rift and Void Spiral, each harder than the last, plus Twin Gates.
- **3 difficulties:** Easy, Normal and Hard. Harder modes give more points. On Normal and Hard, monsters adapt to the tower type that does most of the work.
- **16 towers:** you start with Magic Bolt, Lightning and Fire, and a new one unlocks every 2 waves.

  | Tower | What it does |
  |---|---|
  | Magic Bolt | Fast magic zaps |
  | Lightning | Chains between monsters |
  | Fire | Exploding fireballs |
  | Sniper | Shoots far, slowly; half its shots are a **HEADSHOT** for 50× |
  | Ice | Slows, and freezes after 3 hits |
  | Gold Well | Extra gold every wave |
  | Poison Vine | Damage over time |
  | Stone Golem | Big stunning punches |
  | Shadow Curse | Extra damage, and sees invisible monsters |
  | Sun Beam | A laser that ramps up |
  | Wind | Pushes monsters back |
  | Rune Circle | Boosts nearby towers; with **True Sight** its third eye opens when invisible monsters come near, and nearby towers can see them |
  | Summoner | Guardians that block the road |
  | Rune Trap | Goes on the road and explodes when stepped on |
  | Magnet | Pulls bats down, rips off armor and shields |
  | Plague Doctor | Makes monsters sick, and the sickness spreads |

- **Upgrades:** each tower picks one of two paths (like Exploding or Pierce). Max the path to unlock its **Legend** upgrade.
- **Magic combos:**
  - Fire or Stone on a frozen monster: SHATTER
  - Lightning on a poisoned monster: SPREAD
  - Wind on a burning monster: FIRESTORM
  - Sun Beam on a cursed monster: ECLIPSE
  - Wind on a sick monster: SNEEZE
- **10 kinds of monsters** plus a final boss: Shadow Blob, Speedy Imp, Armor Brute, Ghost, Bat Swarm, Splitter, Healer, Invisible, Thief, Shieldbearer and the Shadow Titan.
- **Also:** game speeds of 1×, 2× and 3×, sound effects with a mute button, a high score list, and auto-save all the time.

## Play it on a phone or iPad

The game is a single web page with no build step. Host it with GitHub Pages:

1. In the repo, go to **Settings → Pages**.
2. Under **Branch**, pick `main` and `/ (root)`, then press **Save**.
3. After a minute it's live at `https://<username>.github.io/spire-guardians/`.

On iPhone or iPad, open that link in Safari, tap **Share → Add to Home Screen**, and it works like an app, even offline.

Note: GitHub Pages only works on private repos with a paid GitHub plan. On a free account, make the repo public first in **Settings → General → Danger Zone**.

## Files

- `index.html`: the whole game (HTML, CSS and JavaScript)
- `manifest.webmanifest`, `sw.js`, `icon-*.png`: make it installable and playable offline
