import { test } from "node:test";
import assert from "node:assert/strict";
import {
  COST,
  healAmount,
  intent,
  resolve,
  startFight,
  status,
  type Action,
  type Fight,
  type Foe,
  type Hero,
  type Move,
} from "../app/Game/combat.ts";
import { BOSSES } from "../app/Types/Boss.ts";

// the numbers from character creation: attack, health, speed
const classes = [
  [85, 120, 40],
  [70, 80, 60],
  [95, 100, 50],
  [75, 90, 80],
];
const gifts = [
  [25, 0, 0],
  [0, 0, 20],
  [0, 50, 0],
  [0, 35, 0],
  [0, 0, 25],
];
const heroes = (level: number): Hero[] =>
  classes.flatMap(([a, h, s]) =>
    gifts.map(([ga, gh, gs]) => ({
      attack: a + ga + level * 8,
      maxHp: h + gh + level * 12,
      speed: s + gs + level,
    })),
  );

const play = (hero: Hero, foe: Foe, pick: (f: Fight, m: Move) => Action) => {
  let fight = startFight(hero, foe);
  for (let i = 0; i < 200 && status(fight) === "fighting"; i++) {
    fight = resolve(fight, hero, foe, pick(fight, intent(fight, foe)));
  }
  return status(fight);
};

// reads the tell, and dodges when there is no stamina for the best answer
const reader = (fight: Fight, move: Move): Action => {
  const best = move === "open" ? "attack" : move === "sweep" ? "parry" : "dodge";
  return fight.stamina >= COST[best] ? best : "dodge";
};
const masher = (fight: Fight): Action =>
  fight.stamina >= COST.attack ? "attack" : "dodge";

test("every build can beat every boss by reading the tells", () => {
  BOSSES.forEach((boss, level) => {
    for (const hero of heroes(level)) {
      assert.equal(play(hero, boss, reader), "win", `${boss.name} ${JSON.stringify(hero)}`);
    }
  });
});

test("mashing attack loses to the last boss", () => {
  for (const hero of heroes(4)) assert.equal(play(hero, BOSSES[4], masher), "lose");
});

test("a parried sweep leaves the boss open", () => {
  const hero = heroes(0)[0];
  const fight = resolve(startFight(hero, BOSSES[0]), hero, BOSSES[0], "parry");
  assert.equal(fight.taken, 0);
  assert.equal(intent(fight, BOSSES[0]), "open");
});

test("a potion heals, costs the turn and runs out", () => {
  const hero = heroes(0)[0];
  const hurt = { ...startFight(hero, BOSSES[0]), hp: 30 };
  const after = resolve(hurt, hero, BOSSES[0], "heal");
  assert.equal(after.hp, 30 + healAmount(hero) - BOSSES[0].sweep);
  assert.equal(after.potions, 1);
  const empty = { ...hurt, potions: 0 };
  assert.equal(resolve(empty, hero, BOSSES[0], "heal"), empty);
});
