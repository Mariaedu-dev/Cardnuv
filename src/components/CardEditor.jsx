import { defaultIllustration } from "../utils/illustrations.js";
import { OCCASIONS, PALETTES, LIMITS } from '../utils/card.js';
export default function CardEditor({ card, onChange, errors, onReset }) {
    const change = (field, value) => onChange(old => ({ ...old, [field]: value }));
    return <section className="surface editor" aria-labelledby="editor-title">

        <div className="section-heading">
            <div>
                <span className="eyebrow">01 / PERSONALIZAÇÃO</span>
                <h2 id="editor-title">Sua mensagem, do seu jeito</h2>
            </div>
            <button className="text-button" onClick={onReset} type="button">Recomeçar</button>
        </div>

        <label htmlFor="occasion">Ocasião</label>
        <select id="occasion" value={card.occasion} onChange={e => { const occasion = e.target.value; onChange(old => ({ ...old, occasion, image: ['cake','illustration'].includes(old.image.kind) ? defaultIllustration(occasion) : old.image, message: old.message === OCCASIONS[old.occasion].message ? OCCASIONS[occasion].message : old.message })); }}>
            {Object.entries(OCCASIONS).map(([key, item]) => <option key={key} value={key}>
                {item.label}
            </option>)}
        </select>

        <div className="field-pair">
            <div>
                <label htmlFor="recipient">Para <span className="required">*</span></label>
                <input id="recipient" value={card.recipient} maxLength={LIMITS.recipient} onChange={e => change('recipient', e.target.value)} placeholder="Nome de quem vai receber" required aria-invalid={!!errors.recipient} aria-describedby={errors.recipient ? 'recipient-error' : undefined}/>
                {errors.recipient && <p className="error" id="recipient-error">
                    {errors.recipient}
                </p>}
            </div>
            <div>
                <label htmlFor="sender">De</label>
                <input id="sender" value={card.sender} maxLength={LIMITS.sender} onChange={e => change('sender', e.target.value)} placeholder="Seu nome (opcional)"/>
            </div>
        </div>

        <div className="label-line">
            <label htmlFor="message">Mensagem <span className="required">*</span></label>
            <span className="muted tiny" id="message-count">{card.message.length}/{LIMITS.message}</span>
        </div>
        <textarea id="message" rows="5" maxLength={LIMITS.message} required value={card.message} onChange={e => change('message', e.target.value)} aria-invalid={!!errors.message} aria-describedby={`message-count${errors.message ? ' message-error' : ''}`}/>
        {errors.message && <p className="error" id="message-error">
            {errors.message}
        </p>}

        <fieldset>
            <legend>Cor do cartão</legend>
            <div className="palette-list">
                {Object.entries(PALETTES).map(([key, label]) => <button key={key} type="button" className={`palette-option ${key}`} aria-pressed={card.palette === key} onClick={() => change('palette', key)}>
                    <span className="swatch" aria-hidden="true">
                        {card.palette === key ? '✓' : ''}
                    </span>
                    {label}
                </button>)}
            </div>
        </fieldset>

    </section>;
}
