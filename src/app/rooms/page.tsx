import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { RoomsListContent } from "./RoomsListContent";

export const metadata = {
    title: "Rooms & Suites | Meru Garden Lodge — From $75/night",
    description: "Discover our 8 spacious studio rooms at Meru Garden Lodge. Garden View Studio, Mount Meru Suite, and Heritage Room — all on a B&B basis in Tengeru, Arusha.",
    openGraph: {
        title: "Rooms & Suites | Meru Garden Lodge",
        description: "8 spacious studio rooms with garden access, mountain views, and full breakfast included.",
    },
};

export default function RoomsPage() {
    return (
        <main className="min-h-screen bg-white overflow-x-hidden">
            <Header />
            
            {/* Minimal Hero Header for Inner Page */}
            <section className="bg-[var(--warm-cream)] pt-32 pb-20 px-6 text-center">
                <div className="container mx-auto">
                    <p className="text-[var(--harvest-amber)] text-[11px] md:text-xs tracking-[5px] uppercase font-semibold mb-6"
                       style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                        Accommodation
                    </p>
                    <h1 className="text-5xl md:text-6xl text-[var(--charcoal)] leading-[1.1] mb-6"
                        style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                        Our Rooms &amp; Suites
                    </h1>
                    <div className="editorial-divider" />
                    <p className="text-[#6B635B] text-lg max-w-2xl mx-auto"
                       style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                        Intimately attuned to nature. Discover the perfect space to rest before or after your Serengeti adventure.
                    </p>
                </div>
            </section>
            
            <RoomsListContent />
            
            <Footer />
        </main>
    );
}
