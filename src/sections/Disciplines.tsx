'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Imágenes de Unsplash representativas de cada disciplina
const disciplinas = [
    {
        nombre: 'Fuerza',
        descripcion: 'Barras, mancuernas y máquinas guiadas. Construcción muscular progresiva.',
        emoji: '🔩',
        size: 'large', // ocupa 2 columnas
        color: 'var(--color-accent)',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80&auto=format',
    },
    {
        nombre: 'Cardio',
        descripcion: 'Cintas, bikes y rowers de alta gama. Quemá más, más rápido.',
        emoji: '⚡',
        size: 'small',
        color: '#FF6B35',
        image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80&auto=format',
    },
    {
        nombre: 'HIIT',
        descripcion: 'Intervalos de alta intensidad. Resultados en la mitad del tiempo.',
        emoji: '🔥',
        size: 'small',
        color: '#FF3F3F',
        image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=600&q=80&auto=format',
    },
    {
        nombre: 'Recuperación',
        descripcion: 'Zona de stretching, foam rolling y sauna. Tu cuerpo lo necesita.',
        emoji: '💧',
        size: 'medium',
        color: '#4FC3F7',
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80&auto=format',
    },
    {
        nombre: 'Funcional',
        descripcion: 'TRX, kettlebells, cajas y cuerdas. Movimiento real, fuerza real.',
        emoji: '🎯',
        size: 'medium',
        color: '#CE93D8',
        image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600&q=80&auto=format',
    },
    {
        nombre: 'Yoga & Movilidad',
        descripcion: 'Sala dedicada. Recuperá el rango de movimiento que el metal te quitó.',
        emoji: '🧘',
        size: 'small',
        color: '#80CBC4',
        image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80&auto=format',
    },
];

export default function DisciplinesSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const titleRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Reveal del título al entrar en pantalla
        const title = titleRef.current;
        if (!title) return;

        gsap.fromTo(
            title.querySelectorAll('.reveal-line'),
            { y: '105%' },
            {
                y: '0%',
                duration: 1,
                stagger: 0.1,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 75%',
                },
            }
        );

        // Cards aparecen en stagger
        gsap.fromTo(
            '.disc-card',
            { y: 40, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.08,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 60%',
                },
            }
        );
    }, []);

    // Efecto spotlight: gradiente radial que sigue al mouse
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, accentColor: string) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        // Aplicar spotlight en el overlay, no en el fondo de imagen
        const overlay = card.querySelector('.card-overlay') as HTMLElement;
        if (overlay) {
            overlay.style.background = `radial-gradient(circle 250px at ${x}px ${y}px, ${accentColor}30, rgba(10,10,10,0.85) 70%)`;
        }
        card.style.borderColor = `${accentColor}60`;
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        const overlay = card.querySelector('.card-overlay') as HTMLElement;
        if (overlay) {
            overlay.style.background = 'linear-gradient(to top, rgba(10,10,10,0.92) 10%, rgba(10,10,10,0.6) 50%, rgba(10,10,10,0.4) 100%)';
        }
        card.style.borderColor = 'var(--color-border)';
        // Volver a escala normal
        gsap.to(card, { scale: 1, duration: 0.3, ease: 'power2.out' });
        const img = card.querySelector('.card-bg') as HTMLElement;
        if (img) gsap.to(img, { scale: 1, duration: 0.6, ease: 'power2.out' });
    };

    return (
        <section
            ref={sectionRef}
            id="disciplinas"
            style={{
                padding: 'clamp(5rem, 10vw, 9rem) clamp(1.5rem, 5vw, 4rem)',
                background: 'var(--color-bg)',
            }}
        >
            {/* Título */}
            <div ref={titleRef} style={{ marginBottom: '3.5rem' }}>
                <p
                    style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.7rem',
                        letterSpacing: '0.3em',
                        textTransform: 'uppercase',
                        color: 'var(--color-accent)',
                        marginBottom: '1rem',
                    }}
                >
                    Nuestras disciplinas
                </p>
                <div style={{ overflow: 'hidden' }}>
                    <h2
                        className="reveal-line skew-on-scroll"
                        style={{
                            fontFamily: 'var(--font-display)',
                            fontWeight: 700,
                            fontSize: 'clamp(2.5rem, 6vw, 5.5rem)',
                            letterSpacing: '-0.03em',
                            lineHeight: 1,
                            color: '#F0F0F0',
                            display: 'block',
                        }}
                    >
                        ELEGÍ TU
                    </h2>
                </div>
                <div style={{ overflow: 'hidden' }}>
                    <h2
                        className="reveal-line skew-on-scroll"
                        style={{
                            fontFamily: 'var(--font-display)',
                            fontWeight: 700,
                            fontSize: 'clamp(2.5rem, 6vw, 5.5rem)',
                            letterSpacing: '-0.03em',
                            lineHeight: 1,
                            color: 'var(--color-accent)',
                            display: 'block',
                        }}
                    >
                        DISCIPLINA.
                    </h2>
                </div>
            </div>

            {/* Bento Grid asimétrico */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gridAutoRows: 'minmax(220px, auto)',
                    gap: '1rem',
                }}
                className="bento-grid"
            >
                {disciplinas.map((disc, i) => {
                    const colSpan =
                        disc.size === 'large' ? 2 : disc.size === 'medium' ? 1 : 1;
                    const rowSpan = disc.size === 'large' ? 2 : 1;

                    return (
                        <div
                            key={disc.nombre}
                            className="disc-card"
                            onMouseMove={(e) => handleMouseMove(e, disc.color)}
                            onMouseLeave={handleMouseLeave}
                            style={{
                                gridColumn: `span ${colSpan}`,
                                gridRow: `span ${rowSpan}`,
                                borderRadius: '16px',
                                border: '1px solid var(--color-border)',
                                transition: 'border-color 0.3s ease, transform 0.3s ease',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'flex-end',
                                position: 'relative',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                opacity: 0, // GSAP lo anima
                                minHeight: disc.size === 'large' ? '380px' : '220px',
                            }}
                            onMouseEnter={(e) => {
                                gsap.to(e.currentTarget, { scale: 1.02, duration: 0.3, ease: 'power2.out' });
                                // Zoom sutil a la imagen
                                const img = e.currentTarget.querySelector('.card-bg') as HTMLElement;
                                if (img) gsap.to(img, { scale: 1.08, duration: 0.6, ease: 'power2.out' });
                            }}
                        >
                            {/* Imagen de fondo */}
                            <div
                                className="card-bg"
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    backgroundImage: `url(${disc.image})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    transition: 'transform 0.6s ease',
                                    willChange: 'transform',
                                }}
                            />

                            {/* Overlay oscuro con gradiente (contenido legible) */}
                            <div
                                className="card-overlay"
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'linear-gradient(to top, rgba(10,10,10,0.92) 10%, rgba(10,10,10,0.6) 50%, rgba(10,10,10,0.4) 100%)',
                                    transition: 'background 0.3s ease',
                                }}
                            />

                            {/* Contenido encima del overlay */}
                            <div
                                style={{
                                    position: 'relative',
                                    zIndex: 2,
                                    padding: disc.size === 'large' ? '2.5rem' : '1.8rem',
                                }}
                            >
                                {/* Número decorativo */}
                                <span
                                    style={{
                                        position: 'absolute',
                                        top: disc.size === 'large' ? '-8rem' : '-4rem',
                                        right: '0.5rem',
                                        fontFamily: 'var(--font-display)',
                                        fontSize: '0.65rem',
                                        color: 'rgba(240,240,240,0.4)',
                                        letterSpacing: '0.15em',
                                    }}
                                >
                                    0{i + 1}
                                </span>


                                <h3
                                    style={{
                                        fontFamily: 'var(--font-display)',
                                        fontWeight: 700,
                                        fontSize: disc.size === 'large' ? 'clamp(1.5rem, 3vw, 2.2rem)' : '1.2rem',
                                        color: '#F0F0F0',
                                        marginBottom: '0.6rem',
                                        letterSpacing: '-0.02em',
                                        textShadow: '0 2px 12px rgba(0,0,0,0.5)',
                                    }}
                                >
                                    {disc.nombre}
                                </h3>
                                <p
                                    style={{
                                        fontFamily: 'var(--font-body)',
                                        fontSize: '0.85rem',
                                        color: 'rgba(240,240,240,0.7)',
                                        lineHeight: 1.6,
                                        maxWidth: disc.size === 'large' ? '380px' : 'none',
                                        textShadow: '0 1px 8px rgba(0,0,0,0.3)',
                                    }}
                                >
                                    {disc.descripcion}
                                </p>
                            </div>

                            {/* Línea de acento inferior */}
                            <div
                                style={{
                                    position: 'absolute',
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    height: '2px',
                                    background: disc.color,
                                    opacity: 0.5,
                                    transition: 'opacity 0.3s',
                                    zIndex: 3,
                                }}
                            />
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
