"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Room, getOtherRooms } from "@/lib/roomData";
import { RoomBookingForm } from "@/components/forms/RoomBookingForm";
import {
    Bed,
    Users,
    Maximize2,
    Eye,
    ChevronLeft,
    ChevronRight,
    Check,
    ArrowRight,
} from "lucide-react";

export function RoomDetailContent({ room }: { room: Room }) {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [selectedImage, setSelectedImage] = useState(0);
    const otherRooms = getOtherRooms(room.slug);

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

    const nextImage = () => setSelectedImage((prev) => (prev + 1) % room.images.length);
    const prevImage = () => setSelectedImage((prev) => (prev - 1 + room.images.length) % room.images.length);

    return (
        <div ref={sectionRef}>
            {/* ─── Hero Banner ─── */}
            <section className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden">
                <Image
                    src={room.heroImage}
                    alt={room.name}
                    fill
                    priority
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2617]/90 via-[#0A2617]/30 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0A2617]/50 to-transparent" />

                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 pb-16 px-6 md:px-16 lg:px-24">
                    <div className="container mx-auto max-w-7xl">
                        {/* Breadcrumb */}
                        <div className="flex items-center gap-2 mb-6">
                            <Link
                                href="/rooms"
                                className="text-white/60 text-xs uppercase tracking-[2px] hover:text-white transition-colors"
                                style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                            >
                                Rooms
                            </Link>
                            <span className="text-white/30 text-xs">→</span>
                            <span
                                className="text-[#B8854B] text-xs uppercase tracking-[2px]"
                                style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                            >
                                {room.name}
                            </span>
                        </div>

                        <h1
                            className="text-4xl md:text-6xl lg:text-[72px] text-white leading-[1.1] mb-4"
                            style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}
                        >
                            {room.name}
                        </h1>
                        <p
                            className="text-white/80 text-lg md:text-xl italic max-w-2xl"
                            style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}
                        >
                            {room.tagline}
                        </p>

                        {/* Quick stats */}
                        <div className="flex flex-wrap gap-6 mt-8">
                            {[
                                { icon: <Bed className="w-4 h-4" />, label: room.bedType },
                                { icon: <Users className="w-4 h-4" />, label: room.capacity },
                                { icon: <Maximize2 className="w-4 h-4" />, label: room.size },
                                { icon: <Eye className="w-4 h-4" />, label: room.view },
                            ].map((stat, i) => (
                                <div key={i} className="flex items-center gap-2 text-white/70 text-sm" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                    <span className="text-[#B8854B]">{stat.icon}</span>
                                    {stat.label}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── Price Banner ─── */}
            <section className="bg-[#0A2617] py-5 border-b border-white/10">
                <div className="container mx-auto px-6 md:px-8 flex flex-col sm:flex-row items-center justify-between max-w-7xl gap-4">
                    <div className="flex items-baseline gap-3">
                        <span
                            className="text-white text-3xl md:text-4xl"
                            style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}
                        >
                            ${room.price}
                        </span>
                        <span className="text-white/50 text-sm" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                            per night · B&B included
                        </span>
                    </div>
                    <a
                        href="#booking"
                        className="btn-amber text-xs px-8 py-3"
                    >
                        Book This Room
                    </a>
                </div>
            </section>

            {/* ─── Room Description ─── */}
            <section className="section-padding bg-white">
                <div className="container mx-auto px-6 md:px-8 max-w-7xl">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
                        {/* Description — 3 cols */}
                        <div className="lg:col-span-3 reveal">
                            <p
                                className="section-label"
                            >
                                About This Room
                            </p>
                            <h2
                                className="text-3xl md:text-4xl lg:text-[48px] mb-8 text-[#1E1A18] leading-[1.15]"
                                style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}
                            >
                                {room.name}
                            </h2>
                            <div className="editorial-divider-left" />
                            <div className="space-y-5 text-[#6B635B] text-[16px] leading-[1.85]" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                {room.description.map((para, i) => (
                                    <p key={i}>{para}</p>
                                ))}
                            </div>

                            {/* Highlights */}
                            <div className="mt-12">
                                <h3
                                    className="text-2xl mb-6 text-[#1E1A18]"
                                    style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}
                                >
                                    Room Highlights
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {room.highlights.map((highlight, i) => (
                                        <div key={i} className="flex items-start gap-3">
                                            <div className="w-6 h-6 rounded-full bg-[#B8854B]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                <Check className="w-3.5 h-3.5 text-[#B8854B]" />
                                            </div>
                                            <span className="text-[#2A2420] text-[15px]" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                                {highlight}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Amenities Sidebar — 2 cols */}
                        <div className="lg:col-span-2 reveal" style={{ transitionDelay: "150ms" }}>
                            <div className="bg-[var(--warm-cream)] p-8 md:p-10 sticky top-28">
                                <h3
                                    className="text-2xl mb-6 text-[#1E1A18]"
                                    style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}
                                >
                                    Room Amenities
                                </h3>
                                <div className="editorial-divider-left" style={{ marginTop: "0" }} />
                                <div className="space-y-3">
                                    {room.amenities.map((amenity, i) => (
                                        <div key={i} className="flex items-center gap-3 py-2 border-b border-[#E5E0D8]/50 last:border-0">
                                            <span className="w-1.5 h-1.5 rounded-full bg-[#B8854B]" />
                                            <span className="text-[#4A4440] text-sm" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                                {amenity}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                {/* Quick Info */}
                                <div className="mt-8 pt-6 border-t border-[#E5E0D8] space-y-4">
                                    {[
                                        { label: "Bed", value: room.bedType },
                                        { label: "Size", value: room.size },
                                        { label: "Max Guests", value: room.capacity },
                                        { label: "View", value: room.view },
                                        { label: "Basis", value: "Bed & Breakfast" },
                                    ].map((info, i) => (
                                        <div key={i} className="flex justify-between text-sm">
                                            <span className="text-[#6B635B]" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>{info.label}</span>
                                            <span className="text-[#2A2420] font-medium" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>{info.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── Image Gallery ─── */}
            <section className="py-16 bg-[var(--warm-cream)]">
                <div className="container mx-auto px-6 md:px-8 max-w-7xl">
                    <div className="text-center mb-12 reveal">
                        <p className="section-label">Gallery</p>
                        <h2
                            className="text-3xl md:text-4xl text-[#1E1A18]"
                            style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}
                        >
                            A Closer Look
                        </h2>
                    </div>

                    {/* Main Image */}
                    <div className="reveal relative h-[50vh] md:h-[65vh] w-full overflow-hidden mb-4 group">
                        <Image
                            src={room.images[selectedImage]}
                            alt={`${room.name} - Image ${selectedImage + 1}`}
                            fill
                            className="object-cover transition-transform duration-700"
                        />

                        {/* Navigation arrows */}
                        <button
                            onClick={prevImage}
                            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white"
                            aria-label="Previous image"
                        >
                            <ChevronLeft className="w-5 h-5 text-[#2A2420]" />
                        </button>
                        <button
                            onClick={nextImage}
                            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white"
                            aria-label="Next image"
                        >
                            <ChevronRight className="w-5 h-5 text-[#2A2420]" />
                        </button>

                        {/* Counter */}
                        <div className="absolute bottom-4 right-4 bg-black/50 text-white text-xs px-4 py-2 tracking-wider" style={{ fontFamily: "var(--font-sans)" }}>
                            {selectedImage + 1} / {room.images.length}
                        </div>
                    </div>

                    {/* Thumbnails */}
                    <div className="grid grid-cols-4 gap-3">
                        {room.images.map((img, i) => (
                            <button
                                key={i}
                                onClick={() => setSelectedImage(i)}
                                className={`relative h-20 md:h-28 w-full overflow-hidden transition-all duration-300 ${
                                    i === selectedImage
                                        ? "ring-2 ring-[#B8854B] ring-offset-2"
                                        : "opacity-60 hover:opacity-100"
                                }`}
                            >
                                <Image
                                    src={img}
                                    alt={`${room.name} thumbnail ${i + 1}`}
                                    fill
                                    className="object-cover"
                                />
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── Booking Form Section ─── */}
            <section id="booking" className="py-24 bg-[#0A2617]">
                <div className="container mx-auto px-6 md:px-8 max-w-7xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Left: CTA Text */}
                        <div className="reveal">
                            <p
                                className="text-[#B8854B] text-[11px] uppercase tracking-[4px] font-semibold mb-6"
                                style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                            >
                                Reserve This Room
                            </p>
                            <h2
                                className="text-4xl md:text-5xl lg:text-[56px] text-white leading-[1.1] mb-8"
                                style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}
                            >
                                Ready to Experience<br className="hidden md:block" /> the {room.name}?
                            </h2>
                            <div className="space-y-4 text-white/80 text-lg mb-12 max-w-md leading-relaxed" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                <p>
                                    Starting from <strong className="text-white">${room.price} per night</strong> on a Bed &amp; Breakfast basis.
                                </p>
                                <p>
                                    Book directly with us via WhatsApp for the best rates, personal attention, and flexible check-in arrangements.
                                </p>
                            </div>

                            {/* Room features quick list */}
                            <div className="space-y-3">
                                {room.highlights.map((h, i) => (
                                    <div key={i} className="flex items-center gap-3 text-white/70 text-sm" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                        <Check className="w-4 h-4 text-[#B8854B]" />
                                        {h}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right: Booking Form */}
                        <div className="reveal" style={{ transitionDelay: "150ms" }}>
                            <RoomBookingForm preselectedRoom={room.slug} />
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── Other Rooms ─── */}
            <section className="section-padding bg-white">
                <div className="container mx-auto px-6 md:px-8 max-w-7xl">
                    <div className="text-center mb-16 reveal">
                        <p className="section-label">Explore More</p>
                        <h2
                            className="text-3xl md:text-4xl lg:text-[48px] text-[#1E1A18]"
                            style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}
                        >
                            Our Other Rooms
                        </h2>
                        <div className="editorial-divider" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {otherRooms.map((otherRoom, i) => (
                            <Link
                                key={otherRoom.slug}
                                href={`/rooms/${otherRoom.slug}`}
                                className="reveal lodge-card group flex flex-col h-full"
                                style={{ transitionDelay: `${i * 150}ms` }}
                            >
                                <div className="relative h-72 md:h-80 overflow-hidden img-zoom">
                                    <Image
                                        src={otherRoom.heroImage}
                                        alt={otherRoom.name}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-8 text-center flex-grow flex flex-col justify-center" style={{ backgroundColor: "var(--warm-cream)" }}>
                                    <h3
                                        className="text-2xl md:text-[28px] mb-2"
                                        style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif", color: "#2A2420" }}
                                    >
                                        {otherRoom.name}
                                    </h3>
                                    <p
                                        className="text-[#6B635B] text-sm italic mb-4"
                                        style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}
                                    >
                                        {otherRoom.priceLabel}
                                    </p>
                                    <div className="inline-flex items-center justify-center gap-2 text-[#2A2420] text-xs font-semibold uppercase tracking-[1.5px] group-hover:text-[#B8854B] transition-colors" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                        View Details <ArrowRight className="w-4 h-4" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
