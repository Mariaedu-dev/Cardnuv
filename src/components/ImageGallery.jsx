import { useEffect, useRef, useState } from 'react';
import { ILLUSTRATIONS, imageDetails } from '../utils/illustrations.js';
import { readPhoto } from '../utils/photo.js';
import Icon from './Icons.jsx';
export default function ImageGallery({ occasion, selected, onSelect }) {
    const [uploadStatus,setUploadStatus] = useState('');
    const [busy,setBusy] = useState(false);
    const uploadId = useRef(0);
    const input = useRef(null);
    useEffect(() => { return () => {uploadId.current++;}; }, []);
    function choose(image) {uploadId.current++;setBusy(false);setUploadStatus('');onSelect(image);}
    async function upload(event) {
        const file=event.target.files?.[0];event.target.value='';if(!file)return;
        const id=++uploadId.current;setBusy(true);setUploadStatus('Preparando foto…');
        try { const photo=await readPhoto(file);if(id===uploadId.current){onSelect(photo);setUploadStatus('Foto adicionada. Ela permanece neste dispositivo.');} }
        catch(error){if(id===uploadId.current)setUploadStatus(error.message || 'Não foi possível abrir a foto.');}
        finally{if(id===uploadId.current)setBusy(false);}
    }
    const local = Object.values(ILLUSTRATIONS).sort((a,b)=>Number(b.occasion===occasion)-Number(a.occasion===occasion));
    return <section className="surface gallery" aria-labelledby="gallery-title">
        <div className="section-heading"><div><span className="eyebrow">02 / IMAGEM</span><h2 id="gallery-title">Um toque visual</h2></div><Icon name="image" size={24}/></div>
        <p className="muted small">Escolha uma ilustração ou use uma foto sua. As ilustrações funcionam mesmo sem internet.</p>
        <div className="gallery-grid illustration-grid">{local.map(item => <button type="button" key={item.id} className="image-choice" aria-pressed={(selected.kind==='illustration'&&selected.id===item.id)||(selected.kind==='cake'&&item.id==='cake')} onClick={()=>choose({kind:'illustration',id:item.id})}><img src={imageDetails({kind:'illustration',id:item.id},import.meta.env.BASE_URL).url} width={item.width} height={item.height} alt=""/><span>{item.title}</span></button>)}</div>
        <div className="local-options"><button type="button" className="button secondary" aria-pressed={selected.kind==='upload'} disabled={busy} onClick={()=>input.current?.click()}><Icon name="image"/> {busy?'Preparando…':'Adicionar minha foto'}</button><button type="button" className="button secondary" aria-pressed={selected.kind==='none'} onClick={()=>choose({kind:'none'})}>Sem imagem</button></div>
        <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} hidden/>
        <p className="tiny muted">JPG, PNG ou WebP, até 12 MB. A foto é redimensionada sem recorte e guardada apenas no navegador, se houver espaço. Para enviá-la, baixe o cartão em PNG.</p>
        <p role="status" className="small" aria-live="polite">{uploadStatus}</p>
    </section>;
}
