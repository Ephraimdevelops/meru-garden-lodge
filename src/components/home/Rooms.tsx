"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { rooms } from "@/lib/roomData";
import { ArrowRight } from "lucide-react";

export function Rooms() {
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
        const els = sectionRef.current?.querySelectorAll(".reveal");
        els?.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    const amenities = ["Air Conditioning", "Hot Shower", "Double Bed", "Double Sofa", "Reading Table", "Mini Kitchenette", "Microwave", "Kettle", "Basic Utensils"];

    return (
        <section id="rooms" ref={sectionRef} className="section-padding bg-white">
            <div className="container mx-auto px-6 md:px-8">
                {/* Section Header — editorial centered */}
                <div className="text-center max-w-3xl mx-auto mb-16 reveal">
                    <div className="editorial-divider" style={{ marginBottom: "28px" }} />
                    <h2 className="text-4xl md:text-5xl lg:text-[56px] mb-4 text-[#1E1A18]"
                        style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                        Thoughtfully Designed Spaces<br/>for Rest, Privacy, and Comfort
                    </h2>
                    <div className="editorial-divider" style={{ marginBottom: "28px" }} />
                    <div className="text-[#6B635B] text-lg max-w-3xl mx-auto space-y-4"
                         style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                        <p>
                            Our eight exclusive studio rooms are designed for travelers who value space, quiet, and simplicity done well.
                        </p>
                        <p>
                            Each room opens into the garden, offering uninterrupted views toward Mount Meru and allowing natural light and fresh air to shape your stay.
                        </p>
                        <p>
                            Whether you stay for one night or several, your room becomes a calm, secure base — before and after your adventures.
                        </p>
                    </div>
                </div>

                {/* Room Cards — linked to individual room pages */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {rooms.map((room, i) => (
                        <Link
                            key={room.slug}
                            href={`/rooms/${room.slug}`}
                            className="reveal lodge-card group block"
                            style={{ transitionDelay: `${i * 150}ms` }}
                        >
                            {/* Room Photo with zoom */}
                            <div className="relative h-72 md:h-80 overflow-hidden img-zoom">
                                <Image
                                    src={room.heroImage}
                                    alt={room.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>

                            {/* Room Info */}
                            <div className="p-6 md:p-8 text-center" style={{ backgroundColor: "var(--warm-cream)" }}>
                                <h3 className="text-2xl md:text-[28px] mb-2"
                                    style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif", color: "#2A2420" }}>
                                    {room.name}
                                </h3>
                                <p className="text-[#6B635B] text-sm italic mb-6"
                                   style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                                    {room.priceLabel}
                                </p>
                                <span className="btn-outline text-xs px-8 py-3 inline-flex items-center gap-2">
                                    More Details <ArrowRight className="w-3.5 h-3.5" />
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Amenity Strip */}
                <div className="reveal text-center">
                    <p className="text-[#6B635B] leading-[1.8] mb-8 max-w-2xl mx-auto"
                       style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                        Inside, you&apos;ll find a perfect balance of functionality and comfort. The rooms feature soft bedding, spacious layouts with private seating, and dedicated working areas.
                        Each bathroom is beautifully clean and modern with reliable hot water, while the inclusion of a kitchenette ensures light, flexible living.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
                        {amenities.map((item, i) => (
                            <span key={i} className="flex items-center gap-2">
                                <span className="text-[#6B635B] text-sm"
                                      style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                    {item}
                                </span>
                                {i < amenities.length - 1 && (
                                    <span className="text-[var(--border)]">·</span>
                                )}
                            </span>
                        ))}
                    </div>
                    <p className="text-[#0A2617] text-xs mt-4 tracking-[2px] uppercase font-semibold"
                       style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                        All 8 spacious studio rooms operate on a Bed &amp; Breakfast basis
                    </p>
                </div>
            </div>
        </section>
    );
}
