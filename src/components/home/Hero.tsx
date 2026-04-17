"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
    {
        id: 1,
        image: "/images/image.png",
        label: "WELCOME TO MERU GARDEN LODGE",
        headline: "A Garden Sanctuary\nBeneath Mount Meru",
        supporting: "Wake up to mountain views, birdsong, and the quiet rhythm of nature — just outside Arusha.",
        ctas: [
            { text: "Book Your Stay", href: "#rooms", primary: true },
            { text: "Explore the Lodge", href: "#why-meru", primary: false }
        ]
    },
    {
        id: 2,
        image: "/images/lodge/pool-mountain.png",
        label: "YOUR SAFARI STARTS HERE",
        headline: "Minutes from Arusha.\nGateway to Tanzania's Greatest Parks.",
        supporting: "Seamless access to Serengeti, Ngorongoro, Tarangire, and Lake Manyara — without the city noise.",
        ctas: [
            { text: "Plan Your Stay", href: "#rooms", primary: true },
            { text: "View Experiences", href: "#experiences", primary: false }
        ]
    },
    {
        id: 3,
        image: "/images/lodge/culture-corner.png",
        label: "AUTHENTIC MERU EXPERIENCE",
        headline: "Rooted in Culture.\nDesigned for Connection.",
        supporting: "Discover Meru traditions, coffee journeys, and local stories — all within your stay.",
        ctas: [
            { text: "Discover Culture", href: "#culture", primary: true },
            { text: "Learn More", href: "#why-meru", primary: false }
        ]
    },
    {
        id: 4,
        image: "/images/lodge/coffee-tour.png",
        label: "GARDEN LIVING",
        headline: "Slow Evenings, Fresh Flavours,\nOpen Skies",
        supporting: "Enjoy breakfast in the garden, local cuisine, and peaceful nights by the fire under African skies.",
        ctas: [
            { text: "View Amenities", href: "#facilities", primary: true },
            { text: "Book Direct", href: "#book", primary: false }
        ]
    }
];

export function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 6000); // 6 seconds
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="hero" className="relative h-screen min-h-[700px] w-full overflow-hidden bg-[#0A2617]">
            <AnimatePresence mode="sync">
                {slides.map((slide, index) => (
                    index === currentSlide && (
                        <motion.div
                            key={slide.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                            className="absolute inset-0 z-0"
                        >
                            <Image
                                src={slide.image}
                                alt={slide.headline}
                                fill
                                priority={index === 0}
                                className="object-cover ken-burns"
                            />
                            {/* Gradient overlays aiming for left-aligned text readability */}
                            <div className="absolute inset-0 bg-gradient-to-r from-[#0A2617]/80 via-[#0A2617]/40 to-transparent" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0A2617]/90 via-transparent to-transparent" />
                        </motion.div>
                    )
                ))}
            </AnimatePresence>

            {/* Left Aligned Content */}
            <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-16 lg:px-24 max-w-7xl mx-auto">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentSlide}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 30 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                        className="flex flex-col items-start max-w-3xl"
                    >
                        {/* Label */}
                        <p className="text-[#B8854B] text-[11px] md:text-xs tracking-[5px] uppercase font-semibold mb-6"
                            style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                            {slides[currentSlide].label}
                        </p>

                        {/* Headline */}
                        <h1 className="text-4xl md:text-5xl lg:text-[70px] text-white leading-[1.1] mb-6 font-light whitespace-pre-line"
                            style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                            {slides[currentSlide].headline}
                        </h1>

                        {/* Supporting Text */}
                        <p className="text-white/90 text-lg md:text-xl font-light mb-10 leading-[1.8] max-w-2xl"
                            style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                            {slides[currentSlide].supporting}
                        </p>

                        {/* CTAs */}
                        <div className="flex flex-col sm:flex-row items-start gap-4">
                            {slides[currentSlide].ctas.map((cta, i) => (
                                <a
                                    key={i}
                                    href={cta.href}
                                    className={`${
                                        cta.primary ? "btn-amber" : "btn-outline-white border-white/30 hover:bg-white/10"
                                    } min-w-[200px] text-center`}
                                >
                                    {cta.text}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Slide Navigation Dots */}
            <div className="absolute bottom-10 left-6 md:left-16 lg:left-24 z-20 flex gap-3">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrentSlide(i)}
                        className={`transition-all duration-500 rounded-full ${
                            i === currentSlide ? "w-8 h-1.5 bg-[#B8854B]" : "w-1.5 h-1.5 bg-white/40 hover:bg-white/70"
                        }`}
                        aria-label={`Go to slide ${i + 1}`}
                    />
                ))}
            </div>
        </section>
    );
}
