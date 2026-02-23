'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const planes = [
    {
        nombre: 'Iron',
        precio: '$15.000',
        frecuencia: '/mes',
        descripcion: 'Para quienes dan el primer paso.',
        features: [
            'Acceso ilimitado de lunes a viernes',
            'Zona de pesas y cardio',
            'Vestuarios premium',
            '1 sesión de evaluación inicial',
        ],
        destacado: false,
    },
    {
        nombre: 'Steel',
        precio: '$22.000',
        frecuencia: '/mes',
        descripcion: 'El más elegido. Sin restricciones.',
        features: [
            'Acceso ilimitado 7 días',
            'Todas las disciplinas incluidas',
            'Clases grupales sin límite',
            'Asesoría nutricional mensual',
            'App de seguimiento de progreso',
        ],
        destacado: true,
    },
    {
        nombre: 'Titan',
        precio: '$35.000',
        frecuencia: '/mes',
        descripcion: 'Para atletas que no negocian resultados.',
        features: [
            'Todo lo de Steel',
            'Coach personal 2x por semana',
            'Plan de entrenamiento personalizado',
            'Acceso VIP a sauna y recovery zone',
            'Prioridad en reservas de clases',
            'Análisis biométrico mensual',
        ],
        destacado: false,
    },
];

export default function PricingSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const section = sectionRef.current;
        const bg = bgRef.current;
        if (!section || !bg) return;

        // Color Morphing: Vantablack → Acid Volt al entrar en viewport
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: 'top 60%',
                end: 'top 10%',
                scrub: 1.5,
            },
        });

        tl.fromTo(
            bg,
            { backgroundColor: '#0A0A0A' },
            { backgroundColor: '#CCFF00', ease: 'none' }
        );

        // Textos de la sección: invierten a negro con el fondo
        tl.fromTo(
            section.querySelectorAll('.pricing-text'),
            { color: '#F0F0F0' },
            { color: '#000000', ease: 'none' },
            0
        );

        tl.fromTo(
            section.querySelectorAll('.pricing-muted'),
            { color: '#8A8A8A' },
            { color: '#333333', ease: 'none' },
            0
        );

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
                    trigger: section,
                    start: 'top 75%',
                },
            }
        );

        // Cards aparecen en stagger
        gsap.fromTo(
            '.pricing-card',
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.15,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: section,
                    start: 'top 55%',
                },
            }
        );
    }, []);

    return (
        <section
            ref={sectionRef}
            id="planes"
            style={{ position: 'relative', padding: 'clamp(5rem, 10vw, 9rem) clamp(1.5rem, 5vw, 4rem)' }}
        >
            {/* Fondo animado */}
            <div
                ref={bgRef}
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: '#0A0A0A',
                    zIndex: 0,
                }}
            />

            <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto' }}>
                {/* Título */}
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <p
                        className="pricing-muted"
                        style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '0.7rem',
                            letterSpacing: '0.3em',
                            textTransform: 'uppercase',
                            marginBottom: '1rem',
                        }}
                    >
                        Nuestros planes
                    </p>
                    <div ref={titleRef}>
                        <div style={{ overflow: 'hidden' }}>
                            <h2
                                className="reveal-line pricing-text"
                                style={{
                                    fontFamily: 'var(--font-display)',
                                    fontWeight: 700,
                                    fontSize: 'clamp(2.5rem, 7vw, 6rem)',
                                    letterSpacing: '-0.03em',
                                    lineHeight: 0.95,
                                    display: 'block',
                                }}
                            >
                                ELEGÍ TU NIVEL
                            </h2>
                        </div>
                        <div style={{ overflow: 'hidden' }}>
                            <h2
                                className="reveal-line pricing-text"
                                style={{
                                    fontFamily: 'var(--font-display)',
                                    fontWeight: 700,
                                    fontSize: 'clamp(2.5rem, 7vw, 6rem)',
                                    letterSpacing: '-0.03em',
                                    lineHeight: 0.95,
                                    display: 'block',
                                }}
                            >
                                DE COMPROMISO.
                            </h2>
                        </div>
                    </div>
                </div>

                {/* Cards de precios */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '1.2rem',
                        alignItems: 'stretch',
                    }}
                    className="pricing-grid"
                >
                    {planes.map((plan) => (
                        <div
                            key={plan.nombre}
                            className="pricing-card"
                            style={{
                                borderRadius: '20px',
                                padding: '2.2rem',
                                border: plan.destacado
                                    ? '1.5px solid var(--color-accent)'
                                    : '1px solid rgba(255,255,255,0.1)',
                                position: 'relative',
                                overflow: 'hidden',
                                opacity: 0, // GSAP lo anima
                                background: '#0A0A0A',
                                boxShadow: plan.destacado
                                    ? '0 0 40px rgba(204, 255, 0, 0.12)'
                                    : '0 4px 30px rgba(0,0,0,0.3)',
                            }}
                        >
                            {plan.destacado && (
                                <div
                                    style={{
                                        position: 'absolute',
                                        top: '1.2rem',
                                        right: '1.2rem',
                                        background: 'var(--color-accent)',
                                        color: '#000',
                                        fontFamily: 'var(--font-display)',
                                        fontWeight: 700,
                                        fontSize: '0.6rem',
                                        letterSpacing: '0.15em',
                                        textTransform: 'uppercase',
                                        padding: '0.3rem 0.8rem',
                                        borderRadius: '999px',
                                    }}
                                >
                                    Popular
                                </div>
                            )}

                            {/* Nombre del plan */}
                            <p
                                style={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: '0.7rem',
                                    letterSpacing: '0.25em',
                                    textTransform: 'uppercase',
                                    marginBottom: '0.6rem',
                                    color: 'var(--color-accent)',
                                }}
                            >
                                {plan.nombre}
                            </p>

                            {/* Precio */}
                            <div
                                style={{
                                    fontFamily: 'var(--font-display)',
                                    fontWeight: 700,
                                    fontSize: 'clamp(2rem, 3.5vw, 3rem)',
                                    letterSpacing: '-0.03em',
                                    marginBottom: '0.3rem',
                                    lineHeight: 1,
                                    color: '#F0F0F0',
                                }}
                            >
                                {plan.precio}
                                <span
                                    style={{ fontSize: '1rem', fontWeight: 400, color: '#8A8A8A' }}
                                >
                                    {plan.frecuencia}
                                </span>
                            </div>

                            {/* Descripción */}
                            <p
                                style={{
                                    fontFamily: 'var(--font-body)',
                                    fontSize: '0.85rem',
                                    marginBottom: '2rem',
                                    lineHeight: 1.5,
                                    color: '#8A8A8A',
                                }}
                            >
                                {plan.descripcion}
                            </p>

                            {/* Divisor */}
                            <div
                                style={{
                                    height: '1px',
                                    background: 'rgba(255,255,255,0.08)',
                                    marginBottom: '1.5rem',
                                }}
                            />

                            {/* Features */}
                            <ul style={{ listStyle: 'none', marginBottom: '2rem' }}>
                                {plan.features.map((f) => (
                                    <li
                                        key={f}
                                        style={{
                                            fontFamily: 'var(--font-body)',
                                            fontSize: '0.85rem',
                                            padding: '0.5rem 0',
                                            display: 'flex',
                                            alignItems: 'flex-start',
                                            gap: '0.7rem',
                                            color: '#CCCCCC',
                                        }}
                                    >
                                        <span style={{ color: 'var(--color-accent)', fontSize: '0.8rem', marginTop: '0.1rem', flexShrink: 0 }}>✦</span>
                                        {f}
                                    </li>
                                ))}
                            </ul>

                            {/* CTA */}
                            <button
                                className={`btn-pill ${plan.destacado ? 'btn-pill--accent' : 'btn-pill--outline'}`}
                                style={{ width: '100%', fontSize: '0.8rem' }}
                            >
                                {plan.destacado ? 'Empezar ahora' : 'Elegir plan'}
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        @media (max-width: 900px) {
          .pricing-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </section>
    );
}
