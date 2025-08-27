import { useState } from "react";
import "./App.css";

function App() {
  const [counter, setCounter] = useState(10, 0);
  const addValue = () => {
    setCounter(counter + 1);
  };

  const removeValue = () => {
    setCounter(counter - 1);
  };
  return (
    <>
      <h1>Well come to the counter project</h1>
      <h2>Counter value: {counter}</h2>

      <button onClick={addValue}>Add Value</button>
      <br />

      <button onClick={removeValue} className="margin-top">
        Remove Value
      </button>
    </>
  );
}

export default App;
