import { useState } from 'react';

function useToggle(initial = false) {
    const [state, setState] = useState(initial)
    const Change = () => {
        setState(prev => !prev);
    }
    return (
        [state, Change]
    );
};

export default useToggle
