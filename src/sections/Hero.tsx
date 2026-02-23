'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
    const containerRef = useRef<HTMLElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Animación staggered de letras al cargar
        const title = titleRef.current;
        if (!title) return;

        const lines = title.querySelectorAll('.hero-line');

        const tl = gsap.timeline({ delay: 0.3 });

        // Imagen: zoom sutil de entrada (Ken Burns)
        tl.fromTo(
            imageRef.current,
            { scale: 1.15, opacity: 0 },
            { scale: 1, opacity: 1, duration: 2, ease: 'power2.out' },
            0
        );

        // Overlay: se aclara progresivamente
        tl.fromTo(
            overlayRef.current,
            { opacity: 0.95 },
            { opacity: 1, duration: 1.5, ease: 'power2.out' },
            0
        );

        // Cada línea emerge desde abajo (overflow hidden en .clip-text)
        tl.fromTo(
            lines,
            { y: '110%', skewX: -8, opacity: 0 },
            {
                y: '0%',
                skewX: 0,
                opacity: 1,
                duration: 1.1,
                stagger: 0.12,
                ease: 'power4.out',
            },
            0.5
        )
            .fromTo(
                subtitleRef.current,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
                '-=0.4'
            )
            .fromTo(
                ctaRef.current,
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
                '-=0.5'
            );

        // Parallax sutil en el scroll: la imagen se mueve más lento
        gsap.to(imageRef.current, {
            yPercent: 15,
            ease: 'none',
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.5,
            },
        });
    }, []);

    // Botón magnético
    const handleMagnet = (e: React.MouseEvent<HTMLButtonElement>) => {
        const btn = e.currentTarget;
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) * 0.35;
        const dy = (e.clientY - cy) * 0.35;
        gsap.to(btn, { x: dx, y: dy, duration: 0.35, ease: 'power2.out' });
    };

    const handleMagnetLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
        gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,0.5)' });
    };

    return (
        <section
            ref={containerRef}
            style={{
                position: 'relative',
                height: '100svh',
                minHeight: '600px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                background: '#0A0A0A',
            }}
        >
            {/* Imagen de fondo con efecto Ken Burns */}
            <div
                ref={imageRef}
                style={{
                    position: 'absolute',
                    inset: '-15% 0', // extra espacio para el parallax
                    width: '100%',
                    height: '130%',
                    opacity: 0, // GSAP la anima
                    willChange: 'transform',
                }}
            >
                <Image
                    src="/hero.webp"
                    alt="Interior del gimnasio GymForge"
                    fill
                    priority
                    quality={90}
                    style={{
                        objectFit: 'cover',
                        objectPosition: 'center',
                    }}
                />
            </div>

            {/* Overlay multicapa cinematográfico */}
            <div
                ref={overlayRef}
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 1,
                    background: `
                        linear-gradient(to bottom, 
                            rgba(10,10,10,0.75) 0%, 
                            rgba(10,10,10,0.45) 40%, 
                            rgba(10,10,10,0.55) 70%, 
                            rgba(10,10,10,0.92) 100%
                        )
                    `,
                }}
            />

            {/* Efecto de viñeta */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 1,
                    background: 'radial-gradient(ellipse at center, transparent 50%, rgba(10,10,10,0.6) 100%)',
                    pointerEvents: 'none',
                }}
            />

            {/* Línea de acento neón inferior */}
            <div
                style={{
                    position: 'absolute',
                    bottom: 0,
                    left: '10%',
                    right: '10%',
                    height: '1px',
                    background: 'linear-gradient(to right, transparent, var(--color-accent), transparent)',
                    opacity: 0.3,
                    zIndex: 2,
                }}
            />

            {/* Contenido central */}
            <div
                style={{
                    position: 'relative',
                    zIndex: 2,
                    textAlign: 'center',
                    padding: '0 1.5rem',
                    maxWidth: '1100px',
                    width: '100%',
                }}
            >
                {/* Eyebrow */}
                <p
                    style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(0.65rem, 1vw, 0.8rem)',
                        letterSpacing: '0.3em',
                        textTransform: 'uppercase',
                        color: 'var(--color-accent)',
                        marginBottom: '1.5rem',
                    }}
                >
                    Entrenamiento de alto rendimiento
                </p>

                {/* Titular gigante con reveal por líneas */}
                <h1
                    ref={titleRef}
                    style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700,
                        fontSize: 'clamp(3.5rem, 10vw, 9.5rem)',
                        lineHeight: 0.92,
                        letterSpacing: '-0.03em',
                        color: '#F0F0F0',
                        marginBottom: '2.5rem',
                        textShadow: '0 4px 40px rgba(0,0,0,0.5)',
                    }}
                >
                    <span className="clip-text">
                        <span className="hero-line" style={{ display: 'block' }}>
                            SIN <span style={{ color: 'var(--color-accent)' }}>LÍMITES.</span>
                        </span>
                    </span>
                    <span className="clip-text">
                        <span className="hero-line" style={{ display: 'block' }}>
                            SIN EXCUSAS.
                        </span>
                    </span>
                </h1>

                {/* Subtítulo */}
                <p
                    ref={subtitleRef}
                    style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)',
                        color: 'rgba(240,240,240,0.75)',
                        maxWidth: '480px',
                        margin: '0 auto 3rem',
                        lineHeight: 1.65,
                        textShadow: '0 2px 20px rgba(0,0,0,0.4)',
                    }}
                >
                    GymForge es el espacio donde la disciplina se convierte en identidad.
                    Infraestructura de élite, metodología probada.
                </p>
            </div>

            {/* CTA flotante inferior */}
            <div
                ref={ctaRef}
                style={{
                    position: 'absolute',
                    bottom: '2.5rem',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 2,
                }}
            >
                <button
                    className="btn-pill btn-pill--accent"
                    onMouseMove={handleMagnet}
                    onMouseLeave={handleMagnetLeave}
                    onClick={() => document.getElementById('planes')?.scrollIntoView({ behavior: 'smooth' })}
                    style={{ fontSize: '0.85rem' }}
                >
                    Elegir mi plan →
                </button>
            </div>

            {/* Indicador de scroll */}
            <div
                style={{
                    position: 'absolute',
                    bottom: '2.5rem',
                    right: '2.5rem',
                    zIndex: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.4rem',
                    opacity: 0.45,
                }}
            >
                <div
                    style={{
                        width: '1px',
                        height: '50px',
                        background: 'linear-gradient(to bottom, transparent, var(--color-accent))',
                    }}
                />
                <span
                    style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.55rem',
                        letterSpacing: '0.25em',
                        textTransform: 'uppercase',
                        color: 'var(--color-accent)',
                        writingMode: 'vertical-rl',
                    }}
                >
                    Scroll
                </span>
            </div>
        </section>
    );
}
