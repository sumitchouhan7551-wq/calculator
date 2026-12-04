import Display from "./components/Display";
import ButtonContainer from "./components/buttonContainer";
import styles from "./App.module.css";


function App() {
  return (
    <div className={styles.calculator}>
      <center id="calculator">
        <Display />

       <ButtonContainer />
      </center>
    </div>
  );
}

export default App;




