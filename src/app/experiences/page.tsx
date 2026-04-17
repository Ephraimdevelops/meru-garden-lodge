"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Experiences } from "@/components/home/Experiences";

export default function ExperiencesPage() {
    return (
        <main className="min-h-screen bg-white overflow-x-hidden pt-24">
            <Header />
            
            <section className="bg-[var(--warm-cream)] py-20 px-6 text-center">
                <div className="container mx-auto max-w-3xl">
                    <p className="text-[var(--harvest-amber)] text-[11px] md:text-xs tracking-[5px] uppercase font-semibold mb-6"
                       style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                        Explore
                    </p>
                    <h1 className="text-5xl md:text-6xl text-[var(--charcoal)] leading-[1.1] mb-6"
                        style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                        Adventures From Your Doorstep
                    </h1>
                    <div className="editorial-divider" />
                    <p className="text-[#6B635B] text-lg leading-relaxed"
                       style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                        Immerse yourself in the beauty of nature without compromising on comfort. 
                        Whether you are hiking, coffee tasting, or departing for a safari, Meru Garden Lodge 
                        is your perfect sanctuary.
                    </p>
                </div>
            </section>
            
            <Experiences />
            
            <Footer />
        </main>
    );
}
