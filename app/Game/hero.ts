import type { Player } from "../Types/Player";
import type { Hero } from "./combat";

// every boss beaten makes the knight stronger
export const heroAt = (player: Player, level: number): Hero => ({
  maxHp: player.stats.health + level * 12,
  attack: player.stats.attack + level * 8,
  speed: player.stats.speed + level,
});
