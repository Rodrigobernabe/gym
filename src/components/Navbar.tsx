'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function Navbar() {
    const navRef = useRef<HTMLElement>(null);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        // Detectar scroll para cambiar opacidad del navbar
        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener('scroll', onScroll);

        // Animación de entrada del navbar
        gsap.fromTo(
            navRef.current,
            { y: -80, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, delay: 2.2, ease: 'power3.out' }
        );

        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const scrollToSection = (id: string) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <nav
            ref={navRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 100,
                padding: '1.2rem 2.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: scrolled ? 'rgba(10,10,10,0.85)' : 'transparent',
                backdropFilter: scrolled ? 'blur(20px)' : 'none',
                borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
                transition: 'background 0.4s ease, backdrop-filter 0.4s ease, border-bottom 0.4s ease',
                opacity: 0, // GSAP lo animará
            }}
        >
            {/* Logo */}
            <div
                style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '1.4rem',
                    color: '#F0F0F0',
                    letterSpacing: '-0.02em',
                }}
            >
                GYM<span style={{ color: 'var(--color-accent)' }}>FORGE</span>
            </div>

            {/* Navegación central (desktop) */}
            <ul
                style={{
                    display: 'flex',
                    gap: '2.5rem',
                    listStyle: 'none',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.8rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--color-muted)',
                }}
                className="hidden md:flex"
            >
                {[
                    { label: 'Disciplinas', id: 'disciplinas' },
                    { label: 'Instalaciones', id: 'instalaciones' },
                    { label: 'Nosotros', id: 'nosotros' },
                    { label: 'Planes', id: 'planes' },
                ].map((item) => (
                    <li
                        key={item.id}
                        onClick={() => scrollToSection(item.id)}
                        style={{ cursor: 'pointer', transition: 'color 0.2s', }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = '#F0F0F0')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-muted)')}
                    >
                        {item.label}
                    </li>
                ))}
            </ul>

            {/* CTA */}
            <button
                className="btn-pill btn-pill--accent nav-cta"
                onClick={() => scrollToSection('planes')}
            >
                Comenzar ahora
            </button>
        </nav>
    );
}
