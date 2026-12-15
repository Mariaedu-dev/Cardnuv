const paths = {
    gift: <>
        <rect x="3" y="8" width="18" height="4" rx="1"/>
        <path d="M5 12v9h14v-9M12 8v13M12 8H8.5A2.5 2.5 0 1 1 11 5.5L12 8Zm0 0h3.5A2.5 2.5 0 1 0 13 5.5L12 8Z"/>
    </>,
    access: <>
        <circle cx="12" cy="4" r="2"/>
        <path d="M4 8h16M12 8v6m0 0-4 7m4-7 4 7"/>
    </>,
    sun: <>
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>
    </>,
    moon: <path d="M20.8 13A9 9 0 0 1 11 3.2 9 9 0 1 0 20.8 13Z"/>,
    envelope: <>
        <rect x="3" y="5" width="18" height="14" rx="2"/>
        <path d="m3 7 9 6 9-6"/>
    </>,
    link: <>
        <path d="M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-2 2M14 11a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l2-2"/>
    </>,
    image: <>
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <circle cx="8.5" cy="8.5" r="1.5"/>
        <path d="m21 16-5-5L5 21"/>
    </>,
    download: <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>,
    check: <path d="m5 12 4 4L19 6"/>,
    reset: <>
        <path d="M3 12a9 9 0 1 1 3 7M3 5v7h7"/>
    </>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    edit: <>
        <path d="m14 5 5 5M4 20l4-1L21 6l-5-5L3 14l-1 5 2 1Z"/>
    </>,
};
export default function Icon({ name, size = 20 }) {
    return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        {paths[name]}
    </svg>;
}
