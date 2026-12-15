import { useState, useRef, useEffect } from 'react';
import useInstallPrompt from '../hooks/useInstallPrompt.js';
import Icon from './Icons.jsx';
export default function InstallButton() {
    const { installed, install } = useInstallPrompt();
    const [help, setHelp] = useState(false);
    const [busy, setBusy] = useState(false);
    const dialog = useRef(null);
    useEffect(() => {
        if (help && !dialog.current?.open) dialog.current?.showModal();
    }, [help]);
    async function handleClick() {
        setBusy(true);
        const outcome = await install();
        setBusy(false);
        if (outcome === 'unavailable') setHelp(true);
    }
    return <>
        <button type="button" className="button secondary install-button" disabled={busy || installed} onClick={handleClick}>
            <Icon name={installed ? 'check' : 'download'}/><span>{installed ? 'Instalado' : 'Instalar app'}</span>
        </button>
        <dialog ref={dialog} className="install-dialog surface" aria-labelledby="install-heading" onClose={() => setHelp(false)}>
            <div className="section-heading"><h2 id="install-heading">Instalar o Cardnuv</h2><button className="icon-button" onClick={() => dialog.current.close()} aria-label="Fechar"><Icon name="close"/></button></div>
            <p>Se o navegador oferecer instalação, use uma das opções abaixo.</p>
            <ul><li><strong>Chrome / Edge:</strong> procure o ícone de instalação na barra de endereço ou no menu.</li><li><strong>iPhone / iPad:</strong> no Safari, toque em Compartilhar e em Adicionar à Tela de Início.</li></ul>
            <p className="small muted">No desenvolvimento, teste a versão de produção com npm run build e npm run preview. A disponibilidade depende do navegador e de HTTPS ou localhost.</p>
            <button className="button primary full" onClick={() => dialog.current.close()}>Entendi</button>
        </dialog>
    </>;
}
