"use client";

import { useEffect, useRef } from "react";
import { Star, ExternalLink } from "lucide-react";

export function Testimonials() {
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

    const reviews = [
        {
            quote: "A hidden gem near Arusha! The garden is stunning, the rooms are spacious and clean, and the host made us feel truly welcome. Best transit stay we've ever had.",
            name: "Sarah M.",
            country: "United Kingdom",
            source: "TripAdvisor",
        },
        {
            quote: "We loved the Meru cultural experience — the food, the artefacts, learning about the local tribe. This is so much more than just a place to sleep before safari.",
            name: "Thomas K.",
            country: "Germany",
            source: "Google",
        },
        {
            quote: "Perfect location between Arusha and the national parks. Beautiful pool, amazing breakfast, and the coffee tour was a highlight of our entire Tanzania trip!",
            name: "Jessica L.",
            country: "United States",
            source: "TripAdvisor",
        },
    ];

    return (
        <section id="testimonials" ref={sectionRef} className="section-padding" style={{ backgroundColor: "#F8F5EF" }}>
            <div className="container mx-auto px-5 md:px-8">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-14 reveal">
                    <p className="section-label">Guest Voices</p>
                    <h2 className="text-4xl md:text-5xl lg:text-[56px] mb-4"
                        style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif", color: "#2A2420" }}>
                        What our guests say
                    </h2>
                    <div className="editorial-divider" />
                </div>

                {/* Review Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 max-w-6xl mx-auto">
                    {reviews.map((review, i) => (
                        <div
                            key={i}
                            className="reveal bg-white p-10 border border-[#E5E0D8]/60 hover:border-[#C8823A]/30 transition-all duration-500 flex flex-col justify-between"
                            style={{ transitionDelay: `${i * 120}ms` }}
                        >
                            <div>
                                {/* Stars */}
                                <div className="flex justify-center gap-1.5 mb-8">
                                    {[...Array(5)].map((_, s) => (
                                        <Star key={s} className="w-5 h-5 fill-[#C8823A] text-[#C8823A]" />
                                    ))}
                                </div>

                                {/* Quote */}
                                <p
                                    className="text-[#6B635B] text-[17px] leading-[1.8] mb-10 text-center italic"
                                    style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}
                                >
                                    &ldquo;{review.quote}&rdquo;
                                </p>
                            </div>

                            {/* Guest Info */}
                            <div className="text-center">
                                <div className="w-10 h-[1px] bg-[#E5E0D8] mx-auto mb-5" />
                                <p className="uppercase tracking-[2px] font-semibold text-[11px] text-[#2A2420] mb-1" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                    {review.name}
                                </p>
                                <p className="text-xs text-[#6B635B] italic" style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                                    {review.country}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* TripAdvisor Link */}
                <div className="text-center reveal">
                    <a
                        href="https://www.tripadvisor.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[#C8823A] font-semibold text-sm hover:text-[#2A2420] transition-colors uppercase tracking-[1px]"
                        style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                    >
                        Read more reviews on TripAdvisor <ExternalLink className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </section>
    );
}
