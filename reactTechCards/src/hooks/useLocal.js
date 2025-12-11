import { useEffect, useState } from 'react';

function useLocalStorage(key, initialValue) {
    const [state, setState] = useState(() => {
        try {
            const saved = localStorage.getItem(key);
            if (saved !== null) return JSON.parse(saved);
        } catch (err) {
            console.error('useLocalStorage: read error', err);
        }
        return typeof initialValue === 'function' ? initialValue() : initialValue;
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(state));
        } catch (err) {
            console.error('useLocalStorage: write error', err);
        }
    }, [key, state]);

    return [state, setState];
}

export default useLocalStorage;