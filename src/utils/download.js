// Solicita o download nativo sem criar um segundo botão na interface.
export function downloadPng(blob, { doc = document, urls = URL, schedule = setTimeout } = {}) {
    const url = urls.createObjectURL(blob);
    const anchor = doc.createElement('a');
    anchor.href = url;
    anchor.download = 'cardnuv-cartao.png';
    anchor.hidden = true;
    try {
        doc.body.appendChild(anchor);
        anchor.click();
    } finally {
        anchor.remove();
        // Mantém a URL viva enquanto o navegador inicia o download.
        schedule(() => urls.revokeObjectURL(url), 60000);
    }
}
