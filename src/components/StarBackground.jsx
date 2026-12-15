// Valores determinísticos: não mudam quando o editor é renderizado novamente.
const stars = Array.from({ length: 22 }, (_, i) => ({
    left: `${(i * 37 + 7) % 100}%`,
    '--star-size': `${8 + (i * 7) % 13}px`,
    '--star-duration': `${14 + (i * 3) % 13}s`,
    '--star-delay': `-${(i * 11) % 24}s`,
    '--star-drift': `${(i % 2 ? 1 : -1) * (12 + i % 6 * 7)}px`,
}));
export default function StarBackground() {
    return <div className="star-background" aria-hidden="true">
        {stars.map((style, i) => <span key={i} style={style}>{i % 3 ? '✦' : '✧'}</span>)}
    </div>;
}
