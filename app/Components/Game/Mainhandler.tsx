import { useEffect, useEffectEvent, useState } from "react";
import Image from "next/image";
import { FlaskConical, Shield, Swords, Wind } from "lucide-react";
import styles from "./Mainhandler.module.css";
import Pause from "../Pause";
import { BOSSES } from "@/app/Types/Boss";
import type { Player } from "@/app/Types/Player";
import { heroAt } from "@/app/Game/hero";
import {
  COST,
  MAX_STAMINA,
  healAmount,
  intent,
  resolve,
  startFight,
  status,
  type Action,
  type Move,
} from "@/app/Game/combat";

interface Mainhandlerprops {
  level: number;
  volume: number;
  setVolume: React.Dispatch<React.SetStateAction<number>>;
  sound: boolean;
  setSound: React.Dispatch<React.SetStateAction<boolean>>;
  leave: () => void;
  P: Player;
  //indicator of how the fight ended: 0===win || 1===lose
  setCombatStat: React.Dispatch<React.SetStateAction<number>>;
  stepshandler: () => void;
}

const ACTIONS = [
  { id: "attack", label: "Attack", key: "1", icon: Swords },
  { id: "dodge", label: "Dodge", key: "2", icon: Wind },
  { id: "parry", label: "Parry", key: "3", icon: Shield },
] as const;

const MOVE_NAME: Record<Move, string> = {
  sweep: "Sweep",
  slam: "Slam",
  open: "Opening",
};

const ADVICE: Record<Move, string> = {
  sweep: "Parry it to stagger the enemy",
  slam: "Cannot be parried. Dodge",
  open: "Strike now for double damage",
};

function Bar({
  label,
  value,
  max,
  tone,
}: {
  label: string;
  value: number;
  max: number;
  tone: "health" | "stamina";
}) {
  return (
    <div className={styles.barRow}>
      <span className={styles.barLabel}>{label}</span>
      <div
        className={styles.bar}
        role="meter"
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        <div
          className={`${styles.fill} ${styles[tone]}`}
          style={{ width: `${(value / max) * 100}%` }}
        />
      </div>
      <span className={styles.barValue}>{value}</span>
    </div>
  );
}

export default function Mainhandler({
  level,
  volume,
  setVolume,
  sound,
  setSound,
  leave,
  P,
  setCombatStat,
  stepshandler,
}: Mainhandlerprops) {
  const boss = BOSSES[level];
  const hero = heroAt(P, level);
  const [fight, setFight] = useState(() => startFight(hero, boss));
  const [paused, setPaused] = useState(false);

  const result = status(fight);
  const move = intent(fight, boss);
  const canHeal = fight.potions > 0 && fight.hp < hero.maxHp;

  const act = (choice: Action | "heal") => {
    if (paused) return;
    setFight((prev) => resolve(prev, hero, boss, choice));
  };

  const onKey = useEffectEvent((event: KeyboardEvent) => {
    if (event.repeat) return;
    const action = ACTIONS.find((a) => a.key === event.key);
    if (action) act(action.id);
    if (event.key === "4") act("heal");
  });
  useEffect(() => {
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // leave the result on screen, then move to the ending
  const finish = useEffectEvent(() => {
    setCombatStat(result === "win" ? 0 : 1);
    stepshandler();
  });
  useEffect(() => {
    if (result === "fighting") return;
    const time = setTimeout(() => finish(), 2600);
    return () => clearTimeout(time);
  }, [result]);

  return (
    <div className={styles.arena}>
      <header className={styles.bossHeader}>
        <p className={styles.round}>
          Trial {level + 1} of {BOSSES.length} · {boss.title}
        </p>
        <h1 className={styles.bossName}>{boss.name}</h1>
        <Bar label="Boss" value={fight.bossHp} max={boss.hp} tone="health" />
      </header>

      <Pause
        volume={volume}
        setVolume={setVolume}
        sound={sound}
        setSound={setSound}
        leave={leave}
        onToggle={setPaused}
      />

      <main className={styles.stage}>
        <div
          // a new key replays the hit animation every turn
          key={fight.turn}
          className={`${styles.portrait} ${fight.dealt ? styles.struck : ""} ${fight.enraged ? styles.enraged : ""}`}
        >
          <Image src={boss.portrait} alt={boss.name} width={220} height={220} />
          {fight.dealt > 0 && (
            <span className={styles.damage}>-{fight.dealt}</span>
          )}
        </div>

        <div className={`${styles.tell} ${styles[move]}`} aria-live="polite">
          <strong>{MOVE_NAME[move]}</strong>
          <span>{boss.tells[move]}</span>
          {/* the first boss teaches the rules, after that you are on your own */}
          {level === 0 && <em>{ADVICE[move]}</em>}
        </div>
      </main>

      <footer className={styles.hud}>
        <p className={styles.message} aria-live="polite">
          {fight.message}
        </p>

        <div
          key={fight.turn}
          className={`${styles.player} ${fight.taken ? styles.hurt : ""}`}
        >
          <Image src="/avatar-player.jpg" alt="" width={64} height={64} />
          <div className={styles.playerInfo}>
            <h2>
              {P.name} <small>{P.class}</small>
              {fight.taken > 0 && <b>-{fight.taken}</b>}
            </h2>
            <Bar label="Health" value={fight.hp} max={hero.maxHp} tone="health" />
            <Bar
              label="Stamina"
              value={fight.stamina}
              max={MAX_STAMINA}
              tone="stamina"
            />
          </div>
        </div>

        <div className={styles.actions}>
          {ACTIONS.map(({ id, label, key, icon: Icon }) => (
            <button
              key={id}
              aria-label={label}
              className={styles.action}
              onClick={() => act(id)}
              disabled={result !== "fighting" || fight.stamina < COST[id]}
            >
              <kbd>{key}</kbd>
              <Icon />
              <span>{label}</span>
              <small>{COST[id]} stamina</small>
            </button>
          ))}
          <button
            aria-label="Potion"
            className={styles.action}
            onClick={() => act("heal")}
            disabled={result !== "fighting" || !canHeal}
          >
            <kbd>4</kbd>
            <FlaskConical />
            <span>Potion × {fight.potions}</span>
            <small>+{healAmount(hero)} health</small>
          </button>
        </div>
      </footer>

      {result !== "fighting" && (
        <div className={`${styles.verdict} ${styles[result]}`} role="status">
          {result === "win" ? "Victory Achieved" : "You Died"}
        </div>
      )}
    </div>
  );
}
