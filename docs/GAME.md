# How the game works

## Flow

Menu -> character creation (name, class, gender, gift) -> story -> for each of five bosses:
intro (Fight / Leave) -> fight -> result. A win moves on, a loss repeats the same boss.

## Fight rules

The boss shows its next move. You answer it. Both happen at once.

| Boss shows | Attack (1) | Dodge (2) | Parry (3) |
|------------|------------|-----------|-----------|
| Sweep (gold) | half damage dealt, full hit taken | half hit taken | no damage, boss staggers |
| Slam (red) | half damage dealt, full hit taken | no damage, +10 stamina | full hit taken |
| Opening (green) | double damage | wasted, +10 stamina | wasted, +10 stamina |

- A staggered boss gives an extra Opening.
- Stamina: attack 30, dodge 20, parry 30. Each turn gives back 15 + speed / 8.
  It never drops below the price of a dodge.
- Potions (4): two per fight, 45% of max health. Drinking uses the turn.
- Below half health a boss is enraged and changes its pattern.
- Each boss beaten adds +8 attack, +12 health and +1 speed.
- Patterns are fixed, so a boss can be learned. Only the first fight prints the advice.
- Esc pauses.

## Where things live

| What | File |
|------|------|
| Fight rules (no React, tested) | `app/Game/combat.ts` |
| Boss health, damage, patterns, tells | `app/Types/Boss.ts` |
| Growth per level | `app/Game/hero.ts` |
| Fight screen | `app/Components/Game/Mainhandler.tsx` |
| Colours and themes | `app/globals.css` |
| Menu and screen order | `app/Home-page/Main.tsx` |
| Character creation | `app/Home-page/Getinfoplayer.tsx` |
| Story text | `app/Types/Sence.ts` |

Run `npm test` after changing rules or boss numbers. It checks that every class and gift
can beat every boss by reading the tells, and that mashing attack loses to the last one.
