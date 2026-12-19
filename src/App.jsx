import { useEffect, useRef, useState } from 'react';
import useLocalStorage from './hooks/useLocalStorage.js';
import { DEFAULT_CARD, normalizeCard, validateCard, makeShareUrl, readShareHash } from './utils/card.js';
import AccessibilityPanel, { DEFAULT_PREFS, normalizePrefs } from './components/AccessibilityPanel.jsx';
import CardEditor from './components/CardEditor.jsx';
import ImageGallery from './components/ImageGallery.jsx';
import CardPreview from './components/CardPreview.jsx';
import Icon from './components/Icons.jsx';
import InstallButton from './components/InstallButton.jsx';
import StarBackground from './components/StarBackground.jsx';
import ExportButton from './components/ExportButton.jsx';
export default function App() {
    const [draft, setDraft] = useLocalStorage('cardnuv.draft.v1', DEFAULT_CARD, normalizeCard);
    const [prefs, setPrefs] = useLocalStorage('cardnuv.prefs.v1', DEFAULT_PREFS, normalizePrefs);
    const [shared, setShared] = useState(() => readShareHash(window.location.hash));
    const [accessOpen, setAccessOpen] = useState(false);
    const [attempted, setAttempted] = useState(false);
    const [shareUrl, setShareUrl] = useState('');
    const [notice, setNotice] = useState('');
    const accessButton = useRef(null);
    const card = shared.card || draft;
    const errors = attempted ? validateCard(draft) : {};
    useEffect(() => { const root = document.documentElement; root.dataset.theme = prefs.theme; root.dataset.contrast = String(prefs.contrast); root.dataset.motion = prefs.reduceMotion ? 'reduce' : 'auto'; root.style.fontSize = `${prefs.font}%`; }, [prefs]);
    useEffect(() => { const onHash = () => setShared(readShareHash(window.location.hash)); window.addEventListener('hashchange', onHash); return () => window.removeEventListener('hashchange', onHash); }, []);
    useEffect(() => { if (accessOpen)
        document.querySelector('#access-panel button')?.focus(); }, [accessOpen]);
    function updateDraft(updater) { setDraft(updater); setShareUrl(''); setNotice(''); }
    function resetDraft() { updateDraft({ ...DEFAULT_CARD }); setAttempted(false); }
    function closeAccess() { setAccessOpen(false); accessButton.current?.focus(); }
    function newCard() { window.history.replaceState(null, '', window.location.pathname + window.location.search); setShared({ card: null, error: false }); }
    function validateDraft() {
        setAttempted(true);
        const invalid = validateCard(draft);
        if (Object.keys(invalid).length) {
            setNotice('Preencha os campos obrigatórios para continuar.');
            document.getElementById(Object.keys(invalid)[0])?.focus();
            return false;
        }
        return true;
    }
    function share() {
        setShareUrl('');
        if (!validateDraft()) return;
        if (draft.image.kind === 'upload') {setNotice('Fotos pessoais não podem ser incluídas no link. Baixe o PNG para enviar o cartão completo.');return;}
        const url = makeShareUrl(draft, window.location.href);
        setShareUrl(url);
        setNotice('');
    }
    return <>
        <StarBackground />
        <a className="skip-link" href="#main" onClick={e => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Pular para o conteúdo</a>
        <header className="site-header">
            <div className="header-inner">
                <a className="brand" href={window.location.pathname} aria-label="Cardnuv, página inicial">
                    <span className="brand-icon">
                        <Icon name="gift" size={23}/>
                    </span>
                    <span>cardnuv<span className="brand-dot">.</span><small>PEQUENOS GESTOS, GRANDES MEMÓRIAS</small></span>
                </a>
                <div className="header-actions">
                    <button className="icon-button theme-button" onClick={() => setPrefs(old => ({ ...old, theme: old.theme === 'dark' ? 'light' : 'dark' }))} aria-label={prefs.theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}>
                        <Icon name={prefs.theme === 'dark' ? 'sun' : 'moon'}/>
                    </button>
                    <InstallButton />
                    <button ref={accessButton} className="button secondary access-trigger" aria-expanded={accessOpen} aria-controls={accessOpen ? 'access-panel' : undefined} onClick={() => accessOpen ? closeAccess() : setAccessOpen(true)}>
                        <Icon name="access"/>
                        <span>Acessibilidade</span>
                    </button>
                </div>
            </div>
        </header>

        <main id="main" className="page" tabIndex={-1}>

            {shared.error && <div role="alert" className="alert">Este link de cartão está inválido ou incompleto. Você pode criar um novo cartão normalmente.</div>}

            <div className={`workspace ${accessOpen ? 'with-access' : ''}`}>
                <div className="main-workspace">

                    {shared.card ? <>
                        <section className="hero received">
                            <span className="hero-tag">✦ UMA MENSAGEM FEITA PARA VOCÊ</span>
                            <h1>Um carinho que chegou até aqui.</h1>
                            <p>Abra seu envelope e descubra a mensagem.</p>
                        </section>
                        <div className="received-preview">
                            <CardPreview key={window.location.hash} card={card} recipientMode/>
                            <ExportButton card={card}/>
                            <button className="button primary full" onClick={newCard}><Icon name="edit"/> Criar meu próprio cartão</button>
                        </div>
                    </> : <>
                        <section className="hero">
                            <div>
                                <span className="hero-tag">✦ CRIE. PERSONALIZE. COMPARTILHE.</span>
                                <h1>Transforme palavras em <em>momentos especiais.</em></h1>
                                <p>Crie um cartão único, escolha os detalhes e envie carinho por um simples link.</p>
                            </div>
                            <div className="hero-art" aria-hidden="true">
                                <span className="hero-spark one">✦</span>
                                <div className="mini-card">
                                    <span>♡</span>
                                    <i />
                                    <i />
                                </div>
                                <div className="mini-envelope"/>
                                <span className="hero-spark two">✧</span>
                            </div>
                        </section>

                        <div className="editor-grid">
                            <div className="editor-stack">
                                <CardEditor card={draft} errors={errors} onChange={updateDraft} onReset={resetDraft}/>
                                <ImageGallery occasion={draft.occasion} selected={draft.image} onSelect={image => updateDraft(old => ({ ...old, image }))}/>
                            </div>
                            <div className="preview-stack">
                                <CardPreview card={draft}/>
                                <section className="surface share-box">
                                    <div>
                                        <span className="eyebrow">04 / COMPARTILHAMENTO</span>
                                        <h2>Pronto para enviar?</h2>
                                        <p className="muted small">Baixe a imagem ou gere um link para enviar.</p>
                                    </div>
                                    <ExportButton card={draft} validate={validateDraft}/>
                                    <button className="button secondary full" onClick={share}><Icon name="link"/> Gerar link</button>
                                    <p role="status" aria-live="polite" className="small status">{notice}</p>
                                    {shareUrl && <div className="generated-link">
                                        <a className="small" href={shareUrl} target="_blank" rel="noopener noreferrer" aria-label="Abrir cartão em outra aba">{shareUrl}</a>
                                        <p className="tiny muted">{['localhost','127.0.0.1','[::1]'].includes(window.location.hostname) ? 'Link local: publique o site para enviar a outras pessoas.' : 'Qualquer pessoa com o link pode ler o cartão.'}</p>
                                    </div>}
                                </section>
                            </div>
                        </div>
                    </>}

                </div>
                {accessOpen && <AccessibilityPanel prefs={prefs} onChange={setPrefs} onClose={closeAccess}/>}
            </div>

        </main>
        <footer className="site-footer">
            <span><strong>cardnuv.</strong> · Feito para aproximar pessoas.</span>
            <span>
  © 2026 Cardnuv · Desenvolvido por{" "}
  <a
    href="https://github.com/Mariaedu-dev"
    target="_blank"
    rel="noopener noreferrer"
  >
    Mariaedu-dev
  </a>
</span>
        </footer>

        {!accessOpen && <button className="floating-access" aria-label="Abrir painel lateral de acessibilidade" onClick={() => setAccessOpen(true)}>
            <Icon name="access" size={23}/>
        </button>}

    </>;
}
