"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function Experiences() {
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
            { threshold: 0.08 }
        );
        const els = sectionRef.current?.querySelectorAll(".reveal, .reveal-left, .reveal-right");
        els?.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    const experiences = [
        {
            title: "Scenic Meru Hikes",
            description: "Follow quiet trails through lush landscapes to breathtaking viewpoints, guided by the rhythm of nature.",
        },
        {
            title: "Coffee & Culture Journeys",
            description: "Walk through local farms and discover the story behind Meru coffee — from soil to cup — while connecting with the people who grow it.",
        },
        {
            title: "Lake Duluti Escape",
            description: "A peaceful walk through plantations leads you to a hidden crater lake — calm, reflective, and untouched.",
        },
        {
            title: "Your Safari Starting Point",
            description: "Wake up relaxed, well-rested, and ready to explore Serengeti, Ngorongoro, Tarangire, and beyond — all within reach.",
        },
    ];

    const distances = [
        { time: "14 km", place: "Arusha Town" },
        { time: "22 km", place: "Arusha Airport" },
        { time: "35 mins", place: "Arusha National Park" },
        { time: "1 hr walk", place: "Lake Duluti" },
        { time: "41 km", place: "Kilimanjaro Airport" },
        { time: "3 mins", place: "Arusha–Moshi Highway" },
    ];

    return (
        <section id="experiences" ref={sectionRef}>
            {/* Top: Editorial split — text left, full-bleed image right */}
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]" style={{ backgroundColor: "var(--forest-green)" }}>
                {/* Left: Text content */}
                <div className="reveal-left flex flex-col justify-center px-8 md:px-16 lg:px-20 py-16 lg:py-24 order-2 lg:order-1">
                    <p className="section-label">Explore</p>
                    <h2 className="text-3xl md:text-5xl lg:text-[52px] text-white leading-[1.1] mb-6"
                        style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                        Experiences That Begin<br />
                        Right Outside Your Door
                    </h2>
                    <p className="text-white/80 text-[15px] leading-[1.9] mb-8"
                       style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                        At Meru Garden Lodge, adventure doesn&apos;t require long drives — it begins the moment you step outside.
                    </p>
                    <div className="w-14 h-[1px] bg-[#B8854B] mb-8" />

                    {/* Experience list */}
                    <div className="space-y-6 mb-10">
                        {experiences.map((exp, i) => (
                            <div key={i} className="group">
                                <h3 className="text-xl md:text-2xl text-white mb-1 group-hover:text-[#B8854B] transition-colors duration-300"
                                    style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                                    {exp.title}
                                </h3>
                                <p className="text-white/50 text-sm leading-relaxed"
                                   style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                    {exp.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    <a href="#book" className="btn-amber w-fit">
                        Plan Your Adventure
                    </a>
                </div>

                {/* Right: Full-bleed coffee tour image */}
                <div className="reveal-right relative min-h-[400px] lg:min-h-full img-zoom order-1 lg:order-2">
                    <Image
                        src="/images/lodge/coffee-tour.png"
                        alt="Coffee cultural tour in the Meru foothills"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>

            {/* Distance Strip */}
            <div className="reveal py-6" style={{ backgroundColor: "#113D26" }}>
                <div className="container mx-auto px-6">
                    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
                        {distances.map((d, i) => (
                            <span key={i} className="flex items-center gap-2 text-white/80 text-sm"
                                  style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                <span className="font-semibold text-[#B8854B]">{d.time}</span>
                                <ArrowRight className="w-3 h-3 text-white/30" />
                                <span>{d.place}</span>
                                {i < distances.length - 1 && (
                                    <span className="text-white/20 ml-2">|</span>
                                )}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
