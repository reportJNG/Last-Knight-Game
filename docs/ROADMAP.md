# Roadmap

## Bugs

- [ ] Music On/Off in the pause menu does not stop or start the music
- [ ] Pausing a fight does not pause the boss turn
- [ ] Console error when audio `play()` is interrupted by a screen change
- [ ] Health bar in character creation is measured against 100, so it overflows

## Balance

- [ ] Early bosses die too fast: a Knight has 85 attack (110 with Weapon), Gideon 80 health, Elara 60
- [ ] Give Speed a job or remove it

## Feel

- [ ] Keyboard controls (the buttons already say R1, R2, L1)
- [ ] Hit and damage feedback in fights
- [ ] Shorter waits: loading screens, and the long pause after the story text
- [ ] "How To Play" should explain the three moves; it still says `[STUDIO NAME]`

## Content

- [ ] Art for each boss (all use `public/boss-sigil.svg` for now)
- [ ] An ending screen after the last boss
- [ ] Boss patterns instead of random moves
- [ ] Stamina and timing for dodge and parry
- [ ] Save progress

## Upkeep

- [ ] Review `npm audit` (18 findings on 2026-12-31, 2 critical) and update Next.js
- [ ] Clear the two remaining lint warnings
- [ ] Use `@types/three` instead of the stub in `app/Types/three.d.ts`
