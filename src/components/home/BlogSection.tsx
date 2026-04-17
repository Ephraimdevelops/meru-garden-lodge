"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/blogData";
import { ArrowRight, Calendar } from "lucide-react";

export function BlogSection() {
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

    const displayPosts = blogPosts.slice(0, 3);

    return (
        <section id="journal" ref={sectionRef} className="section-padding bg-white">
            <div className="container mx-auto px-6 md:px-8">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 reveal">
                    <p className="section-label">Journal &amp; News</p>
                    <h2 className="text-4xl md:text-5xl lg:text-[56px] mb-4"
                        style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif", color: "#2A2420" }}>
                        Stories from the Lodge
                    </h2>
                    <div className="editorial-divider" />
                </div>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {displayPosts.map((post, i) => (
                        <Link
                            href={`/blog/${post.slug}`}
                            key={post.slug}
                            className="reveal group cursor-pointer flex flex-col h-full"
                            style={{ transitionDelay: `${i * 150}ms` }}
                        >
                            {/* Image */}
                            <div className="relative h-64 w-full overflow-hidden mb-6">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-90"
                                />
                                {/* Category Badge */}
                                <div className="absolute top-4 left-4 bg-[#0A2617]/90 text-white text-[10px] uppercase tracking-[2px] px-4 py-1.5 font-semibold"
                                     style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                    {post.category}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="flex-grow flex flex-col">
                                <div className="flex items-center gap-2 mb-3">
                                    <Calendar className="w-3.5 h-3.5 text-[#B8854B]" />
                                    <p className="text-[#C8823A] text-[11px] font-semibold uppercase tracking-[3px]"
                                       style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                        {post.date}
                                    </p>
                                </div>
                                <h3 className="text-2xl mb-4 group-hover:text-[#1A4D2E] transition-colors duration-300"
                                    style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif", color: "#2A2420", lineHeight: "1.25" }}>
                                    {post.title}
                                </h3>
                                <p className="text-[#6B635B] text-[15px] leading-relaxed mb-6 flex-grow"
                                   style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                    {post.excerpt}
                                </p>

                                <div className="mt-auto inline-flex items-center gap-2 text-[#2A2420] text-sm font-semibold uppercase tracking-[1.5px] group-hover:text-[#C8823A] transition-colors"
                                     style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                    Read Story <ArrowRight className="w-4 h-4" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* View All Button */}
                <div className="text-center mt-16 reveal">
                    <Link href="/blog" className="btn-outline">
                        View All Stories
                    </Link>
                </div>
            </div>
        </section>
    );
}
