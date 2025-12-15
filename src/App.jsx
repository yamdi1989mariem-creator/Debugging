import { useState } from "react";
import Counter from "./components/Counter";
import Display from "./components/Display";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>React Debug Example</h1>
      <Counter count={count} setCount={setCount} />
      <Display value={count} />
    </>
  );
}

export default App;
