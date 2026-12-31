import { BOSSES } from "@/app/Types/Boss";
import styles from "./Mainhandler.module.css";
import Title from "../Title";
import Pause from "../Pause";
import { useEffect, useEffectEvent, useState } from "react";
import Playerstats from "../Playerstats";
import Actions from "../Actions";
import { Player } from "@/app/Types/Player";
import { Bossurls } from "@/app/Types/Boss";
import Backpack from "../Backpack";
import Console from "../Console";

interface Mainhandlerprops {
  //indicator
  level: number;
  //pause
  volume: number;
  setVolume: React.Dispatch<React.SetStateAction<number>>;
  sound: boolean;
  setSound: React.Dispatch<React.SetStateAction<boolean>>;
  leave: () => void;
  //fight stats boss and player
  P: Player;
  //controll the xp leveling up each level u increase the level max is 10 same value will goes for the stats
  xp: number;
  //indicator of fight is ended with 0 or 1  0===win || 1===lose
  setCombatStat: React.Dispatch<React.SetStateAction<number>>; // we will always push here 2 for indicator of the fight isnt started aleardy
  stepshandler: () => void;
}

export default function Mainhandler({
  level,
  volume,
  setVolume,
  sound,
  setSound,
  leave,
  P,
  xp,
  setCombatStat,
  stepshandler,
}: Mainhandlerprops) {
  // Put player and boss in changable value
  const updatedplayerxp = {
    ...P,
    stats: {
      ...P.stats,
      level: P.stats.level + xp,
      attack: P.stats.attack + xp,
      speed: P.stats.speed + xp,
    },
  };

  const [Player, setPlayer] = useState<Player>(updatedplayerxp);
  const [Boss, setBoss] = useState<Player>(BOSSES[level]);
  const [turn, setTurn] = useState<boolean>(true); //always player hit first
  const [consoletxt, setConsoletxt] = useState<string>("");

  // the fight result comes straight from the health values
  const result =
    Boss.stats.health === 0 ? "win" : Player.stats.health === 0 ? "lose" : "";

  //actions logic + variables
  const combatText = {
    player: {
      attack: "You strike.",
      dodge: "You evade the attack.",
      parry: "Perfect deflection.",
      dodgefails: "You falter. The boss's strike lands.",
      parryfails: "Your timing fails. You are struck.",
    },
    enemy: {
      attack: "The enemy strikes.",
      dodge: "The enemy evades.",
      parry: "Your attack is deflected.",
      dodgefails: "The boss falters. Your strike connects.",
      parryfails: "The boss fails to parry. Your attack hits.",
    },
  };

  const lucky = (odds: number) => Math.random() < odds;

  // positive amount heals, negative amount damages, always between 0 and max
  const changeHealth = (target: "player" | "boss", amount: number) => {
    const set = target === "player" ? setPlayer : setBoss;
    const max = target === "player" ? P.stats.health : BOSSES[level].stats.health;
    set((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        health: Math.max(0, Math.min(max, prev.stats.health + amount)),
      },
    }));
  };

  // one move by whoever holds the turn
  const act = (action: "attack" | "dodge" | "parry") => {
    const self = turn ? "player" : "boss";
    const other = turn ? "boss" : "player";
    const attack = turn ? Player.stats.attack : Boss.stats.attack;
    const text = turn ? combatText.player : combatText.enemy;

    if (action === "attack") {
      changeHealth(other, -attack);
      setConsoletxt(text.attack);
    } else if (action === "dodge") {
      //60% : +30 hp, otherwise -10 hp
      const success = lucky(0.6);
      changeHealth(self, success ? 30 : -10);
      setConsoletxt(success ? text.dodge : text.dodgefails);
    } else {
      //50% : hit for attack+20, otherwise -40 hp
      const success = lucky(0.5);
      if (success) changeHealth(other, -(attack + 20));
      else changeHealth(self, -40);
      setConsoletxt(success ? text.parry : text.parryfails);
    }
  };

  // the boss answers a moment after the player moves
  const bossMove = useEffectEvent(() => {
    const moves = ["attack", "dodge", "parry"] as const;
    act(moves[Math.floor(Math.random() * moves.length)]);
    setTurn(true);
  });
  useEffect(() => {
    if (turn || result) return;
    const time = setTimeout(() => bossMove(), 1800);
    return () => clearTimeout(time);
  }, [turn, result]);

  // leave the result on screen, then move to the ending
  const finish = useEffectEvent(() => {
    setCombatStat(result === "win" ? 0 : 1);
    stepshandler();
  });
  useEffect(() => {
    if (!result) return;
    const time = setTimeout(() => finish(), 4000);
    return () => clearTimeout(time);
  }, [result]);

  //backpacklogic + variables
  const [quant, setQuant] = useState<number>(2); //each fight will have 2 potion to heal each potion add 50 health bonus
  const heal = () => changeHealth("player", 50);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.midscreentop}>
          <Title
            text={Boss.name}
            winornot={result}
            endedfight={result !== ""}
          />
        </div>
        <div className={styles.righttopscrenn}>
          <Pause
            volume={volume}
            setVolume={setVolume}
            sound={sound}
            setSound={setSound}
            leave={leave}
          />
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.leftsectionplayer}>
          <Playerstats
            Player={Player}
            maxHealth={P.stats.health}
            picture="/avatar-player.jpg"
          />
        </div>
        <div className={styles.btweensections}>
          <Actions
            turn={turn && !result}
            setTurn={setTurn}
            Attack={() => act("attack")}
            Parry={() => act("parry")}
            Dodge={() => act("dodge")}
          />
        </div>
        <div className={styles.rightsectionboss}>
          <Playerstats
            Player={Boss}
            maxHealth={BOSSES[level].stats.health}
            picture={Bossurls[level]}
          />
        </div>
      </div>

      <div className={styles.about}>
        <div className={styles.leftdown}>
          <Backpack
            setQuant={setQuant}
            quant={quant}
            heal={heal}
            full={Player.stats.health >= P.stats.health}
          />
        </div>
        <div className={styles.rightdown}>
          <Console text={consoletxt} />
        </div>
      </div>
    </div>
  );
}
