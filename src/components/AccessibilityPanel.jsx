import Icon from './Icons.jsx';
export const DEFAULT_PREFS = { theme: 'light', font: 100, reduceMotion: false, contrast: false };
export function normalizePrefs(value) {
    return { theme: value?.theme === 'dark' ? 'dark' : 'light', font: [100, 112, 125, 150, 175, 200].includes(value?.font) ? value.font : 100, reduceMotion: value?.reduceMotion === true, contrast: value?.contrast === true };
}
export default function AccessibilityPanel({ prefs, onChange, onClose }) {
    const change = (key, value) => onChange(old => ({ ...old, [key]: value }));
    const sizes = [100, 112, 125, 150, 175, 200], index = sizes.indexOf(prefs.font);
    return <aside className="access-panel surface" id="access-panel" aria-labelledby="access-heading">

        <div className="section-heading">
            <div>
                <span className="eyebrow">PREFERÊNCIAS</span>
                <h2 id="access-heading">Acessibilidade</h2>
            </div>
            <button type="button" className="icon-button" aria-label="Fechar acessibilidade" onClick={onClose}>
                <Icon name="close"/>
            </button>
        </div>

        <p className="muted small">Adapte a experiência às suas necessidades.</p>

        <fieldset>
            <legend>Tamanho do texto</legend>
            <div className="font-controls">
                <button disabled={index === 0} onClick={() => change('font', sizes[index - 1])} aria-label="Diminuir tamanho do texto">A−</button>
                <output aria-live="polite">{prefs.font}%</output>
                <button disabled={index === sizes.length - 1} onClick={() => change('font', sizes[index + 1])} aria-label="Aumentar tamanho do texto">A+</button>
            </div>
        </fieldset>

        <fieldset>
            <legend>Tema da interface</legend>
            <div className="two-options">
                <button aria-pressed={prefs.theme === 'light'} onClick={() => change('theme', 'light')}><Icon name="sun"/> Claro</button>
                <button aria-pressed={prefs.theme === 'dark'} onClick={() => change('theme', 'dark')}><Icon name="moon"/> Escuro</button>
            </div>
        </fieldset>

        <label className="toggle-line">
            <span>Alto contraste</span>
            <input type="checkbox" checked={prefs.contrast} onChange={e => change('contrast', e.target.checked)}/>
        </label>

        <label className="toggle-line">
            <span>Reduzir animações</span>
            <input type="checkbox" checked={prefs.reduceMotion} onChange={e => change('reduceMotion', e.target.checked)}/>
        </label>

        <button className="button secondary full" onClick={() => onChange(DEFAULT_PREFS)}><Icon name="reset"/> Restaurar padrão</button>

        <p className="muted tiny">Suas preferências ficam neste navegador. A configuração do sistema para reduzir movimento também é respeitada.</p>

    </aside>;
}
