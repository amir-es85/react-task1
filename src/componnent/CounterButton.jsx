import { useState } from "react";

export default function CounterButton() {
  const [counter, setCounter] = useState(0);

  function clickHandler() {
    setCounter(counter + 1);
  }

  return (
    <div>
      <h2>{counter}</h2>
      <button onClick={clickHandler}>Increase</button>
      <button onClick={() => setCounter(0)}>Reset</button>
    </div>
  );
}