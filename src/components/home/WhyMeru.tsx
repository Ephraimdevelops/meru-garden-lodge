"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { MapPin, Users, TreePine } from "lucide-react";

export function WhyMeru() {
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
        const els = sectionRef.current?.querySelectorAll(".reveal, .reveal-left, .reveal-right");
        els?.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    const cards = [
        {
            icon: <MapPin className="w-6 h-6" />,
            title: "Prime Safari Gateway",
            description: "Positioned perfectly between Arusha and Tanzania's most iconic national parks, our lodge allows you to transition seamlessly into your safari journey — without the chaos of the city.",
        },
        {
            icon: <Users className="w-6 h-6" />,
            title: "Meru Cultural Immersion",
            description: "More than a stay, this is a cultural encounter. From language and storytelling to food and daily life, experience the richness of the Meru people in a way that is respectful, personal, and real.",
        },
        {
            icon: <TreePine className="w-6 h-6" />,
            title: "Nature & Garden Living",
            description: "Wake up to greenery, walk through coffee farms, explore nearby crater lakes, and reconnect with nature — all within minutes of your room.",
        },
    ];

    return (
        <section id="why-meru" ref={sectionRef} style={{ backgroundColor: "var(--warm-cream)" }}>
            {/* Top: Editorial split — image left, text right */}
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
                {/* Left: Full-bleed image */}
                <div className="reveal-left relative min-h-[400px] lg:min-h-full img-zoom">
                    <Image
                        src="/images/lodge/pool-mountain.png"
                        alt="Swimming pool with Mount Meru views"
                        fill
                        className="object-cover"
                    />
                </div>

                {/* Right: Text content */}
                <div className="reveal-right flex flex-col justify-center px-8 md:px-16 lg:px-20 py-16 lg:py-24"
                     style={{ backgroundColor: "var(--warm-cream)" }}>
                    <p className="section-label">The Experience</p>
                    <h2 className="text-3xl md:text-5xl lg:text-[52px] leading-[1.1] mb-6"
                        style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif", color: "#2A2420" }}>
                        A Quiet, Curated Escape<br />
                        in the Foothills
                    </h2>
                    <div className="editorial-divider-left" />
                    
                    <div className="text-[#6B635B] text-[15px] leading-[1.9] mb-8 max-w-md"
                         style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                        <p className="font-medium text-[#2A2420] mb-4 text-lg">Step into a space where time slows down.</p>
                        <p className="mb-4">
                            Our lodge is designed as a living garden — expansive, green, and intentionally peaceful. 
                            Each path, each tree, each open space invites you to breathe deeper and settle into the 
                            rhythm of northern Tanzania.
                        </p>
                        <p className="mb-2 text-[#2A2420] font-medium">Here, luxury is not loud — it is felt:</p>
                        <ul className="list-disc pl-5 mb-4 space-y-1">
                            <li>in the privacy of your space</li>
                            <li>in the safety and warmth of your environment</li>
                            <li>in the natural beauty that surrounds you</li>
                        </ul>
                        <p>
                            Whether you&apos;re arriving from a long journey or preparing for safari, Meru Garden Lodge 
                            offers a grounded, restorative experience with a light environmental footprint and a strong 
                            sense of place.
                        </p>
                    </div>
                    <a href="/rooms" className="text-xs uppercase tracking-[2px] font-bold pb-2 border-b-2 border-[#B8854B] text-[#0A2617] w-fit hover:text-[#B8854B] transition-colors">
                        Discover Our Rooms
                    </a>
                </div>
            </div>

            {/* Bottom: Three icon cards */}
            <div className="container mx-auto px-6 md:px-8 py-20 md:py-24">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
                    {cards.map((card, i) => (
                        <div
                            key={i}
                            className="reveal text-center group"
                            style={{ transitionDelay: `${i * 150}ms` }}
                        >
                            <div className="w-16 h-16 rounded-full border-[1.5px] border-[#0A2617]/20 flex items-center justify-center mx-auto mb-6 text-[#0A2617] group-hover:bg-[#0A2617] group-hover:text-white group-hover:border-[#0A2617] transition-all duration-500">
                                {card.icon}
                            </div>
                            <h3 className="text-2xl md:text-[26px] mb-3"
                                style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif", color: "#2A2420" }}>
                                {card.title}
                            </h3>
                            <p className="text-[#6B635B] text-sm leading-relaxed max-w-[280px] mx-auto"
                               style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                {card.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Quote Block — full width forest green band */}
            <div className="reveal" style={{ backgroundColor: "var(--forest-green)" }}>
                <div className="container mx-auto px-6 md:px-8 py-16 md:py-20 text-center max-w-3xl">
                    <p className="text-white/90 text-2xl md:text-3xl lg:text-[34px] leading-[1.5] italic"
                       style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                        &ldquo;Karibu sana — you are warmly welcome. Meru Garden reflects the natural beauty and richness of the Meru foothills.&rdquo;
                    </p>
                    <div className="w-10 h-[1.5px] bg-[#B8854B] mx-auto mt-8 mb-4" />
                    <p className="text-white/40 text-[11px] tracking-[3px] uppercase"
                       style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                        The Host
                    </p>
                </div>
            </div>
        </section>
    );
}
