'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Imágenes B&W de instalaciones (Unsplash)
const fotos = [
    { src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80', alt: 'Área de pesas libres' },
    { src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80', alt: 'Máquinas cardio' },
    { src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=80', alt: 'Zona funcional' },
    { src: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&q=80', alt: 'Sala de spinning' },
    { src: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=600&q=80', alt: 'Área de recuperación' },
    { src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80', alt: 'Zona CrossFit' },
];

export default function FacilitiesSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const track1Ref = useRef<HTMLDivElement>(null);
    const track2Ref = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLDivElement>(null);
    const isPaused = useRef(false);

    useEffect(() => {
        // Reveal del título
        gsap.fromTo(
            titleRef.current?.querySelectorAll('.reveal-line') ?? [],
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

        // Marquee: animación CSS infinita (sin GSAP para performance)
        // La velocidad se controla con CSS animation-duration
    }, []);

    const pauseMarquee = () => { isPaused.current = true; };
    const resumeMarquee = () => { isPaused.current = false; };

    return (
        <section
            ref={sectionRef}
            id="instalaciones"
            data-cursor="drag"
            style={{
                padding: 'clamp(5rem, 10vw, 9rem) 0',
                background: '#0D0D0D',
                overflow: 'hidden',
            }}
        >
            {/* Título */}
            <div
                ref={titleRef}
                style={{ padding: '0 clamp(1.5rem, 5vw, 4rem)', marginBottom: '3rem' }}
            >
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
                    Nuestras instalaciones
                </p>
                <div style={{ overflow: 'hidden' }}>
                    <h2
                        className="reveal-line"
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
                        ESPACIOS QUE
                    </h2>
                </div>
                <div style={{ overflow: 'hidden' }}>
                    <h2
                        className="reveal-line"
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
                        INSPIRAN.
                    </h2>
                </div>
            </div>

            {/* Carrusel Marquee — Fila 1 (izquierda → derecha) */}
            <div
                style={{ overflow: 'hidden', marginBottom: '1rem' }}
                onMouseEnter={pauseMarquee}
                onMouseLeave={resumeMarquee}
            >
                <div
                    ref={track1Ref}
                    style={{
                        display: 'flex',
                        gap: '1rem',
                        animation: 'marquee-left 35s linear infinite',
                        width: 'max-content',
                    }}
                >
                    {[...fotos, ...fotos].map((foto, i) => (
                        <div
                            key={`f1-${i}`}
                            style={{
                                width: 'clamp(220px, 30vw, 380px)',
                                height: '220px',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                flexShrink: 0,
                                filter: 'grayscale(100%) contrast(1.1)',
                                transition: 'filter 0.4s ease',
                            }}
                            onMouseEnter={(e) =>
                                (e.currentTarget.style.filter = 'grayscale(0%) contrast(1)')
                            }
                            onMouseLeave={(e) =>
                                (e.currentTarget.style.filter = 'grayscale(100%) contrast(1.1)')
                            }
                        >
                            <img
                                src={foto.src}
                                alt={foto.alt}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Carrusel Marquee — Fila 2 (derecha → izquierda) */}
            <div
                style={{ overflow: 'hidden' }}
                onMouseEnter={pauseMarquee}
                onMouseLeave={resumeMarquee}
            >
                <div
                    ref={track2Ref}
                    style={{
                        display: 'flex',
                        gap: '1rem',
                        animation: 'marquee-right 40s linear infinite',
                        width: 'max-content',
                    }}
                >
                    {[...fotos.slice(3), ...fotos, ...fotos.slice(0, 3)].map((foto, i) => (
                        <div
                            key={`f2-${i}`}
                            style={{
                                width: 'clamp(220px, 28vw, 340px)',
                                height: '180px',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                flexShrink: 0,
                                filter: 'grayscale(100%) contrast(1.1)',
                                transition: 'filter 0.4s ease',
                            }}
                            onMouseEnter={(e) =>
                                (e.currentTarget.style.filter = 'grayscale(0%) contrast(1)')
                            }
                            onMouseLeave={(e) =>
                                (e.currentTarget.style.filter = 'grayscale(100%) contrast(1.1)')
                            }
                        >
                            <img
                                src={foto.src}
                                alt={foto.alt}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
        </section>
    );
}
