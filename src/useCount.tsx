import { useState } from "react";
function useCount() {
    const [counter, setCounter] = useState(0)
    const c1 = () => {
        setCounter(counter + 1)
        return [counter, c1]
    }
}
export default useCount;