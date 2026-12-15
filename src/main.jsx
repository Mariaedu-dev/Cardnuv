import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
createRoot(document.getElementById('root')).render(<React.StrictMode>
        <App />
    </React.StrictMode>);

// Service worker somente no build de produção: não interfere no HMR do Vite.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register(new URL('./sw.js', document.baseURI))
            .catch(error => console.warn('Não foi possível registrar o PWA:', error));
    });
}
