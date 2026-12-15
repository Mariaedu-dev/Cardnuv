import { OCCASIONS } from './card.js';
import { imageDetails } from './illustrations.js';
const colors = {lavender:['#e9def9','#fffcff','#563282'],peach:['#fae0d3','#fffaf6','#88452d'],mint:['#dceee4','#fbfffc','#265d48'],blue:['#dbe8f9','#fbfdff','#31598b']};
export function wrapText(text, measure, max) {
    const lines=[];
    for(const paragraph of String(text).split('\n')) {
        let line='';
        for(const word of paragraph.split(/\s+/).filter(Boolean)) {
            const candidate=line?`${line} ${word}`:word;
            if(measure(candidate)<=max){line=candidate;continue;}
            if(line){lines.push(line);line='';}
            for(const char of Array.from(word)) {
                if(line&&measure(line+char)>max){lines.push(line);line='';}
                line+=char;
            }
        }
        lines.push(line);
    }
    return lines;
}
export function fitImage(width,height,maxWidth,maxHeight){const scale=Math.min(maxWidth/width,maxHeight/height);return {width:width*scale,height:height*scale};}
async function loadImage(details) {
    const img=new Image();img.referrerPolicy='no-referrer';img.src=details.url;
    let timer;
    try {await Promise.race([img.decode(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('Tempo de carregamento excedido.')),15000);})]);return img;}
    catch {throw new Error('Não foi possível abrir a imagem do cartão.');}
    finally {clearTimeout(timer);}
}
export async function exportCard(card,base='./') {
    const details=imageDetails(card.image,base);
    const image=details?await loadImage(details):null;
    const canvas=document.createElement('canvas');const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Exportação indisponível neste navegador.');
    const [stage,paper,ink]=colors[card.palette]||colors.lavender,occasion=OCCASIONS[card.occasion];
    const width=1080,inner=820;
    const blocks=[];let y=155;
    function text(value,font,color,lineHeight,gap=0){ctx.font=font;const lines=wrapText(value,t=>ctx.measureText(t).width,inner);blocks.push({type:'text',font,color,lines,y,lineHeight});y+=lineHeight*lines.length+gap;}
    text(`${occasion.symbol}  ${occasion.label.toUpperCase()}  ${occasion.symbol}`,'700 30px Arial',ink,42,24);
    if(image){const local=['cake','illustration'].includes(card.image.kind);const size=fitImage(image.naturalWidth,image.naturalHeight,local?320:820,local?300:600);blocks.push({type:'image',y,...size});y+=size.height+26;}
    text(occasion.title,'600 64px Georgia',ink,77,18);
    text(`Para ${card.recipient.trim()||'alguém especial'}`,'700 39px Arial',ink,51,26);
    text(card.message||'Sua mensagem aparece aqui.','40px Arial','#30263a',62,24);
    if(card.sender.trim())text(`Com carinho, ${card.sender}`,'700 36px Arial',ink,49,24);
    text('✦ ─── ♡ ─── ✦','36px Arial',ink,48,12);
    canvas.width=width;canvas.height=Math.max(1080,Math.ceil(y+145));
    ctx.fillStyle=stage;ctx.fillRect(0,0,width,canvas.height);ctx.fillStyle=paper;ctx.beginPath();ctx.roundRect(65,65,width-130,canvas.height-130,38);ctx.fill();
    ctx.textAlign='center';ctx.textBaseline='top';
    for(const block of blocks){if(block.type==='image'){ctx.drawImage(image,(width-block.width)/2,block.y,block.width,block.height);}else{ctx.font=block.font;ctx.fillStyle=block.color;block.lines.forEach((line,i)=>ctx.fillText(line,width/2,block.y+i*block.lineHeight));}}
    return new Promise((resolve,reject)=>{try{canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('Não foi possível gerar o PNG.')),'image/png');}catch{reject(new Error('Não foi possível exportar o cartão neste navegador.'));}});
}
