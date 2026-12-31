import styles from "./Ending.module.css";
import { BOSSES } from "@/app/Types/Boss";

interface Endingprops {
  level: number;
  beginnew: () => void;
  finish: () => void;
  combatstat: number;
}

const WON = [
  "The oath is broken at last. The gate stands open.",
  "The moon has one voice fewer.",
  "The siege is finally over.",
  "His cup lies empty on the stones.",
  "The souls are free. One knight is left standing.",
];

export default function Ending({
  level,
  beginnew,
  finish,
  combatstat,
}: Endingprops) {
  const won = combatstat === 0;
  const finalwin = won && level === BOSSES.length - 1;
  const boss = BOSSES[level];

  return (
    <div className={`${styles.container} ${won ? styles.won : styles.lost}`}>
      <h1 className={styles.bosstitle}>
        {finalwin ? "The Last Knight" : won ? "Enemy Felled" : "You Died"}
      </h1>
      <p className={styles.name}>
        {won ? `You killed ${boss.name}` : `You died to ${boss.name}`}
      </p>
      <p className={styles.description}>
        {won ? WON[level] : "Study the tells. Every blow announces itself."}
      </p>
      <button
        className={styles.btn}
        onClick={finalwin ? finish : beginnew}
        autoFocus
      >
        {finalwin ? "Return to the realm" : won ? "Onward" : "Rise again"}
      </button>
    </div>
  );
}
