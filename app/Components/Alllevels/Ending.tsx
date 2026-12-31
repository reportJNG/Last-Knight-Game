import styles from './Ending.module.css'
interface Endingprops{
        level:number;
        bossname:string;
        beginnew:()=>void;
        combatstat:number;
        finish:()=>void;
    }
export default function Ending({level,bossname,beginnew,combatstat,finish}:Endingprops){
    const goodTexts: string[] = [
    "You fought well. The boss never stood a chance.",
    "Victory is yours. That was a clean kill.",
    "Well done! You defeated the boss with pure skill.",
    "Impressive fight. The boss has fallen.",
    "Nice one! You crushed the boss like a legend."];

    const badTexts: string[] = [
    "You fought bravely, but the boss was stronger.",
    "Defeat… the boss proved too powerful this time.",
    "So close! The boss barely survived and finished you.",
    "You were not ready. The boss shows no mercy.",
    "The boss wins. Train harder and try again."
    ];
    const Handler = () =>{
    setTimeout(() => {
        beginnew(); //start new journey fight
    }, 4000);
    }
    // the last boss has nothing after him yet, so a win returns to the menu
    const finalwin = level===4 && combatstat===0;
    const sendtoending= () =>{
        setTimeout(() => {
        finish();
        }, 1000);
    }
    return(
        <div className={styles.container}>
        {!finalwin&&
        <div className={styles.normalboss}>
            <div className={styles.bosstitle}>{combatstat===0?`You Killed ${bossname}`:`You Died To ${bossname}`}
            <p className={styles.description}>
            {combatstat===0?goodTexts[level]:badTexts[level]}
            </p>   
            </div>
            <button className={styles.btn} onClick={Handler}>Explore</button></div>}
        
        {finalwin&&
        <div className={styles.finalboss}>
            <div className={styles.bosstitle}>{combatstat===0?`You Killed  ${bossname}`:`You Died To ${bossname}`}
            <p className={styles.description}>
            {combatstat===0?goodTexts[level]:badTexts[level]}
            </p>   
            </div>
            <button className={styles.btn} onClick={sendtoending}>Bonfire</button>
            </div>}</div>)}