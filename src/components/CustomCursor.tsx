'use client';

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const labelRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const dot = dotRef.current;
        const ring = ringRef.current;
        const label = labelRef.current;
        if (!dot || !ring || !label) return;

        let mouseX = 0;
        let mouseY = 0;
        let ringX = 0;
        let ringY = 0;
        let raf: number;

        const onMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            dot.style.left = `${mouseX}px`;
            dot.style.top = `${mouseY}px`;
            label.style.left = `${mouseX}px`;
            label.style.top = `${mouseY}px`;
        };

        // Animar el ring con lerp (suavizado)
        const animateRing = () => {
            ringX += (mouseX - ringX) * 0.12;
            ringY += (mouseY - ringY) * 0.12;
            ring.style.left = `${ringX}px`;
            ring.style.top = `${ringY}px`;
            raf = requestAnimationFrame(animateRing);
        };

        // Detectar contexto del cursor sobre diferentes elementos
        const handleHover = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const isVideoArea = target.closest('[data-cursor="video"]');
            const isDragArea = target.closest('[data-cursor="drag"]');

            document.body.classList.remove('cursor-video', 'cursor-drag');
            label.textContent = '';

            if (isVideoArea) {
                document.body.classList.add('cursor-video');
                label.textContent = 'VER VIDEO';
            } else if (isDragArea) {
                document.body.classList.add('cursor-drag');
                label.textContent = '← ARRASTRAR →';
            }
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseover', handleHover);
        raf = requestAnimationFrame(animateRing);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseover', handleHover);
            cancelAnimationFrame(raf);
        };
    }, []);

    return (
        <>
            <div id="cursor-dot" ref={dotRef} />
            <div id="cursor-ring" ref={ringRef} />
            {/* Etiqueta contextual dentro del anillo */}
            <div
                id="cursor-label"
                ref={labelRef}
                style={{ fontFamily: 'var(--font-display)' }}
            />
        </>
    );
}
