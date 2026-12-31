# How the game works today

## Flow

Menu -> character creation (name, class, gender, gift) -> story text -> for each boss:
intro (Fight / Leave) -> fight -> result. A win moves to the next boss, a loss repeats
the same one. Beating the fifth boss returns to the menu.

## Fight rules

You and the boss take turns. The boss picks one of the three moves at random.

| Move   | Result |
|--------|--------|
| Attack | Target loses the attacker's attack value |
| Dodge  | 60%: +30 health. Otherwise -10 health |
| Parry  | 50%: target loses attack + 20. Otherwise -40 health |

- Health never goes above its starting value or below 0.
- Two potions per fight, +50 health each. They do not use your turn.
- Each boss beaten adds +1 level, attack and speed.
- Speed is shown but does nothing yet.

## Where things live

| What | File |
|------|------|
| Menu and screen order | `app/Home-page/Main.tsx` |
| Character creation, class and gift numbers | `app/Home-page/Getinfoplayer.tsx` |
| Boss numbers and portraits | `app/Types/Boss.ts` |
| Fight logic and combat text | `app/Components/Game/Mainhandler.tsx` |
| Intro, fight and result steps | `app/Components/Alllevels/` |
| Story text | `app/Types/Sence.ts` |

## The idea (from the README) vs the game

The README describes stamina, timing windows and distinct boss patterns. None of those
exist yet: fights are turn based and decided by chance. They are on the roadmap.
