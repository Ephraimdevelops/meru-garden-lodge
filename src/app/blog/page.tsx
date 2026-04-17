import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BlogListContent } from "./BlogListContent";

export const metadata = {
    title: "Journal & Stories | Meru Garden Lodge",
    description: "Stories, travel tips, and cultural insights from Meru Garden Lodge in Tengeru, Arusha. Your guide to authentic Tanzania.",
    openGraph: {
        title: "Journal & Stories | Meru Garden Lodge",
        description: "Stories, travel tips, and cultural insights from Meru Garden Lodge.",
    },
};

export default function BlogPage() {
    return (
        <main className="min-h-screen bg-white overflow-x-hidden">
            <Header />

            {/* Hero Header */}
            <section className="bg-[#0A2617] pt-32 pb-20 px-6 text-center">
                <div className="container mx-auto max-w-3xl">
                    <p
                        className="text-[#B8854B] text-[11px] md:text-xs tracking-[5px] uppercase font-semibold mb-6"
                        style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                    >
                        Journal &amp; Stories
                    </p>
                    <h1
                        className="text-5xl md:text-6xl text-white leading-[1.1] mb-6"
                        style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}
                    >
                        Stories from the Lodge
                    </h1>
                    <div className="w-16 h-[2px] bg-[#B8854B] mx-auto mb-8" />
                    <p
                        className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto"
                        style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                    >
                        Travel guides, cultural insights, and tales from our garden sanctuary at the foot of Mount Meru.
                    </p>
                </div>
            </section>

            <BlogListContent />

            <Footer />
        </main>
    );
}
