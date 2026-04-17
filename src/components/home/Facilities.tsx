"use client";

import { useEffect, useRef } from "react";
import { Waves, Flame, Beef, TreePine, Coffee, Plane } from "lucide-react";

export function Facilities() {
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

    const facilities = [
        { icon: <Waves className="w-6 h-6" />, title: "Swimming Pool", note: "Refreshing pool with mountain views" },
        { icon: <Flame className="w-6 h-6" />, title: "Bonfire Area", note: "Evening gatherings under African skies" },
        { icon: <Beef className="w-6 h-6" />, title: "BBQ Facilities", note: "Outdoor grilling for guest events" },
        { icon: <TreePine className="w-6 h-6" />, title: "Garden Grounds", note: "Landscaped gardens with native flora" },
        { icon: <Coffee className="w-6 h-6" />, title: "Bed & Breakfast", note: "Freshly prepared breakfast each morning" },
        { icon: <Plane className="w-6 h-6" />, title: "Airport Transfers", note: "Pickup assistance on request" },
    ];

    return (
        <section id="facilities" ref={sectionRef} className="section-padding bg-white">
            <div className="container mx-auto px-6 md:px-8">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 reveal">
                    <div className="editorial-divider" style={{ marginBottom: "28px" }} />
                    <h2 className="text-4xl md:text-5xl lg:text-[52px] mb-4 text-[#1E1A18]"
                        style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                        On-Site Facilities
                    </h2>
                    <p className="text-[#6B635B] text-sm md:text-base"
                       style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                        Everything you need, beautifully set.
                    </p>
                </div>

                {/* 2x3 Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 max-w-4xl mx-auto">
                    {facilities.map((facility, i) => (
                        <div
                            key={i}
                            className="reveal text-center group cursor-default"
                            style={{ transitionDelay: `${i * 100}ms` }}
                        >
                            <div className="w-16 h-16 rounded-full border-[1.5px] border-[#0A2617]/15 flex items-center justify-center mx-auto mb-5 text-[#0A2617] group-hover:bg-[#0A2617] group-hover:text-white group-hover:border-[#0A2617] transition-all duration-500">
                                {facility.icon}
                            </div>
                            <h3 className="text-xl md:text-2xl mb-2 text-[#1E1A18]"
                                style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                                {facility.title}
                            </h3>
                            <p className="text-[#6B635B] text-sm leading-relaxed"
                               style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                {facility.note}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
