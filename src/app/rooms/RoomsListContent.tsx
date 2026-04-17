"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { rooms } from "@/lib/roomData";
import { ArrowRight, Bed, Users, Maximize2 } from "lucide-react";

export function RoomsListContent() {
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
            { threshold: 0.05 }
        );
        const els = sectionRef.current?.querySelectorAll(".reveal");
        els?.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} className="section-padding bg-white">
            <div className="container mx-auto px-6 md:px-8 max-w-7xl">
                <div className="flex flex-col gap-24">
                    {rooms.map((room, i) => (
                        <div 
                            key={room.slug} 
                            className="reveal grid grid-cols-1 lg:grid-cols-2 gap-10 items-center group"
                            style={{ transitionDelay: "150ms" }}
                        >
                            {/* Image side - alternates left/right */}
                            <Link 
                                href={`/rooms/${room.slug}`}
                                className={`relative h-[400px] md:h-[500px] w-full overflow-hidden block ${i % 2 !== 0 ? 'lg:order-2' : ''}`}
                            >
                                <Image
                                    src={room.heroImage}
                                    alt={room.name}
                                    fill
                                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-[#0A2617]/0 group-hover:bg-[#0A2617]/10 transition-colors duration-500" />
                            </Link>

                            {/* Content side */}
                            <div className={`flex flex-col justify-center ${i % 2 !== 0 ? 'lg:order-1 lg:pr-12' : 'lg:pl-12'}`}>
                                <h2 
                                    className="text-3xl md:text-4xl text-[#1E1A18] mb-4"
                                    style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}
                                >
                                    {room.name}
                                </h2>
                                
                                <p 
                                    className="text-[#B8854B] text-lg italic mb-6"
                                    style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}
                                >
                                    {room.priceLabel}
                                </p>

                                <p 
                                    className="text-[#6B635B] text-[16px] leading-[1.8] mb-8"
                                    style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                                >
                                    {room.description[0]}
                                </p>

                                {/* Quick Stats */}
                                <div className="grid grid-cols-2 gap-y-4 gap-x-6 mb-10 pb-10 border-b border-[#E5E0D8]">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-[#FDFBF7] flex items-center justify-center flex-shrink-0 border border-[#E5E0D8]">
                                            <Bed className="w-4 h-4 text-[#B8854B]" />
                                        </div>
                                        <span className="text-[#4A4440] text-sm" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                            {room.bedType}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-[#FDFBF7] flex items-center justify-center flex-shrink-0 border border-[#E5E0D8]">
                                            <Users className="w-4 h-4 text-[#B8854B]" />
                                        </div>
                                        <span className="text-[#4A4440] text-sm" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                            {room.capacity}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-[#FDFBF7] flex items-center justify-center flex-shrink-0 border border-[#E5E0D8]">
                                            <Maximize2 className="w-4 h-4 text-[#B8854B]" />
                                        </div>
                                        <span className="text-[#4A4440] text-sm" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                            {room.size}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link href={`/rooms/${room.slug}`} className="btn-amber text-center">
                                        Explore Room
                                    </Link>
                                    <Link href={`/book-now?room=${room.slug}`} className="btn-outline text-center flex items-center justify-center gap-2 border-[#E5E0D8] hover:border-[#1E1A18]">
                                        Book Now
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
