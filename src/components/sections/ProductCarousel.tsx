"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "./ProductCard";

interface Product {
    img: string;
    title: string;
    description: string;
}

interface ProductCarouselProps {
    products: Product[];
    /** ms por tarjeta (default 3000) */
    msPerCard?: number;
}

const CARD_W = 288;  // ancho de tarjeta en desktop (px)
const CARD_H = 400;  // alto de tarjeta en mobile  (px)
const GAP = 20;   // gap entre tarjetas         (px)

export function ProductCarousel({
    products,
    msPerCard = 5000,
}: ProductCarouselProps) {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    // Duplicamos para el loop seamless
    const doubled = [...products, ...products];
    const totalDuration = msPerCard * products.length;

    // Distancia total que recorre el track antes de reiniciar
    // = (ancho/alto de tarjeta + gap) × nº de productos originales
    const scrollDistH = (CARD_W + GAP) * products.length;
    const scrollDistV = (CARD_H + GAP) * products.length;

    return (
        <>
            {/* ── Keyframes inyectados inline ───────────────────────────────────── */}
            <style>{`
        @keyframes pan-scroll-h {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-${scrollDistH}px); }
        }
        @keyframes pan-scroll-v {
          0%   { transform: translateY(0); }
          100% { transform: translateY(-${scrollDistV}px); }
        }
      `}</style>

            {/* ── Wrapper con overflow hidden ───────────────────────────────────── */}
            <div
                className="w-full max-w-6xl mx-auto overflow-hidden"
                style={isMobile ? { height: CARD_H } : undefined}
            >
                {/* ── Track ─────────────────────────────────────────────────────── */}
                <div
                    className="flex"
                    style={{
                        flexDirection: isMobile ? "column" : "row",
                        gap: GAP,
                        animation: `${isMobile ? "pan-scroll-v" : "pan-scroll-h"
                            } ${totalDuration}ms linear infinite`,
                    }}
                >
                    {doubled.map((product, i) => (
                        <div
                            key={i}
                            style={
                                isMobile
                                    ? { minHeight: CARD_H, height: CARD_H, width: "100%", flexShrink: 0 }
                                    : { width: CARD_W, minWidth: CARD_W, flexShrink: 0 }
                            }
                        >
                            <ProductCard {...product} />
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
