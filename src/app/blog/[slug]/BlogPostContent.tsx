"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { BlogPost, getRelatedPosts } from "@/lib/blogData";
import { ArrowLeft, ArrowRight, Calendar, Clock, Tag } from "lucide-react";

export function BlogPostContent({ post }: { post: BlogPost }) {
    const sectionRef = useRef<HTMLDivElement>(null);
    const relatedPosts = getRelatedPosts(post.slug);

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

    return (
        <div ref={sectionRef}>
            {/* ─── Hero Cover Image ─── */}
            <section className="relative h-[50vh] md:h-[65vh] w-full overflow-hidden">
                <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    priority
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2617]/95 via-[#0A2617]/40 to-[#0A2617]/20" />

                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 pb-16 px-6 md:px-16 lg:px-24">
                    <div className="container mx-auto max-w-4xl">
                        {/* Breadcrumb */}
                        <div className="flex items-center gap-2 mb-6">
                            <Link
                                href="/blog"
                                className="text-white/60 text-xs uppercase tracking-[2px] hover:text-white transition-colors flex items-center gap-2"
                                style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                            >
                                <ArrowLeft className="w-3.5 h-3.5" />
                                All Stories
                            </Link>
                            <span className="text-white/30 text-xs">→</span>
                            <span
                                className="text-[#B8854B] text-xs uppercase tracking-[2px]"
                                style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                            >
                                {post.category}
                            </span>
                        </div>

                        <h1
                            className="text-3xl md:text-5xl lg:text-[60px] text-white leading-[1.1] mb-6"
                            style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}
                        >
                            {post.title}
                        </h1>

                        {/* Meta info */}
                        <div className="flex flex-wrap items-center gap-6 text-white/60 text-sm" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-[#B8854B]" />
                                {post.date}
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-[#B8854B]" />
                                {post.readTime}
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-white/80">{post.author}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── Article Content ─── */}
            <section className="py-16 md:py-24 bg-white">
                <div className="container mx-auto px-6 md:px-8 max-w-3xl">
                    {/* Excerpt/Lead */}
                    <div className="reveal mb-12">
                        <p
                            className="text-xl md:text-2xl text-[#2A2420] leading-[1.7] italic"
                            style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}
                        >
                            {post.excerpt}
                        </p>
                        <div className="editorial-divider-left mt-8" />
                    </div>

                    {/* Rich Content */}
                    <article
                        className="reveal prose prose-lg max-w-none
                            prose-headings:font-normal prose-headings:text-[#1E1A18]
                            prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6
                            prose-p:text-[#4A4440] prose-p:leading-[1.9] prose-p:text-[16px]
                            prose-blockquote:border-l-[#B8854B] prose-blockquote:bg-[#FDFBF7] prose-blockquote:py-6 prose-blockquote:px-8 prose-blockquote:not-italic prose-blockquote:text-[#2A2420] prose-blockquote:rounded-r-sm
                            prose-strong:text-[#1E1A18]
                            prose-a:text-[#B8854B] prose-a:no-underline hover:prose-a:underline"
                        style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />

                    {/* Tags */}
                    <div className="reveal mt-16 pt-8 border-t border-[#E5E0D8]">
                        <div className="flex items-center gap-3 flex-wrap">
                            <Tag className="w-4 h-4 text-[#B8854B]" />
                            {post.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="text-xs uppercase tracking-[1.5px] text-[#6B635B] bg-[#F8F5EF] px-4 py-2 font-medium"
                                    style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── CTA Banner ─── */}
            <section className="py-16 bg-[#0A2617]">
                <div className="container mx-auto px-6 md:px-8 text-center max-w-3xl reveal">
                    <p
                        className="text-[#B8854B] text-[11px] uppercase tracking-[4px] font-semibold mb-4"
                        style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                    >
                        Plan Your Visit
                    </p>
                    <h2
                        className="text-3xl md:text-4xl text-white mb-6"
                        style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}
                    >
                        Experience It for Yourself
                    </h2>
                    <p
                        className="text-white/70 text-base mb-8 max-w-xl mx-auto"
                        style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                    >
                        Come stay at Meru Garden Lodge and discover the stories, flavours, and landscapes that make this place unforgettable.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/book-now" className="btn-amber">
                            Book Your Stay
                        </Link>
                        <Link href="/rooms" className="btn-outline-white border-white/30 hover:bg-white/10">
                            View Our Rooms
                        </Link>
                    </div>
                </div>
            </section>

            {/* ─── Related Posts ─── */}
            <section className="section-padding bg-white">
                <div className="container mx-auto px-6 md:px-8 max-w-7xl">
                    <div className="text-center mb-16 reveal">
                        <p className="section-label">Keep Reading</p>
                        <h2
                            className="text-3xl md:text-4xl text-[#1E1A18]"
                            style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}
                        >
                            More Stories
                        </h2>
                        <div className="editorial-divider" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
                        {relatedPosts.map((related, i) => (
                            <Link
                                key={related.slug}
                                href={`/blog/${related.slug}`}
                                className="reveal group cursor-pointer flex flex-col h-full"
                                style={{ transitionDelay: `${i * 150}ms` }}
                            >
                                <div className="relative h-64 w-full overflow-hidden mb-6">
                                    <Image
                                        src={related.image}
                                        alt={related.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute top-4 left-4 bg-[#0A2617]/90 text-white text-[10px] uppercase tracking-[2px] px-4 py-1.5 font-semibold"
                                         style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                        {related.category}
                                    </div>
                                </div>
                                <div className="flex-grow flex flex-col">
                                    <p
                                        className="text-[#B8854B] text-[11px] font-semibold uppercase tracking-[2px] mb-3"
                                        style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                                    >
                                        {related.date}
                                    </p>
                                    <h3
                                        className="text-2xl mb-4 group-hover:text-[#1A4D2E] transition-colors duration-300"
                                        style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif", color: "#2A2420", lineHeight: "1.25" }}
                                    >
                                        {related.title}
                                    </h3>
                                    <p
                                        className="text-[#6B635B] text-[15px] leading-relaxed mb-6 flex-grow"
                                        style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                                    >
                                        {related.excerpt}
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

                    <div className="text-center mt-16 reveal">
                        <Link href="/blog" className="btn-outline">
                            View All Stories
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
