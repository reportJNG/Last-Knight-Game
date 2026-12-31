// Fight rules. No React in here, so it can be tested with plain Node.

export type Action = "attack" | "dodge" | "parry";
export type Move = "sweep" | "slam" | "open";

export interface Hero {
  maxHp: number;
  attack: number;
  speed: number;
}

export interface Foe {
  hp: number;
  sweep: number; // damage of a parryable blow
  slam: number; // damage of a blow that cannot be parried
  pattern: Move[];
  enraged: Move[]; // used below half health
}

export interface Fight {
  hp: number;
  bossHp: number;
  stamina: number;
  potions: number;
  step: number; // position in the boss pattern
  staggered: boolean; // a parried boss is open for one turn
  enraged: boolean;
  dealt: number; // damage in the last turn, for the hit numbers
  taken: number;
  message: string;
  turn: number;
}

export const COST: Record<Action, number> = { attack: 30, dodge: 20, parry: 30 };
export const MAX_STAMINA = 100;
export const POTIONS = 2;

export const startFight = (hero: Hero, foe: Foe): Fight => ({
  hp: hero.maxHp,
  bossHp: foe.hp,
  stamina: MAX_STAMINA,
  potions: POTIONS,
  step: 0,
  staggered: false,
  enraged: false,
  dealt: 0,
  taken: 0,
  message: "Watch your enemy. Then choose.",
  turn: 0,
});

export const intent = (fight: Fight, foe: Foe): Move => {
  if (fight.staggered) return "open";
  const pattern = fight.enraged ? foe.enraged : foe.pattern;
  return pattern[fight.step % pattern.length];
};

export const status = (fight: Fight) =>
  fight.bossHp <= 0 ? "win" : fight.hp <= 0 ? "lose" : "fighting";

export const regen = (hero: Hero) => 15 + Math.floor(hero.speed / 8);

export const healAmount = (hero: Hero) => Math.round(hero.maxHp * 0.45);

const blow = (move: Move, foe: Foe) =>
  move === "sweep" ? foe.sweep : move === "slam" ? foe.slam : 0;

// Settle one exchange: the player's choice against the move the boss showed.
export const resolve = (
  fight: Fight,
  hero: Hero,
  foe: Foe,
  choice: Action | "heal",
): Fight => {
  if (status(fight) !== "fighting") return fight;
  if (choice === "heal") {
    if (fight.potions <= 0 || fight.hp >= hero.maxHp) return fight;
  } else if (fight.stamina < COST[choice]) return fight;

  const move = intent(fight, foe);
  let dealt = 0;
  let taken = 0;
  let healed = 0;
  let bonus = 0;
  let staggered = false;
  let message = "";

  if (choice === "heal") {
    healed = Math.min(healAmount(hero), hero.maxHp - fight.hp);
    taken = blow(move, foe);
    message = taken ? "You drink, and the blow finds you." : "You drink in peace.";
  } else if (move === "open") {
    if (choice === "attack") {
      dealt = hero.attack * 2;
      message = "A critical strike!";
    } else {
      bonus = 10;
      message = "You waste the opening.";
    }
  } else if (choice === "attack") {
    dealt = Math.round(hero.attack / 2);
    taken = blow(move, foe);
    message = "Greed. You trade blows and get the worst of it.";
  } else if (move === "sweep") {
    if (choice === "parry") {
      staggered = true;
      message = "Perfect parry! The enemy staggers.";
    } else {
      taken = Math.round(foe.sweep / 2);
      message = "The edge clips you as you roll.";
    }
  } else if (choice === "dodge") {
    bonus = 10;
    message = "You slip past the slam.";
  } else {
    taken = foe.slam;
    message = "No blade stops that. You are crushed.";
  }

  const bossHp = Math.max(0, fight.bossHp - dealt);
  const enraged = bossHp <= foe.hp / 2;
  const turnedEnraged = enraged && !fight.enraged;
  const cost = choice === "heal" ? 0 : COST[choice];

  return {
    hp: Math.max(0, fight.hp + healed - taken),
    bossHp,
    // never below the price of a dodge, so there is always a move to make
    stamina: Math.max(
      COST.dodge,
      Math.min(MAX_STAMINA, fight.stamina - cost + regen(hero) + bonus),
    ),
    potions: fight.potions - (choice === "heal" ? 1 : 0),
    // a bonus turn from a stagger does not use up a pattern step
    step: turnedEnraged ? 0 : fight.step + (fight.staggered ? 0 : 1),
    staggered,
    enraged,
    dealt,
    taken,
    message: turnedEnraged && bossHp > 0 ? "The enemy is enraged!" : message,
    turn: fight.turn + 1,
  };
};
