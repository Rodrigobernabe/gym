'use client';

import { useScrollSkew } from '@/hooks/useScrollSkew';

/**
 * Componente que activa el efecto Scroll Skew global.
 * Cualquier elemento con clase .skew-on-scroll se inclinará
 * en proporción a la velocidad del scroll.
 */
export default function ScrollSkewProvider() {
    useScrollSkew(0.035);
    return null; // No renderiza nada visual
}
