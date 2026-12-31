import styles from "./Starting.module.css";
import { useState } from "react";
import Image from "next/image";
import type { Boss } from "@/app/Types/Boss";
import Quit from "@/app/Home-page/Quit";

interface Startingprops {
  begin: () => void;
  boss: Boss;
  leave: () => void;
}

export default function Starting({ begin, boss, leave }: Startingprops) {
  const [confirme, setConfirme] = useState<boolean>(false);
  return (
    <div className={styles.container}>
      <Image src={boss.portrait} alt="" width={200} height={200} />
      <p className={styles.title}>{boss.title}</p>
      <h1 className={styles.nameboss}>{boss.name}</h1>
      <p className={styles.lore}>{boss.lore}</p>
      <div className={styles.buttons}>
        <button className={styles.leave} onClick={() => setConfirme(true)}>
          Leave
        </button>
        <button className={styles.fight} onClick={begin} autoFocus>
          Fight !
        </button>
      </div>
      {confirme && <Quit yes={leave} no={() => setConfirme(false)} />}
    </div>
  );
}
