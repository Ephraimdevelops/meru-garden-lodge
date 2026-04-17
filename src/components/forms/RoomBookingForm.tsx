"use client";

import { useState, FormEvent } from "react";
import { Send, Clock, MessageCircle } from "lucide-react";
import { rooms } from "@/lib/roomData";

interface RoomBookingFormProps {
    preselectedRoom?: string;
    variant?: "light" | "dark";
}

export function RoomBookingForm({ preselectedRoom, variant = "light" }: RoomBookingFormProps) {
    const [formState, setFormState] = useState({
        name: "",
        email: "",
        phone: "",
        roomType: preselectedRoom || "",
        checkIn: "",
        checkOut: "",
        guests: "2",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        // Format WhatsApp message
        const selectedRoom = rooms.find(r => r.slug === formState.roomType);
        const whatsappMessage = encodeURIComponent(
            `🏡 *Booking Enquiry — Meru Garden Lodge*\n\n` +
            `👤 Name: ${formState.name}\n` +
            `📧 Email: ${formState.email}\n` +
            `📱 Phone: ${formState.phone}\n` +
            `🛏 Room: ${selectedRoom?.name || formState.roomType || "Not specified"}\n` +
            `📅 Check-in: ${formState.checkIn}\n` +
            `📅 Check-out: ${formState.checkOut}\n` +
            `👥 Guests: ${formState.guests}\n` +
            (formState.message ? `💬 Notes: ${formState.message}\n` : "") +
            `\n_Sent from merugardenlodge.com_`
        );

        // Open WhatsApp with pre-filled message
        window.open(`https://wa.me/255123456789?text=${whatsappMessage}`, "_blank");
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
    };

    const isDark = variant === "dark";
    const bgClass = isDark ? "bg-[#0F3321]" : "bg-[#FDFBF7]";
    const textClass = isDark ? "text-white" : "text-[#1E1A18]";
    const subtextClass = isDark ? "text-white/60" : "text-[#6B635B]";
    const inputClass = isDark
        ? "bg-white/10 border-white/15 text-white placeholder:text-white/30 focus:border-[#B8854B] focus:ring-[#B8854B]"
        : "bg-white border-[#E5E0D8] text-[#1E1A18] placeholder:text-[#A19D98] focus:border-[#B8854B] focus:ring-[#B8854B]";
    const labelClass = isDark
        ? "text-white/80 text-xs font-semibold uppercase tracking-wider block mb-2"
        : "text-[#1E1A18] text-xs font-semibold uppercase tracking-wider block mb-2";

    return (
        <div className={`${bgClass} rounded-sm p-8 md:p-12 shadow-2xl`}>
            <h3
                className={`text-3xl ${textClass} mb-2`}
                style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}
            >
                Reserve Your Stay
            </h3>
            <p className={`${subtextClass} text-sm mb-8`} style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                Fill in the details below and we&apos;ll connect you directly via WhatsApp for instant confirmation.
            </p>

            {submitted ? (
                <div className="py-16 text-center h-[400px] flex flex-col justify-center items-center">
                    <div className="w-16 h-16 rounded-full bg-[#25D366]/15 flex items-center justify-center mb-6">
                        <MessageCircle className="w-8 h-8 text-[#25D366]" />
                    </div>
                    <p
                        className={`${textClass} text-2xl font-medium mb-3`}
                        style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}
                    >
                        Enquiry Sent to WhatsApp!
                    </p>
                    <p className={`${subtextClass} text-base`} style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                        Complete your booking in the WhatsApp chat. We respond within minutes.
                    </p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <label className={labelClass} style={{ fontFamily: "Arial, sans-serif" }}>
                                Full Name
                            </label>
                            <input
                                type="text"
                                required
                                value={formState.name}
                                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                className={`w-full border rounded-none px-4 py-3.5 text-sm focus:outline-none focus:ring-1 transition-all ${inputClass}`}
                                placeholder="Your full name"
                            />
                        </div>
                        <div>
                            <label className={labelClass} style={{ fontFamily: "Arial, sans-serif" }}>
                                Email Address
                            </label>
                            <input
                                type="email"
                                required
                                value={formState.email}
                                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                className={`w-full border rounded-none px-4 py-3.5 text-sm focus:outline-none focus:ring-1 transition-all ${inputClass}`}
                                placeholder="your@email.com"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <label className={labelClass} style={{ fontFamily: "Arial, sans-serif" }}>
                                Phone Number
                            </label>
                            <input
                                type="tel"
                                value={formState.phone}
                                onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                                className={`w-full border rounded-none px-4 py-3.5 text-sm focus:outline-none focus:ring-1 transition-all ${inputClass}`}
                                placeholder="+255 xxx xxx xxx"
                            />
                        </div>
                        <div>
                            <label className={labelClass} style={{ fontFamily: "Arial, sans-serif" }}>
                                Room Type
                            </label>
                            <select
                                value={formState.roomType}
                                onChange={(e) => setFormState({ ...formState, roomType: e.target.value })}
                                className={`w-full border rounded-none px-4 py-3.5 text-sm focus:outline-none focus:ring-1 transition-all ${inputClass}`}
                            >
                                <option value="">Select a room type</option>
                                {rooms.map((room) => (
                                    <option key={room.slug} value={room.slug}>
                                        {room.name} — ${room.price}/night
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <label className={labelClass} style={{ fontFamily: "Arial, sans-serif" }}>
                                Check-in Date
                            </label>
                            <input
                                type="date"
                                required
                                value={formState.checkIn}
                                onChange={(e) => setFormState({ ...formState, checkIn: e.target.value })}
                                className={`w-full border rounded-none px-4 py-3.5 text-sm focus:outline-none focus:ring-1 transition-all ${inputClass}`}
                            />
                        </div>
                        <div>
                            <label className={labelClass} style={{ fontFamily: "Arial, sans-serif" }}>
                                Check-out Date
                            </label>
                            <input
                                type="date"
                                required
                                value={formState.checkOut}
                                onChange={(e) => setFormState({ ...formState, checkOut: e.target.value })}
                                className={`w-full border rounded-none px-4 py-3.5 text-sm focus:outline-none focus:ring-1 transition-all ${inputClass}`}
                            />
                        </div>
                    </div>

                    <div>
                        <label className={labelClass} style={{ fontFamily: "Arial, sans-serif" }}>
                            Number of Guests
                        </label>
                        <select
                            value={formState.guests}
                            onChange={(e) => setFormState({ ...formState, guests: e.target.value })}
                            className={`w-full border rounded-none px-4 py-3.5 text-sm focus:outline-none focus:ring-1 transition-all ${inputClass}`}
                        >
                            {[1, 2, 3, 4, 5, 6].map((n) => (
                                <option key={n} value={n}>
                                    {n} {n === 1 ? "Guest" : "Guests"}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className={labelClass} style={{ fontFamily: "Arial, sans-serif" }}>
                            Special Requests (Optional)
                        </label>
                        <textarea
                            rows={3}
                            value={formState.message}
                            onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                            className={`w-full border rounded-none px-4 py-3.5 text-sm focus:outline-none focus:ring-1 transition-all resize-none ${inputClass}`}
                            placeholder="Airport transfer, dietary needs, early check-in, etc."
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-4.5 bg-[#25D366] text-white text-[13px] uppercase tracking-[2px] font-bold hover:bg-[#1EBE5B] transition-colors duration-400 mt-2 flex justify-center items-center gap-2"
                    >
                        <Send className="w-4 h-4" />
                        Book via WhatsApp
                    </button>

                    {/* Response time */}
                    <div
                        className={`flex items-center justify-center gap-2 mt-4 ${subtextClass} text-[11px] uppercase tracking-[1.5px]`}
                        style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                    >
                        <Clock className="w-3 h-3" />
                        Instant confirmation via WhatsApp
                    </div>
                </form>
            )}
        </div>
    );
}
