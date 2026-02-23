'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const kettlebellRef = useRef<HTMLDivElement>(null);
    const svgRef = useRef<SVGSVGElement>(null);
    const titleRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const section = sectionRef.current;
        const kettlebell = kettlebellRef.current;
        const svg = svgRef.current;
        if (!section || !kettlebell || !svg) return;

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

        // Obtener todos los paths del SVG para animar el trazo
        const paths = svg.querySelectorAll('path, circle, ellipse, line');
        paths.forEach((path) => {
            const el = path as SVGGeometryElement;
            if (el.getTotalLength) {
                const length = el.getTotalLength();
                gsap.set(el, {
                    strokeDasharray: length,
                    strokeDashoffset: length,
                });
            }
        });

        // Animación de dibujo progresivo del SVG al scrollear
        gsap.to(paths, {
            strokeDashoffset: 0,
            duration: 1.5,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: section,
                start: 'top 60%',
            },
        });

        // Contadores animados
        const counters = section.querySelectorAll('.stat-counter');
        counters.forEach((counter) => {
            const target = parseFloat(counter.getAttribute('data-target') || '0');
            const obj = { val: 0 };
            gsap.to(obj, {
                val: target,
                duration: 2,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: counter,
                    start: 'top 85%',
                },
                onUpdate: () => {
                    const suffix = counter.getAttribute('data-suffix') || '';
                    const separator = counter.getAttribute('data-separator') === 'true';
                    let display: string;
                    if (target % 1 !== 0) {
                        display = obj.val.toFixed(0);
                    } else {
                        display = Math.round(obj.val).toString();
                    }
                    // Separador de miles con punto
                    if (separator) {
                        display = display.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
                    }
                    counter.textContent = display + suffix;
                },
            });
        });
    }, []);

    const stats = [
        { target: 12, suffix: '+', label: 'Años de experiencia', separator: false },
        { target: 2400, suffix: '', label: 'Miembros activos', separator: true },
        { target: 18, suffix: '', label: 'Entrenadores certificados', separator: false },
        { target: 98, suffix: '%', label: 'Tasa de renovación', separator: false },
    ];

    return (
        <section
            ref={sectionRef}
            id="nosotros"
            style={{
                padding: 'clamp(5rem, 10vw, 9rem) clamp(1.5rem, 5vw, 4rem)',
                background: 'var(--color-bg)',
                position: 'relative',
            }}
        >
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '4rem',
                    alignItems: 'start',
                    maxWidth: '1200px',
                    margin: '0 auto',
                }}
                className="about-grid"
            >
                {/* Columna izquierda: Título y texto */}
                <div>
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
                        Nuestra historia
                    </p>

                    <div ref={titleRef} style={{ marginBottom: '2rem' }}>
                        <div style={{ overflow: 'hidden' }}>
                            <h2
                                className="reveal-line skew-on-scroll"
                                style={{
                                    fontFamily: 'var(--font-display)',
                                    fontWeight: 700,
                                    fontSize: 'clamp(2.2rem, 5vw, 4.5rem)',
                                    letterSpacing: '-0.03em',
                                    lineHeight: 0.95,
                                    color: '#F0F0F0',
                                    display: 'block',
                                }}
                            >
                                FORJAMOS
                            </h2>
                        </div>
                        <div style={{ overflow: 'hidden' }}>
                            <h2
                                className="reveal-line skew-on-scroll"
                                style={{
                                    fontFamily: 'var(--font-display)',
                                    fontWeight: 700,
                                    fontSize: 'clamp(2.2rem, 5vw, 4.5rem)',
                                    letterSpacing: '-0.03em',
                                    lineHeight: 0.95,
                                    color: 'var(--color-accent)',
                                    display: 'block',
                                }}
                            >
                                CAMPEONES.
                            </h2>
                        </div>
                    </div>

                    <p
                        style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: '1rem',
                            color: 'var(--color-muted)',
                            lineHeight: 1.75,
                            marginBottom: '1.5rem',
                        }}
                    >
                        Desde 2012, GymForge es el espacio donde atletas aficionados y profesionales
                        construyen su versión más fuerte. No somos un gimnasio más: somos un sistema
                        de entrenamiento con metodología, datos y comunidad.
                    </p>
                    <p
                        style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: '1rem',
                            color: 'var(--color-muted)',
                            lineHeight: 1.75,
                            marginBottom: '3rem',
                        }}
                    >
                        Cada metro cuadrado fue diseñado con un propósito: que no tengas excusas.
                        Equipamiento de competencia, iluminación de estudio, climatización precisa.
                        La excusa del &quot;no tuve dónde&quot; ya no existe.
                    </p>

                    {/* Stats */}
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '1.5rem',
                        }}
                    >
                        {stats.map((stat) => (
                            <div
                                key={stat.label}
                                className="glass-card"
                                style={{
                                    padding: '1.4rem',
                                    borderRadius: '12px',
                                }}
                            >
                                <div
                                    className="stat-counter"
                                    data-target={stat.target}
                                    data-suffix={stat.suffix}
                                    data-separator={stat.separator.toString()}
                                    style={{
                                        fontFamily: 'var(--font-display)',
                                        fontWeight: 700,
                                        fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                                        color: 'var(--color-accent)',
                                        letterSpacing: '-0.03em',
                                        marginBottom: '0.3rem',
                                    }}
                                >
                                    0{stat.suffix}
                                </div>
                                <div
                                    style={{
                                        fontFamily: 'var(--font-body)',
                                        fontSize: '0.8rem',
                                        color: 'var(--color-muted)',
                                    }}
                                >
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Columna derecha: Kettlebell SVG sticky */}
                <div
                    style={{
                        position: 'sticky',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        perspective: '800px',
                    }}
                >
                    <div
                        ref={kettlebellRef}
                        style={{
                            transformStyle: 'preserve-3d',
                            willChange: 'transform',
                            transition: 'transform 0.05s linear',
                            width: 'clamp(180px, 22vw, 300px)',
                            height: 'auto',
                        }}
                    >
                        {/* SVG Kettlebell line-art */}
                        <svg
                            ref={svgRef}
                            viewBox="0 0 200 280"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{ width: '100%', height: 'auto' }}
                        >
                            {/* Asa de la kettlebell */}
                            <path
                                d="M70 80 C70 30, 130 30, 130 80"
                                stroke="var(--color-accent)"
                                strokeWidth="4"
                                strokeLinecap="round"
                                fill="none"
                            />
                            {/* Asa interior */}
                            <path
                                d="M80 75 C80 45, 120 45, 120 75"
                                stroke="var(--color-accent)"
                                strokeWidth="2"
                                strokeLinecap="round"
                                fill="none"
                                opacity="0.4"
                            />
                            {/* Cuerpo principal - esfera */}
                            <ellipse
                                cx="100"
                                cy="170"
                                rx="75"
                                ry="80"
                                stroke="var(--color-accent)"
                                strokeWidth="4"
                                fill="none"
                            />
                            {/* Conexión asa-cuerpo izquierda */}
                            <path
                                d="M70 80 C55 95, 35 120, 30 150"
                                stroke="var(--color-accent)"
                                strokeWidth="3"
                                strokeLinecap="round"
                                fill="none"
                            />
                            {/* Conexión asa-cuerpo derecha */}
                            <path
                                d="M130 80 C145 95, 165 120, 170 150"
                                stroke="var(--color-accent)"
                                strokeWidth="3"
                                strokeLinecap="round"
                                fill="none"
                            />
                            {/* Detalle: línea central */}
                            <line
                                x1="100"
                                y1="100"
                                x2="100"
                                y2="240"
                                stroke="var(--color-accent)"
                                strokeWidth="1"
                                opacity="0.2"
                            />
                            {/* Detalle: línea horizontal */}
                            <line
                                x1="40"
                                y1="170"
                                x2="160"
                                y2="170"
                                stroke="var(--color-accent)"
                                strokeWidth="1"
                                opacity="0.2"
                            />
                            {/* Base plana */}
                            <path
                                d="M55 235 C55 250, 145 250, 145 235"
                                stroke="var(--color-accent)"
                                strokeWidth="3"
                                strokeLinecap="round"
                                fill="none"
                            />
                            {/* Peso texto decorativo */}
                            <text
                                x="100"
                                y="185"
                                textAnchor="middle"
                                fontFamily="var(--font-display)"
                                fontSize="24"
                                fontWeight="700"
                                fill="none"
                                stroke="var(--color-accent)"
                                strokeWidth="1"
                                opacity="0.3"
                            >
                                32KG
                            </text>
                        </svg>
                    </div>
                    {/* Glow debajo */}
                    <div
                        style={{
                            position: 'absolute',
                            bottom: '-2rem',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: '60%',
                            height: '40px',
                            background: 'var(--color-accent)',
                            borderRadius: '50%',
                            filter: 'blur(40px)',
                            opacity: 0.15,
                        }}
                    />
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </section>
    );
}
