"use client";
import Howtoplay from "./Howtoplay";
import styles from "./Main.module.css";
import { useEffect, useRef, useState } from "react";
import Settings from "./Settings";
import Quit from "./Quit";
import Message from "../Components/Message";
import PixelSnow from "./PixelSnow";
import Loading from "../Components/Loading";
import { Player } from "../Types/Player";
import Getname from "./Getinfoplayer";
import Textloader from "../Components/Textloader";
import { text1 } from "../Types/Sence";
import Levels from "../Components/Alllevels/Levels";
import { Volume2Icon, VolumeOffIcon } from "lucide-react";
const defaultPlayer: Player = {
  name: "",
  class: "Knight",
  gender: "Male",
  rareitem: "",
  stats: {
    level: 1,
    health: 100,
    attack: 50,
    speed: 5,
  },
};

export default function Main() {
  const [Sound, setSound] = useState<boolean>(false);
  const [howtoplay, setHowtoplay] = useState<boolean>(false);
  const [Setting, setSetting] = useState<boolean>(false);
  const [quit, setQuit] = useState<boolean>(false);
  const [goodtxt, setGoodtxt] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.2);
  const [playing, setPlaying] = useState<boolean>(false);
  const [player, setPlayer] = useState<Player>(defaultPlayer);
  const [gettingname, setGettingname] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const audioRefC = useRef<HTMLAudioElement>(null);
  const [sence1, setSence1] = useState<boolean>(false);
  const savedhandler = () => {
    setSetting(false);
    audioRefC.current?.play().catch(() => {});
    setGoodtxt(true);
    const time = setTimeout(() => {
      setGoodtxt(false);
    }, 5000);
    return () => clearTimeout(time);
  };
  useEffect(() => {
    if (audioRefC.current) {
      audioRefC.current.playbackRate = 2.1;
    }
  }, []);

  // the music follows the switch, wherever it was flipped
  useEffect(() => {
    const music = audioRef.current;
    if (!music) return;
    if (Sound) music.play().catch(() => {});
    else music.pause();
  }, [Sound]);

  const toggleaudio = () => {
    setSound((prev) => !prev);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const started = () => {
    audioRefC.current?.play().catch(() => {});
    setSound(true);
    setPlaying(true);
    const time = setTimeout(() => {
      setGettingname(true);
      setPlaying(false);
    }, 1600);

    return () => clearTimeout(time);
  };
  const abondencreating = () => {
    audioRefC.current?.play().catch(() => {});
    setGettingname(false);
    setPlaying(true);
    const time = setTimeout(() => {
      setPlaying(false);
    }, 1600);
    return () => clearTimeout(time);
  };
  const createdcharchter = () => {
    setGettingname(false);
    setPlaying(true);
    const time = setTimeout(() => {
      setPlaying(false);
      setSence1(true);
    }, 1600);
    return () => clearTimeout(time);
  };
  const endedtext = () => {
    setSence1(false);
    setLevel(0); // a new journey starts at the first boss
    setPlaying(true);
    const time = setTimeout(() => {
      setPlaying(false);
      setIngame(true);
    }, 1600);
    return () => clearTimeout(time);
  };
  //new logic level 0 start here all work before work well done ;
  const [ingame, setIngame] = useState<boolean>(false);
  const [level, setLevel] = useState<number>(0);

  return (
    <div className={styles.mainWrapper}>
      {/* PixelSnow as the ONLY background */}
      <div className={styles.snowBackground}>
        <PixelSnow
          color="#d4af37"
          flakeSize={0.01}
          minFlakeSize={1.25}
          pixelResolution={200}
          speed={1.25}
          density={0.3}
          direction={125}
          brightness={0.45}
        />
      </div>

      {/* Main content - transparent over PixelSnow */}
      {!playing && !ingame && !gettingname && !sence1 && (
        <div className={styles.contentWrapper}>
          <div className={styles.container}>
            <div className={styles.upper}>
              <button
                className={styles.soundbtn}
                onClick={toggleaudio}
                aria-label={Sound ? "Mute audio" : "Unmute audio"}
              >
                {Sound ? <Volume2Icon /> : <VolumeOffIcon />}
              </button>
              <h1 className={styles.gamename} data-text="Last Knight">
                Last Knight
              </h1>
            </div>

            <div className={styles.main}>
              <button className={styles.bigbuttonevents} onClick={started}>
                <i className="fi fi-sr-two-swords"></i>Begin Quest
              </button>
              <button
                className={styles.bigbuttonevents}
                onClick={() => {
                  setHowtoplay(true);
                  audioRefC.current?.play().catch(() => {});
                }}
              >
                <i className="fi fi-bs-book-alt"></i> How To Play
              </button>
              <button
                className={styles.bigbuttonevents}
                onClick={() => {
                  setSetting(true);
                  audioRefC.current?.play().catch(() => {});
                }}
              >
                <i className="fi fi-bs-gears"></i> Settings
              </button>
              <button
                className={styles.bigbuttonevents}
                onClick={() => {
                  audioRefC.current?.play().catch(() => {});
                  window.open("https://remalihamza.vercel.app/", "_blank");
                }}
              >
                <i className="fi fi-ss-user-crown"></i> Visit Kingdom
              </button>
              <button
                className={styles.bigbuttonevents}
                onClick={() => {
                  setQuit(true);
                  audioRefC.current?.play().catch(() => {});
                }}
              >
                <i className="fi fi-sr-entrance"></i>Exit Realm
              </button>
            </div>

            {howtoplay && (
              <div className={styles.modalOverlay}>
                <Howtoplay
                  close={() => {
                    setHowtoplay(false);
                    audioRefC.current?.play().catch(() => {});
                  }}
                />
              </div>
            )}

            {Setting && (
              <div className={styles.modalOverlay}>
                <Settings
                  close={() => {
                    setSetting(false);
                    audioRefC.current?.play().catch(() => {});
                  }}
                  saved={savedhandler}
                  volume={volume}
                  setVolume={setVolume}
                />
              </div>
            )}

            {quit && (
              <div className={styles.modalOverlay}>
                <Quit
                  no={() => {
                    setQuit(false);
                    audioRefC.current?.play().catch(() => {});
                  }}
                  yes={() => {
                    audioRefC.current?.play().catch(() => {});
                    window.open("https://remalihamza.vercel.app/", "_self");
                  }}
                />
              </div>
            )}

            {goodtxt && (
              <Message
                text="Settings Successfully Saved"
                color="green"
                comment="Enjoy your journey, chosen knight"
              />
            )}
          </div>
        </div>
      )}
      {playing && <Loading level={null} />}
      {gettingname && (
        <Getname
          player={player}
          setPlayer={setPlayer}
          Quit={abondencreating}
          Created={createdcharchter}
          clicked={() => audioRefC.current?.play().catch(() => {})}
        />
      )}
      {sence1 && (
        <Textloader
          text={text1}
          endedtext={endedtext}
          clicked={() => audioRefC.current?.play().catch(() => {})}
        />
      )}
      {/**here the is the story line of the charchter  */}

      {/**here should be full Game  = alllevels */}

      {ingame && (
        <Levels
          level={level}
          nextLevel={() => setLevel((prev) => prev + 1)}
          volume={volume}
          setVolume={setVolume}
          sound={Sound}
          setSound={setSound}
          leave={() => setIngame(false)}
          P={player}
        />
      )}

      <audio ref={audioRef} src="/Mainmenu.mp3" loop hidden />
      <audio ref={audioRefC} src="/Click.mp3" hidden />
    </div>
  );
}
