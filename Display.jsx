import styles from './Display.module.css';
const Display = () => {
  return (
    <input id="display" type="text" readOnly className={styles.display} />
  );
};

export default Display;
