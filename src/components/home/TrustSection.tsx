"use client";

import { useEffect, useRef } from "react";
import { ShieldCheck, UserCheck, Sparkles, MapPin } from "lucide-react";

export function TrustSection() {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                    }
                });
            },
            { threshold: 0.1 }
        );
        const els = sectionRef.current?.querySelectorAll(".reveal");
        els?.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    const pillars = [
        {
            icon: <ShieldCheck className="w-8 h-8" />,
            title: "Safe & Secure",
            desc: "A quiet, protected environment ensuring peace of mind throughout your stay."
        },
        {
            icon: <UserCheck className="w-8 h-8" />,
            title: "Personalized Support",
            desc: "Warm host assistance available whenever you need it."
        },
        {
            icon: <Sparkles className="w-8 h-8" />,
            title: "Pristine Spaces",
            desc: "Immaculately clean, well-maintained rooms and communal areas."
        },
        {
            icon: <MapPin className="w-8 h-8" />,
            title: "Reliable Transit",
            desc: "Trusted airport transfers and local guidance from arrival to departure."
        }
    ];

    return (
        <section ref={sectionRef} className="py-24 bg-[var(--forest-green)] relative overflow-hidden">
            {/* Background Texture / Graphic */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#B8854B 1px, transparent 1px)", backgroundSize: "30px 30px" }}></div>
            
            <div className="container mx-auto px-6 md:px-8 relative z-10 text-center">
                <div className="max-w-3xl mx-auto mb-16 reveal">
                    <p className="text-[#B8854B] text-[11px] font-semibold uppercase tracking-[5px] mb-4"
                       style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                        Trust &amp; Safety
                    </p>
                    <h2 className="text-4xl md:text-5xl lg:text-[56px] text-white leading-[1.1] mb-6"
                        style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                        A Stay You Can Trust
                    </h2>
                    <div className="w-16 h-[2px] bg-[#B8854B] mx-auto mb-8" />
                    <p className="text-white/80 text-[17px] leading-[1.9]"
                       style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                        We understand that comfort is not only about beauty — it is about peace of mind. Whether you are traveling solo, as a couple, or with family, you can feel completely at ease from arrival to departure.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 reveal" style={{ transitionDelay: "200ms" }}>
                    {pillars.map((pillar, i) => (
                        <div key={i} className="flex flex-col items-center">
                            <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center text-[#B8854B] mb-6 bg-white/5 backdrop-blur-sm">
                                {pillar.icon}
                            </div>
                            <h3 className="text-xl text-white mb-3" style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                                {pillar.title}
                            </h3>
                            <p className="text-white/60 text-sm leading-relaxed max-w-[240px]" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                {pillar.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
