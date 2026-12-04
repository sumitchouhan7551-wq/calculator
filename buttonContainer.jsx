import styles from './buttonContainer.module.css';

const buttonLabels = [
  "1", "2", "3", "+",
  "4", "5", "6", "-",
  "7", "8", "9", "*",
  "0", "C", "=", "/"
];

const ButtonContainer = () => {
  return (
    <div className={styles.buttonsContainer}>
      {buttonLabels.map((label, idx) => (
        <button key={idx} className={styles.button}>
          {label}
        </button>
      ))}
    </div>
  );
};

export default ButtonContainer; 