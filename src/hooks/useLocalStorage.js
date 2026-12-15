import { useEffect, useState } from 'react';
export default function useLocalStorage(key, initialValue, normalize = value => value) {
    const [value, setValue] = useState(() => {
        try {
            const saved = localStorage.getItem(key);
            return saved === null ? initialValue : normalize(JSON.parse(saved));
        }
        catch {
            return initialValue;
        }
    });
    useEffect(() => { try {
        localStorage.setItem(key, JSON.stringify(value));
    }
    catch { /* O navegador pode bloquear o armazenamento. */ } }, [key, value]);
    return [value, setValue];
}
