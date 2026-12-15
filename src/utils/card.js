import { ILLUSTRATIONS } from "./illustrations.js";
export const OCCASIONS = {
    birthday: { label: 'Aniversário', title: 'Feliz aniversário!', message: 'Que seu novo ciclo seja cheio de alegria, boas surpresas e sonhos realizados.', symbol: '✦' },
    thanks: { label: 'Agradecimento', title: 'Muito obrigado!', message: 'Sua presença faz a diferença. Obrigado por tudo e por tornar os dias mais especiais.', symbol: '❋' },
    celebration: { label: 'Conquista', title: 'Parabéns pela conquista!', message: 'Que esta vitória seja apenas o começo de muitas realizações. Você merece celebrar!', symbol: '✧' },
    affection: { label: 'Carinho', title: 'Com muito carinho', message: 'Um pequeno gesto para lembrar o quanto você é especial. Que seu dia seja cheio de coisas boas.', symbol: '♡' },
};
export const PALETTES = { lavender: 'Lavanda', peach: 'Pêssego', mint: 'Menta', blue: 'Azul' };
export const DEFAULT_CARD = { occasion: 'birthday', recipient: '', sender: '', message: OCCASIONS.birthday.message, palette: 'lavender', image: { kind: 'cake' } };
export const LIMITS = { recipient: 60, sender: 60, message: 500 };
const clampText = (value, max) => typeof value === 'string' ? value.slice(0, max) : '';
const own = (obj, key) => Object.hasOwn(obj, key);
export function normalizeImage(image) {
    if (image?.kind === 'cake' || image?.kind === 'none')
        return { kind: image.kind };
    if (image?.kind === 'illustration' && own(ILLUSTRATIONS, image.id)) return {kind: 'illustration', id: image.id};
    if (image?.kind === 'upload') {
        const {url, width, height} = image;
        if (typeof url === 'string' && url.length <= 1_800_000 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(url) && Number.isInteger(width) && Number.isInteger(height) && width > 0 && height > 0 && width <= 1600 && height <= 1600) return {kind: 'upload', url, width, height, title: clampText(image.title, 160) || 'Foto personalizada'};
        return {kind: 'none'};
    }
    // Imagens externas de versões anteriores não são mais carregadas.
    return { kind: 'none' };
}
export function normalizeCard(value = {}) {
    const input = value && typeof value === 'object' ? value : {};
    return { occasion: own(OCCASIONS, input.occasion) ? input.occasion : 'birthday', recipient: clampText(input.recipient, LIMITS.recipient), sender: clampText(input.sender, LIMITS.sender), message: clampText(input.message, LIMITS.message), palette: own(PALETTES, input.palette) ? input.palette : 'lavender', image: normalizeImage(input.image) };
}
export function validateCard(card) {
    const errors = {};
    if (!card.recipient.trim())
        errors.recipient = 'Informe para quem é o cartão.';
    if (!card.message.trim())
        errors.message = 'Escreva uma mensagem.';
    return errors;
}
export function makeShareUrl(card, currentUrl) {
    if (card.image?.kind === 'upload') throw new Error('Fotos pessoais não são incluídas em links. Baixe o PNG.');
    const url = new URL(currentUrl);
    url.search = '';
    url.hash = new URLSearchParams({ card: JSON.stringify({ v: 1, ...normalizeCard(card) }) }).toString();
    return url.href;
}
export function readShareHash(hash) {
    const params = new URLSearchParams(hash.replace(/^#/, ''));
    if (!params.has('card'))
        return { card: null, error: false };
    try {
        const raw = params.get('card');
        if (raw.length > 16000)
            throw Error('Link muito longo');
        const parsed = JSON.parse(raw);
        if (parsed?.v !== 1)
            throw Error('Versão incompatível');
        if (parsed.image?.kind === "upload") throw Error("Imagem pessoal em link");
        const card = normalizeCard(parsed);
        if (Object.keys(validateCard(card)).length)
            throw Error('Cartão incompleto');
        return { card, error: false };
    }
    catch {
        return { card: null, error: true };
    }
}
