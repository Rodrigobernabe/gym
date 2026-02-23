'use client';

const links = [
    { label: 'Disciplinas', id: 'disciplinas' },
    { label: 'Instalaciones', id: 'instalaciones' },
    { label: 'Nosotros', id: 'nosotros' },
    { label: 'Planes', id: 'planes' },
];

const social = [
    { label: 'Instagram', href: '#' },
    { label: 'TikTok', href: '#' },
    { label: 'YouTube', href: '#' },
];

export default function Footer() {
    return (
        <footer
            style={{
                background: '#050505',
                borderTop: '1px solid var(--color-border)',
                padding: '4rem clamp(1.5rem, 5vw, 4rem) 2rem',
            }}
        >
            <div
                style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    display: 'grid',
                    gridTemplateColumns: '1fr auto',
                    gap: '3rem',
                    alignItems: 'start',
                    marginBottom: '3rem',
                }}
                className="footer-top"
            >
                {/* Logo y tagline */}
                <div>
                    <div
                        style={{
                            fontFamily: 'var(--font-display)',
                            fontWeight: 700,
                            fontSize: '2rem',
                            color: '#F0F0F0',
                            letterSpacing: '-0.03em',
                            marginBottom: '0.8rem',
                        }}
                    >
                        GYM<span style={{ color: 'var(--color-accent)' }}>FORGE</span>
                    </div>
                    <p
                        style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: '0.9rem',
                            color: 'var(--color-muted)',
                            maxWidth: '320px',
                            lineHeight: 1.6,
                        }}
                    >
                        Entrenamiento de alto rendimiento. Tecnología, metodología y comunidad.
                    </p>
                </div>

                {/* Links */}
                <div style={{ display: 'flex', gap: '4rem' }}>
                    <div>
                        <p
                            style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: '0.65rem',
                                letterSpacing: '0.2em',
                                textTransform: 'uppercase',
                                color: 'var(--color-muted)',
                                marginBottom: '1rem',
                            }}
                        >
                            Secciones
                        </p>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                            {links.map((l) => (
                                <li key={l.id}>
                                    <a
                                        href={`#${l.id}`}
                                        style={{
                                            fontFamily: 'var(--font-body)',
                                            fontSize: '0.85rem',
                                            color: 'var(--color-muted)',
                                            textDecoration: 'none',
                                            transition: 'color 0.2s',
                                        }}
                                        onMouseEnter={(e) => (e.currentTarget.style.color = '#F0F0F0')}
                                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-muted)')}
                                    >
                                        {l.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <p
                            style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: '0.65rem',
                                letterSpacing: '0.2em',
                                textTransform: 'uppercase',
                                color: 'var(--color-muted)',
                                marginBottom: '1rem',
                            }}
                        >
                            Social
                        </p>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                            {social.map((s) => (
                                <li key={s.label}>
                                    <a
                                        href={s.href}
                                        style={{
                                            fontFamily: 'var(--font-body)',
                                            fontSize: '0.85rem',
                                            color: 'var(--color-muted)',
                                            textDecoration: 'none',
                                            transition: 'color 0.2s',
                                        }}
                                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-accent)')}
                                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-muted)')}
                                    >
                                        {s.label} ↗
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Línea + copyright */}
            <div
                style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    borderTop: '1px solid var(--color-border)',
                    paddingTop: '1.5rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}
                className="footer-bottom"
            >
                <p
                    style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.75rem',
                        color: 'var(--color-muted)',
                    }}
                >
                    © 2025 GymForge. Todos los derechos reservados.
                </p>
                <p
                    style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.7rem',
                        letterSpacing: '0.1em',
                        color: 'var(--color-muted)',
                    }}
                >
                    DISEÑADO PARA IR AL MÁXIMO
                </p>
            </div>

            <style>{`
        @media (max-width: 600px) {
          .footer-top {
            grid-template-columns: 1fr !important;
          }
          .footer-bottom {
            flex-direction: column;
            gap: 0.5rem;
            text-align: center;
          }
        }
      `}</style>
        </footer>
    );
}
