"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import { MessageCircle, Mail, ExternalLink, Send, Clock } from "lucide-react";

export function BookNow() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [formState, setFormState] = useState({
        name: "",
        email: "",
        checkIn: "",
        checkOut: "",
        guests: "2",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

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

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
    };

    return (
        <section id="book" ref={sectionRef} className="py-24 bg-[#0A2617]">
            <div className="container mx-auto px-6 md:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                    
                    {/* Left: Beautiful Typography & CTA */}
                    <div className="reveal flex flex-col justify-center">
                        <p className="text-[#B8854B] text-[11px] uppercase tracking-[4px] font-semibold mb-6" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                            Reserve Your Stay
                        </p>
                        <h2 className="text-4xl md:text-5xl lg:text-[56px] text-white leading-[1.1] mb-8"
                            style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                            Your Time in Tanzania<br className="hidden md:block" /> Deserves the Right Beginning.
                        </h2>
                        
                        <div className="space-y-4 text-white/80 text-lg mb-12 max-w-md leading-relaxed"
                             style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                            <p className="font-medium text-white/90">
                                Before the safari.<br />
                                After the adventure.<br />
                                In between it all.
                            </p>
                            <p>
                                Meru Garden Lodge offers you a place to pause, breathe, and experience Tanzania beyond the game drive.
                            </p>
                            <p className="pt-2">
                                Book direct for the best rates, personal attention, and a stay that feels truly yours.
                            </p>
                        </div>

                        {/* Solid External Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 max-w-lg">
                            <a href="https://wa.me/255123456789" 
                               target="_blank" rel="noopener noreferrer"
                               className="flex items-center justify-center gap-2 py-4 px-8 bg-[#25D366] text-white font-semibold text-[13px] uppercase tracking-[1.5px] hover:bg-[#1DA851] transition-all duration-300 w-full sm:w-auto">
                                <MessageCircle className="w-5 h-5" />
                                WhatsApp Us
                            </a>
                            <a href="mailto:info@merugardenlodge.com"
                               className="flex items-center justify-center gap-2 py-4 px-8 border border-white/20 text-white font-semibold text-[13px] uppercase tracking-[1.5px] hover:bg-white/10 hover:border-white transition-all duration-300 w-full sm:w-auto">
                                <Mail className="w-5 h-5" />
                                Email Us
                            </a>
                        </div>
                        <a href="https://www.booking.com" 
                           target="_blank" rel="noopener noreferrer"
                           className="flex items-center justify-center gap-2 py-4 px-8 bg-[#B8854B] text-[#0A2617] font-semibold text-[13px] uppercase tracking-[1.5px] hover:bg-white transition-all duration-300 w-full sm:max-w-lg mt-4">
                            <ExternalLink className="w-5 h-5" />
                            Book on Booking.com
                        </a>
                    </div>

                    {/* Right: Clean Solid Premium Form (No Glassmorphism) */}
                    <div className="reveal" style={{ transitionDelay: "150ms" }}>
                        <div className="bg-[#FDFBF7] rounded-sm p-10 md:p-12 shadow-2xl">
                            <h3 className="text-3xl text-[#1E1A18] mb-8"
                                style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                                Send an Enquiry
                            </h3>

                            {submitted ? (
                                <div className="py-16 text-center h-[400px] flex flex-col justify-center items-center">
                                    <div className="w-16 h-16 rounded-full bg-[#B8854B]/10 flex items-center justify-center mb-6">
                                        <svg className="w-8 h-8 text-[#B8854B]" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <p className="text-[#1E1A18] text-2xl font-medium mb-3" style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                                        Enquiry Received
                                    </p>
                                    <p className="text-[#6B635B] text-base" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                        Thank you. We will respond to you within 2 hours.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className="text-[#1E1A18] text-xs font-semibold uppercase tracking-wider block mb-2" style={{ fontFamily: "Arial, sans-serif" }}>
                                                Name
                                            </label>
                                            <input
                                                type="text" required
                                                value={formState.name}
                                                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                                className="w-full bg-white border border-[#E5E0D8] rounded-none px-4 py-3.5 text-[#1E1A18] text-sm placeholder:text-[#A19D98] focus:outline-none focus:border-[#B8854B] focus:ring-1 focus:ring-[#B8854B] transition-all"
                                                placeholder="Your full name"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-[#1E1A18] text-xs font-semibold uppercase tracking-wider block mb-2" style={{ fontFamily: "Arial, sans-serif" }}>
                                                Email Address
                                            </label>
                                            <input
                                                type="email" required
                                                value={formState.email}
                                                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                                className="w-full bg-white border border-[#E5E0D8] rounded-none px-4 py-3.5 text-[#1E1A18] text-sm placeholder:text-[#A19D98] focus:outline-none focus:border-[#B8854B] focus:ring-1 focus:ring-[#B8854B] transition-all"
                                                placeholder="your@email.com"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className="text-[#1E1A18] text-xs font-semibold uppercase tracking-wider block mb-2" style={{ fontFamily: "Arial, sans-serif" }}>
                                                Check-in Date
                                            </label>
                                            <input
                                                type="date" required
                                                value={formState.checkIn}
                                                onChange={(e) => setFormState({ ...formState, checkIn: e.target.value })}
                                                className="w-full bg-white border border-[#E5E0D8] rounded-none px-4 py-3.5 text-[#1E1A18] text-sm focus:outline-none focus:border-[#B8854B] focus:ring-1 focus:ring-[#B8854B] transition-all"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-[#1E1A18] text-xs font-semibold uppercase tracking-wider block mb-2" style={{ fontFamily: "Arial, sans-serif" }}>
                                                Check-out Date
                                            </label>
                                            <input
                                                type="date" required
                                                value={formState.checkOut}
                                                onChange={(e) => setFormState({ ...formState, checkOut: e.target.value })}
                                                className="w-full bg-white border border-[#E5E0D8] rounded-none px-4 py-3.5 text-[#1E1A18] text-sm focus:outline-none focus:border-[#B8854B] focus:ring-1 focus:ring-[#B8854B] transition-all"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-[#1E1A18] text-xs font-semibold uppercase tracking-wider block mb-2" style={{ fontFamily: "Arial, sans-serif" }}>
                                            Number of Guests
                                        </label>
                                        <select
                                            value={formState.guests}
                                            onChange={(e) => setFormState({ ...formState, guests: e.target.value })}
                                            className="w-full bg-white border border-[#E5E0D8] rounded-none px-4 py-3.5 text-[#1E1A18] text-sm focus:outline-none focus:border-[#B8854B] focus:ring-1 focus:ring-[#B8854B] transition-all"
                                        >
                                            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                                                <option key={n} value={n}>
                                                    {n} {n === 1 ? "Guest" : "Guests"}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="text-[#1E1A18] text-xs font-semibold uppercase tracking-wider block mb-2" style={{ fontFamily: "Arial, sans-serif" }}>
                                            Special Requests (Optional)
                                        </label>
                                        <textarea
                                            rows={3}
                                            value={formState.message}
                                            onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                            className="w-full bg-white border border-[#E5E0D8] rounded-none px-4 py-3.5 text-[#1E1A18] text-sm placeholder:text-[#A19D98] focus:outline-none focus:border-[#B8854B] focus:ring-1 focus:ring-[#B8854B] transition-all resize-none"
                                            placeholder="Tell us about any dietary requirements, early check-in needs, etc."
                                        />
                                    </div>

                                    <button type="submit" className="w-full py-4.5 bg-[#0A2617] text-white text-[13px] uppercase tracking-[2px] font-bold hover:bg-[#B8854B] transition-colors duration-400 mt-2 flex justify-center items-center gap-2">
                                        <Send className="w-4 h-4" />
                                        Submit Enquiry
                                    </button>
                                </form>
                            )}

                            {/* Response time */}
                            <div className="flex items-center justify-center gap-2 mt-8 text-[#6B635B] text-[11px] uppercase tracking-[1.5px]" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                <Clock className="w-3 h-3" />
                                We aim to respond within 2 hours
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
