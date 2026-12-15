import { useEffect, useRef, useState } from 'react';
import { exportCard } from '../utils/exportCard.js';
import { downloadPng } from '../utils/download.js';
import Icon from './Icons.jsx';

export default function ExportButton({ card, validate }) {
    const [busy, setBusy] = useState(false);
    const [notice, setNotice] = useState('');
    const generation = useRef(0);
    useEffect(() => {
        generation.current++;
        setBusy(false);
        setNotice('');
        return () => { generation.current++; };
    }, [card]);

    async function download() {
        if (validate && !validate()) return;
        const id = ++generation.current;
        setBusy(true);
        setNotice('');
        try {
            const blob = await exportCard(card, import.meta.env.BASE_URL);
            if (id !== generation.current) return;
            downloadPng(blob);
        } catch (error) {
            if (id === generation.current) setNotice(error.message || 'Não foi possível baixar a imagem.');
        } finally {
            if (id === generation.current) setBusy(false);
        }
    }
    return <div className="export-actions">
        <button className="button primary full" onClick={download} disabled={busy} aria-busy={busy}>
            <Icon name="download"/>{busy ? 'Gerando imagem…' : 'Baixar imagem'}
        </button>
        {notice && <p role="status" className="small status">{notice}</p>}
    </div>;
}
