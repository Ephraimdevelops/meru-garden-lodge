"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CultureCorner } from "@/components/home/CultureCorner";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white overflow-x-hidden pt-24">
            <Header />
            
            <section className="bg-[#0A2617] py-24 px-6 text-center text-white">
                <div className="container mx-auto max-w-3xl">
                    <p className="text-[#B8854B] text-[11px] md:text-xs tracking-[5px] uppercase font-semibold mb-6"
                       style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                        Our Story
                    </p>
                    <h1 className="text-5xl md:text-6xl text-white leading-[1.1] mb-6"
                        style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                        Rooted in Meru Heritage
                    </h1>
                    <div className="w-16 h-[2px] bg-[#B8854B] mx-auto mb-8" />
                    <p className="text-white/80 text-lg leading-relaxed"
                       style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                        From our family's deep ties to the fertile foothills of Mount Meru, we created a sanctuary 
                        that honors the land, the culture, and the spirit of authentic Tanzanian hospitality.
                    </p>
                </div>
            </section>
            
            <CultureCorner />
            
            <Footer />
        </main>
    );
}
