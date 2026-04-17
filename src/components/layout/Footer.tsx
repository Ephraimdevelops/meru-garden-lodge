import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, MessageCircle } from "lucide-react";

export function Footer() {
    const quickLinks = [
        { name: "Home", href: "/" },
        { name: "Rooms", href: "/rooms" },
        { name: "Experiences", href: "/experiences" },
        { name: "Our Story", href: "/about" },
        { name: "Blog", href: "/blog" },
        { name: "Book Now", href: "/book-now" },
    ];

    const socialLinks = [
        { icon: <Instagram className="w-5 h-5" />, href: "https://instagram.com", label: "Instagram" },
        { icon: <Facebook className="w-5 h-5" />, href: "https://facebook.com", label: "Facebook" },
        { icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>, href: "https://tripadvisor.com", label: "TripAdvisor" },
        { icon: <MessageCircle className="w-5 h-5" />, href: "https://wa.me/255123456789", label: "WhatsApp" },
    ];

    return (
        <footer className="bg-[#1E1A16] text-white">
            <div className="container mx-auto px-5 md:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">

                    {/* Left: Logo + Tagline */}
                    <div>
                        <Link href="/" className="flex items-center gap-3 mb-6 group">
                            <div className="relative w-[180px] h-[55px] transition-transform duration-500 group-hover:scale-[1.02]">
                                <Image 
                                    src="/images/logo-nav.png" 
                                    alt="Meru Garden Lodge" 
                                    fill 
                                    className="object-contain object-left invert brightness-200 contrast-125"
                                />
                            </div>
                        </Link>
                        <p
                            className="text-white/50 text-sm leading-relaxed mt-2"
                            style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif", fontStyle: "italic", fontSize: "16px" }}
                        >
                            Karibu sana — Tengeru, Arusha, Tanzania.
                        </p>
                    </div>

                    {/* Center: Quick Links */}
                    <div className="flex flex-col items-start md:items-center">
                        <p
                            className="text-white/40 text-xs font-bold uppercase tracking-[3px] mb-5"
                            style={{ fontFamily: "Arial, sans-serif" }}
                        >
                            Quick Links
                        </p>
                        <nav className="flex flex-col gap-2">
                            {quickLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-white/60 hover:text-[#B8854B] text-sm transition-colors"
                                    style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Right: Social Icons */}
                    <div className="flex flex-col items-start md:items-end">
                        <p
                            className="text-white/40 text-xs font-bold uppercase tracking-[3px] mb-5"
                            style={{ fontFamily: "Arial, sans-serif" }}
                        >
                            Follow Us
                        </p>
                        <div className="flex gap-3">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:bg-[#B8854B] hover:text-white hover:border-[#B8854B] transition-all duration-300"
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/8">
                <div className="container mx-auto px-5 md:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p
                        className="text-white/30 text-xs"
                        style={{ fontFamily: "Arial, sans-serif" }}
                    >
                        © {new Date().getFullYear()} Meru Garden Lodge. All rights reserved.
                    </p>
                    <p
                        className="text-white/30 text-xs italic text-center md:text-right"
                        style={{ fontFamily: "Georgia, serif" }}
                    >
                        Sustainability is at the heart of everything we do.
                    </p>
                </div>
            </div>
        </footer>
    );
}
