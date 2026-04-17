"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Landmark, UtensilsCrossed } from "lucide-react";

export function CultureCorner() {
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

    return (
        <section id="culture" ref={sectionRef}>
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[650px]" style={{ backgroundColor: "var(--warm-cream)" }}>
                {/* Left: Large Photo */}
                <div className="reveal-left relative min-h-[450px] lg:min-h-full img-zoom">
                    <Image
                        src="/images/lodge/culture-corner.png"
                        alt="The Meru Cultural Heritage Collection at reception"
                        fill
                        className="object-cover"
                    />
                </div>

                {/* Right: Text Content */}
                <div className="reveal-right flex flex-col justify-center px-8 md:px-16 lg:px-20 py-16 lg:py-24">
                    <p className="section-label">Our Heritage</p>
                    <h2 className="text-3xl md:text-5xl lg:text-[48px] leading-[1.1] mb-6 text-[#1E1A18]"
                        style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                        Rooted in Meru Land —<br />
                        Designed to Be Felt, Not Just Seen
                    </h2>
                    <div className="editorial-divider-left" />

                    <div className="space-y-4 mb-8 text-[#6B635B] text-[15px] leading-[1.9]"
                         style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                        <p className="font-medium text-[#2A2420] text-lg mb-2">Meru Garden Lodge is not built on this land — it belongs to it.</p>
                        <p>
                            Set within the fertile foothills of Mount Meru, our lodge reflects the richness, resilience, and traditions of the Meru people. Every element — from the food we serve to the stories we share — carries meaning.
                        </p>
                        <p className="pt-2 font-medium text-[#2A2420]">At our dedicated Meru Corner, guests are invited to explore:</p>
                        <ul className="list-disc pl-5 mt-2 space-y-1">
                            <li>Cultural artefacts and storytelling</li>
                            <li>Language and local traditions</li>
                            <li>Everyday life of the Meru community</li>
                        </ul>
                        <p className="pt-2">
                            You won&apos;t just learn about the culture — you will experience it, naturally and respectfully. And through food — from roasted coffee to traditional dishes like loshoro — the identity of Meru comes alive in the most memorable way.
                        </p>
                    </div>

                    {/* Pull Quote — editorial italic */}
                    <div className="border-l-[3px] border-[#B8854B] pl-6 py-3 mb-10">
                        <p className="text-[#B8854B] text-xl md:text-[22px] italic leading-[1.6]"
                           style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                            &ldquo;Coffee and green plantains, true signatures of Meru land, are part of the experience 
                            at Meru Garden Lodge, where their rich flavours and stories are shared with our guests.&rdquo;
                        </p>
                    </div>

                    {/* Icon Stats */}
                    <div className="flex flex-col sm:flex-row gap-8">
                        <div className="flex items-center gap-4 group">
                            <div className="w-12 h-12 rounded-full border-[1.5px] border-[#0A2617]/20 flex items-center justify-center text-[#0A2617] group-hover:bg-[#0A2617] group-hover:text-white group-hover:border-[#0A2617] transition-all duration-400">
                                <Landmark className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="font-medium text-sm text-[#1E1A18]"
                                   style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                    Dedicated Meru Corner
                                </p>
                                <p className="text-xs text-[#6B635B]"
                                   style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                    At reception
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 group">
                            <div className="w-12 h-12 rounded-full border-[1.5px] border-[#0A2617]/20 flex items-center justify-center text-[#0A2617] group-hover:bg-[#0A2617] group-hover:text-white group-hover:border-[#0A2617] transition-all duration-400">
                                <UtensilsCrossed className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="font-medium text-sm text-[#1E1A18]"
                                   style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                    Local Barbecue &amp; Loshoro
                                </p>
                                <p className="text-xs text-[#6B635B]"
                                   style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                    Host of Meru origin
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
