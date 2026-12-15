import { normalizeImage } from './card.js';
export const MAX_FILE_BYTES = 12 * 1024 * 1024;
export function scaledSize(width, height, max = 1600) {
    if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) throw new Error('Dimensões inválidas.');
    const ratio = Math.min(1, max / Math.max(width, height));
    return {width: Math.max(1, Math.round(width * ratio)), height: Math.max(1, Math.round(height * ratio))};
}
export async function readPhoto(file) {
    if (!file || !['image/jpeg','image/png','image/webp'].includes(file.type)) throw new Error('Escolha uma imagem JPG, PNG ou WebP.');
    if (file.size > MAX_FILE_BYTES) throw new Error('Escolha uma foto de até 12 MB.');
    const url = URL.createObjectURL(file);
    try {
        const img = new Image(); img.src = url; await img.decode();
        const {width,height} = scaledSize(img.naturalWidth,img.naturalHeight);
        const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
        const ctx = canvas.getContext('2d'); if (!ctx) throw new Error('Não foi possível processar a foto.');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0,0,width,height); ctx.drawImage(img,0,0,width,height);
        const data = canvas.toDataURL('image/jpeg', .82);
        const result = normalizeImage({kind:'upload',url:data,width,height,title:'Foto personalizada'});
        if (result.kind !== 'upload') throw new Error('Foto muito complexa. Escolha uma imagem menor.');
        return result;
    } finally { URL.revokeObjectURL(url); }
}
