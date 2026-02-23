'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Hook que aplica efecto Skew a elementos .skew-on-scroll
 * en proporción a la velocidad del scroll.
 * A mayor velocidad de scroll → mayor inclinación del texto.
 */
export function useScrollSkew(intensity: number = 0.04) {
    useEffect(() => {
        let lastY = 0;
        let skewSetter: (value: number) => void;
        let clamp: (value: number) => number;

        // Proxy de GSAP para interpolar el skew suavemente
        const proxy = { skewY: 0 };
        skewSetter = gsap.quickSetter('.skew-on-scroll', 'skewY', 'deg') as (v: number) => void;
        clamp = gsap.utils.clamp(-12, 12);

        const scroller = ScrollTrigger.create({
            onUpdate: (self) => {
                // Velocidad del scroll (positiva = hacia abajo, negativa = hacia arriba)
                const velocity = self.getVelocity() / 100;
                const skew = clamp(velocity * intensity);

                // Animar hacia el valor objetivo con lerp
                gsap.to(proxy, {
                    skewY: skew,
                    duration: 0.4,
                    ease: 'power3.out',
                    overwrite: true,
                    onUpdate: () => skewSetter(proxy.skewY),
                });
                lastY = self.scroll();
            },
        });

        return () => {
            scroller.kill();
        };
    }, [intensity]);
}
