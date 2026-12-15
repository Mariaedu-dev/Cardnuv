import { useEffect, useState } from 'react';
import { OCCASIONS } from '../utils/card.js';
import Icon from './Icons.jsx';
import { imageDetails } from '../utils/illustrations.js';
function CardImage({ image }) {
    const [failed, setFailed] = useState(false);
    if (image.kind === 'none')
        return null;
    if (failed)
        return <p className="image-fallback small">Imagem indisponível. A mensagem continua acessível.</p>;
    const details = imageDetails(image, import.meta.env.BASE_URL);
    if (!details) return null;
    const {width,height} = details;
    const local = image.kind === 'illustration' || image.kind === 'cake';
    return <figure className="card-figure">
        <div className={`photo-frame ${local ? 'local' : 'remote'}`} style={{ '--ratio': `${width} / ${height}`, '--frame-width': `${Math.min(24, 12 * width / height)}rem` }}>
            <img src={details.url} width={width} height={height} alt={details.title} onError={() => setFailed(true)} referrerPolicy="no-referrer"/>
        </div>
    </figure>;
}
export default function CardPreview({ card, recipientMode = false }) {
    const [open, setOpen] = useState(!recipientMode);
    const [burst, setBurst] = useState(0);
    useEffect(() => { if (!burst)
        return; const timer = setTimeout(() => setBurst(0), 3600); return () => clearTimeout(timer); }, [burst]);
    const occasion = OCCASIONS[card.occasion];
    return <section className="preview-section" aria-labelledby="preview-title">
        <div className="preview-header">
            <div>
                <span className="eyebrow">
                    {recipientMode ? 'UM GESTO ESPECIAL' : '03 / PRÉVIA AO VIVO'}
                </span>
                <h2 id="preview-title">
                    {recipientMode ? 'Você recebeu um cartão!' : 'Assim vai ficar seu cartão'}
                </h2>
            </div>
            {!recipientMode && <span className="live-label"><span /> Ao vivo</span>}
        </div>

        <div className={`card-stage ${card.palette}`}>

            <div className="stage-deco" aria-hidden="true">✦</div>
            <div className="stage-deco second" aria-hidden="true">✧</div>

            <div className="paper" id="card-content" hidden={!open}>

                <span className="card-kicker">
                    {occasion.symbol}
                    {occasion.label.toUpperCase()}
                    {occasion.symbol}
                </span>

                <CardImage key={card.image.url || card.image.id || card.image.kind} image={card.image}/>

                <h3>
                    {occasion.title}
                </h3>
                <p className="card-recipient">
                    {card.recipient.trim() ? `Para ${card.recipient}` : 'Para alguém especial'}
                </p>
                <p className="card-message">
                    {card.message || 'Sua mensagem aparece aqui.'}
                </p>
                {card.sender.trim() && <p className="signature">Com carinho, {card.sender}</p>}
                <div className="card-ornament" aria-hidden="true">✦ ─── ♡ ─── ✦</div>

            </div>

            {!open && <div className="closed-envelope">
                <div className="envelope-art" aria-hidden="true">
                    <span>♡</span>
                </div>
                <p>
                    {card.sender ? `Uma surpresa de ${card.sender}` : 'Uma surpresa para você'}
                </p>
            </div>}

            <button className="button stage-button" aria-expanded={open} aria-controls="card-content" onClick={() => { setOpen(!open); if (!open)
        setBurst(n => n + 1);
    else
        setBurst(0); }}>
                <Icon name="envelope"/>
                {open ? 'Fechar envelope' : 'Abrir cartão'}
            </button>

            {burst > 0 && <div key={burst} className="confetti" aria-hidden="true">
                {Array.from({ length: 28 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, background: ['#c7a0f0', '#f0a0aa', '#f7c75e', '#71c6ae'][i % 4], animationDelay: `${(i % 7) * .09}s`, animationDuration: `${2 + (i % 5) * .2}s` }}/>)}
            </div>}

        </div>

        {!recipientMode && <p className="preview-note muted small"><Icon name="envelope" size={17}/> Experimente abrir e fechar o envelope antes de compartilhar.</p>}

    </section>;
}
