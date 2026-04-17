"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { blogPosts, getAllCategories } from "@/lib/blogData";
import { ArrowRight, Calendar } from "lucide-react";

export function BlogListContent() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [activeCategory, setActiveCategory] = useState("All");
    const categories = ["All", ...getAllCategories()];

    const filteredPosts = activeCategory === "All"
        ? blogPosts
        : blogPosts.filter((p) => p.category === activeCategory);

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
    }, [activeCategory]);

    return (
        <div ref={sectionRef}>
            {/* Category Filter */}
            <section className="py-8 bg-[var(--warm-cream)] border-b border-[#E5E0D8]">
                <div className="container mx-auto px-6 md:px-8 flex flex-wrap items-center justify-center gap-3">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-6 py-2.5 text-xs uppercase tracking-[1.5px] font-semibold transition-all duration-300 ${
                                activeCategory === cat
                                    ? "bg-[#0A2617] text-white"
                                    : "bg-white text-[#6B635B] border border-[#E5E0D8] hover:border-[#2A2420] hover:text-[#2A2420]"
                            }`}
                            style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </section>

            {/* Blog Grid */}
            <section className="section-padding bg-white">
                <div className="container mx-auto px-6 md:px-8 max-w-7xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {filteredPosts.map((post, i) => (
                            <Link
                                href={`/blog/${post.slug}`}
                                key={post.slug}
                                className="reveal group cursor-pointer flex flex-col h-full"
                                style={{ transitionDelay: `${i * 120}ms` }}
                            >
                                {/* Image */}
                                <div className="relative h-64 w-full overflow-hidden mb-6">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    {/* Category Badge */}
                                    <div className="absolute top-4 left-4 bg-[#0A2617]/90 text-white text-[10px] uppercase tracking-[2px] px-4 py-1.5 font-semibold"
                                         style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                        {post.category}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex-grow flex flex-col">
                                    <div className="flex items-center gap-3 mb-3">
                                        <Calendar className="w-3.5 h-3.5 text-[#B8854B]" />
                                        <p
                                            className="text-[#B8854B] text-[11px] font-semibold uppercase tracking-[2px]"
                                            style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                                        >
                                            {post.date}
                                        </p>
                                        <span className="text-[#E5E0D8]">·</span>
                                        <p
                                            className="text-[#6B635B] text-[11px] uppercase tracking-[1px]"
                                            style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                                        >
                                            {post.readTime}
                                        </p>
                                    </div>

                                    <h3
                                        className="text-2xl mb-4 group-hover:text-[#1A4D2E] transition-colors duration-300"
                                        style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif", color: "#2A2420", lineHeight: "1.25" }}
                                    >
                                        {post.title}
                                    </h3>

                                    <p
                                        className="text-[#6B635B] text-[15px] leading-relaxed mb-6 flex-grow"
                                        style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                                    >
                                        {post.excerpt}
                                    </p>

                                    <div
                                        className="mt-auto inline-flex items-center gap-2 text-[#2A2420] text-sm font-semibold uppercase tracking-[1.5px] group-hover:text-[#B8854B] transition-colors"
                                        style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                                    >
                                        Read Story <ArrowRight className="w-4 h-4" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {filteredPosts.length === 0 && (
                        <div className="text-center py-20">
                            <p className="text-[#6B635B] text-lg" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                No stories found in this category yet.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}
