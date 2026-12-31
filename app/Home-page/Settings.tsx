import styles from './Settings.module.css';
import { FiX, FiVolume2, FiMoon, FiSun } from 'react-icons/fi';
import { useContext } from 'react';
import { ThemeContext } from '../Components/ThemeProvider';

interface Settingsprops {
    close: () => void;
    saved: () => void;
    volume:number;
    setVolume:React.Dispatch<React.SetStateAction<number>>;
}

export default function Settings({ close, saved,volume,setVolume }: Settingsprops) {
    const tcontext = useContext(ThemeContext);
    if (!tcontext) return null;
    const { theme, setTheme } = tcontext;

    return (
        <div className={styles.container}>
            <div className={styles.modal}>
                <button className={styles.closeButton} onClick={close}>
                    <FiX />
                </button>
                
                <div className={styles.header}>
                    <h2 className={styles.title}>Settings</h2>
                </div>
                
                <div className={styles.section}>
                    <h3 className={styles.sectionTitle}>
                        <FiVolume2 /> Music Volume
                    </h3>
                    <input 
                        type="range" 
                        min="0" 
                        max="1" 
                        step={0.01}
                        defaultValue={volume}
                        onChange={(e)=>setVolume(Number(e.target.value))}
                        className={styles.volumeSlider}
                    />   
                </div>
                
                <div className={styles.section}>
                    <h3 className={styles.sectionTitle}>
                        {theme === 'ember' ? <FiSun /> : <FiMoon />} Theme
                    </h3>
                    <div className={styles.themeButtons}>
                        <button 
                            onClick={() => setTheme('ember')}
                            className={`${styles.themeButton} ${theme === 'ember' ? styles.selected : ''}`}
                        >
                            Ember
                        </button>
                        <button 
                            onClick={() => setTheme('frost')}
                            className={`${styles.themeButton} ${theme === 'frost' ? styles.selected : ''}`}
                        >
                            Frost
                        </button>
                    </div>
                </div>
                
                <div className={styles.actionButtons}>
                    <button className={styles.saveButton} onClick={saved}>
                        Save Settings
                    </button>
                    <button className={styles.closeModalButton} onClick={close}>
                        Close
                    </button>
                </div>
            </div>
        </div>
    )
}