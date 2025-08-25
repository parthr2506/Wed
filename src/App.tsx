import { useState } from "react";

const App = () => {
  const [isOn, toggle] = useToggle();
  return (
    <div>
      <button onClick={() => toggle()}>{isOn ? "ON" : "OFF"}</button>;

    </div>
  )
}

export default App


function useToggle(initialValue = false): [boolean, () => void] {
  const [state, setState] = useState(initialValue);
  const toggle = () => setState(prev => !prev);
  return [state, toggle];
}
