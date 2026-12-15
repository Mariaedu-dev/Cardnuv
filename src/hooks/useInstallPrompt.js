import { useEffect, useState } from 'react';
// Captura o evento antes da primeira renderização do React.
let pendingPrompt = null;
const subscribers = new Set();
function notify() { subscribers.forEach(fn => fn()); }
window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    pendingPrompt = event;
    notify();
});
window.addEventListener('appinstalled', () => { pendingPrompt = null; notify(); });
export default function useInstallPrompt() {
    const standalone = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    const [installed, setInstalled] = useState(standalone);
    const [available, setAvailable] = useState(() => !!pendingPrompt);
    useEffect(() => {
        const sync = () => { setAvailable(!!pendingPrompt); setInstalled(old => old || standalone()); };
        const onInstall = () => setInstalled(true);
        const media = window.matchMedia('(display-mode: standalone)');
        subscribers.add(sync);
        window.addEventListener('appinstalled', onInstall);
        media.addEventListener('change', sync);
        sync();
        return () => { subscribers.delete(sync); window.removeEventListener('appinstalled', onInstall); media.removeEventListener('change', sync); };
    }, []);
    async function install() {
        if (!pendingPrompt) return 'unavailable';
        const prompt = pendingPrompt;
        pendingPrompt = null;
        notify();
        try {
            await prompt.prompt();
            const { outcome } = await prompt.userChoice;
            return outcome;
        } catch { return 'unavailable'; }
    }
    return { installed, available, install };
}
