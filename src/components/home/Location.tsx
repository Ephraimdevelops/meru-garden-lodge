"use client";

import { useEffect, useRef } from "react";
import { MapPin, ExternalLink } from "lucide-react";

export function Location() {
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

    const distances = [
        { place: "Arusha Town", distance: "14 km" },
        { place: "Arusha Airport", distance: "22 km" },
        { place: "Kilimanjaro International Airport", distance: "41 km" },
        { place: "Arusha National Park", distance: "35 min" },
        { place: "Arusha–Moshi Highway", distance: "3 min" },
        { place: "Lake Duluti", distance: "1 hr walk" },
    ];

    return (
        <section id="location" ref={sectionRef} className="overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px]">
                {/* Left: Google Map */}
                <div className="reveal relative min-h-[350px] lg:min-h-[500px]">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15960.12!2d36.82!3d-3.38!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18410f!2sTengeru%2C+Arusha!5e0!3m2!1sen!2stz!4v1700000000000!5m2!1sen!2stz"
                        width="100%"
                        height="100%"
                        style={{ border: 0, position: "absolute", inset: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Meru Garden Lodge Location - Tengeru, Arusha"
                    />
                </div>

                {/* Right: Dark green info panel */}
                <div className="reveal bg-[#1A4D2E] px-8 md:px-14 py-14 lg:py-20 flex flex-col justify-center" style={{ transitionDelay: "150ms" }}>
                    <div className="flex items-center gap-3 mb-6">
                        <MapPin className="w-5 h-5 text-[#C8823A]" />
                        <p className="text-[#C8823A] text-xs font-bold tracking-[3px] uppercase" style={{ fontFamily: "Arial, sans-serif" }}>
                            Location
                        </p>
                    </div>

                    <h2
                        className="text-3xl md:text-4xl text-white mb-8"
                        style={{ fontFamily: "Georgia, serif" }}
                    >
                        Perfectly placed.
                    </h2>

                    {/* Distance List */}
                    <div className="space-y-4 mb-10">
                        {distances.map((item, i) => (
                            <div
                                key={i}
                                className="flex items-center justify-between py-3 border-b border-white/10 last:border-b-0"
                            >
                                <span className="text-white/80 text-[15px]" style={{ fontFamily: "Arial, sans-serif" }}>
                                    {item.place}
                                </span>
                                <span className="text-white font-semibold text-[15px] whitespace-nowrap ml-4" style={{ fontFamily: "Arial, sans-serif" }}>
                                    {item.distance}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Get Directions Button */}
                    <a
                        href="https://maps.google.com/?q=Tengeru+Arusha+Tanzania"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-amber inline-flex w-fit"
                    >
                        Get Directions <ExternalLink className="w-4 h-4" />
                    </a>

                    <p className="text-white/50 text-xs mt-6" style={{ fontFamily: "Arial, sans-serif" }}>
                        Airport transfers available — ask us when booking.
                    </p>
                </div>
            </div>
        </section>
    );
}
