"use client";

import { useState, Suspense } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { RoomBookingForm } from "@/components/forms/RoomBookingForm";
import { rooms } from "@/lib/roomData";
import { Check } from "lucide-react";

function BookNowContent() {
    const searchParams = useSearchParams();
    const initialRoom = searchParams.get("room") || "";
    const [selectedRoomSlug, setSelectedRoomSlug] = useState(initialRoom);

    return (
        <main className="min-h-screen bg-[#FDFBF7] overflow-x-hidden pt-24">
            <Header />
            
            <section className="bg-[#0A2617] pt-20 pb-24 px-6 text-center text-white">
                <div className="container mx-auto max-w-3xl">
                    <p className="text-[#B8854B] text-[11px] md:text-xs tracking-[5px] uppercase font-semibold mb-6"
                       style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                        Reservations
                    </p>
                    <h1 className="text-5xl md:text-6xl leading-[1.1] mb-6"
                        style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                        Plan Your Stay
                    </h1>
                    <div className="w-16 h-[2px] bg-[#B8854B] mx-auto mb-8" />
                    <p className="text-white/80 text-lg leading-relaxed max-w-2xl mx-auto"
                       style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                        Book directly with us for the best rates, personalized service, and a stay attuned to your needs. We confirm all bookings instantly via WhatsApp.
                    </p>
                </div>
            </section>
            
            <section className="py-20 px-6 -mt-16">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        
                        {/* Left Side - Room Selection */}
                        <div className="lg:col-span-5 space-y-6">
                            <h2 className="text-2xl text-[#1E1A18] mb-6" style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                                1. Select Your Room
                            </h2>
                            <div className="space-y-4">
                                {rooms.map((room) => (
                                    <div 
                                        key={room.slug}
                                        onClick={() => setSelectedRoomSlug(room.slug)}
                                        className={`p-4 border cursor-pointer transition-all duration-300 flex items-center gap-4 bg-white ${
                                            selectedRoomSlug === room.slug 
                                            ? "border-[#B8854B] shadow-md ring-1 ring-[#B8854B]" 
                                            : "border-[#E5E0D8] hover:border-[#B8854B]/50"
                                        }`}
                                    >
                                        <div className="relative w-24 h-24 flex-shrink-0">
                                            <Image src={room.heroImage} alt={room.name} fill className="object-cover" />
                                        </div>
                                        <div className="flex-grow">
                                            <div className="flex justify-between items-start mb-1">
                                                <h3 className="text-lg text-[#1E1A18] leading-tight" style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                                                    {room.name}
                                                </h3>
                                                {selectedRoomSlug === room.slug && (
                                                    <div className="w-5 h-5 rounded-full bg-[#B8854B] flex items-center justify-center flex-shrink-0">
                                                        <Check className="w-3 h-3 text-white" />
                                                    </div>
                                                )}
                                            </div>
                                            <p className="text-sm text-[#B8854B] mb-2" style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                                                {room.priceLabel}
                                            </p>
                                            <p className="text-[#6B635B] text-xs max-w-[200px] truncate" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                                {room.capacity} • {room.bedType}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="bg-white p-6 border border-[#E5E0D8] mt-8 text-sm text-[#6B635B]" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                                <h4 className="text-[#1E1A18] font-semibold mb-3">Why Book Direct?</h4>
                                <ul className="space-y-2">
                                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#B8854B]"/> Best rate guarantee</li>
                                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#B8854B]"/> Flexible check-in/out times</li>
                                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#B8854B]"/> Direct communication via WhatsApp</li>
                                </ul>
                            </div>
                        </div>

                        {/* Right Side - Booking Form */}
                        <div className="lg:col-span-7">
                            <h2 className="text-2xl text-[#1E1A18] mb-6" style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}>
                                2. Your Details
                            </h2>
                            <RoomBookingForm preselectedRoom={selectedRoomSlug} variant="light" />
                        </div>
                        
                    </div>
                </div>
            </section>
            
            <Footer />
        </main>
    );
}

// Wrap in suspense since we use useSearchParams
export default function BookNowPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#FDFBF7]" />}>
            <BookNowContent />
        </Suspense>
    );
}
