"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, Calendar } from "lucide-react";

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 60);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => { document.body.style.overflow = ""; };
    }, [isMobileMenuOpen]);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Rooms", href: "/rooms" },
        { name: "Experiences", href: "/experiences" },
        { name: "Our Story", href: "/about" },
        { name: "Blog", href: "/blog" },
    ];

    return (
        <>
            <header
                id="site-header"
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
                    isScrolled
                        ? "bg-white/95 backdrop-blur-md shadow-sm border-[#E5E0D8] py-1"
                        : "bg-white/80 backdrop-blur-sm border-transparent py-3"
                }`}
            >
                <div className="container mx-auto px-5 md:px-8 flex items-center justify-between">
                    {/* Logo — using attached Meru Garden Lodge logo */}
                    <Link href="/" className="flex items-center gap-3 group shrink-0">
                        <div className="relative w-[200px] h-[60px] md:w-[260px] md:h-[70px] transition-transform duration-500 group-hover:scale-[1.02]">
                            <Image 
                                src="/images/logo-nav.png" 
                                alt="Meru Garden Lodge — Where Mount Meru meets authentic Africa" 
                                fill 
                                priority
                                className="object-contain object-left"
                            />
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center absolute left-1/2 -translate-x-1/2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="px-5 py-2.5 text-[13px] uppercase tracking-[1.5px] font-semibold text-[#2A2420] hover:text-[#C8823A] transition-colors duration-300 relative group"
                                style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                            >
                                {link.name}
                                <span className="absolute bottom-1 left-5 right-5 h-[1px] bg-[#C8823A] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
                            </Link>
                        ))}
                    </nav>

                    {/* CTAs */}
                    <div className="hidden lg:flex flex-row items-center gap-4">
                        <a href="tel:+255123456789" className="flex items-center gap-2 text-[#2A2420] hover:text-[#C8823A] transition-colors px-2" style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}>
                            <Phone className="w-4 h-4" />
                            <span className="text-xs uppercase tracking-[1px] font-bold">+255 123 456</span>
                        </a>
                        <Link
                            href="/book-now"
                            className="bg-[#C8823A] text-white flex items-center gap-2 px-6 py-3 text-[13px] uppercase tracking-[1.5px] font-semibold hover:bg-[#1A4D2E] transition-all duration-400 group"
                            style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                        >
                            <Calendar className="w-4 h-4 group-hover:-rotate-12 transition-transform duration-300" />
                            Book Now
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-2 text-[#2A2420]"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 z-[60] transition-all duration-500 lg:hidden ${
                    isMobileMenuOpen ? "visible" : "invisible"
                }`}
            >
                {/* Backdrop */}
                <div
                    className={`absolute inset-0 bg-[#2A2420]/60 backdrop-blur-sm transition-opacity duration-500 ${
                        isMobileMenuOpen ? "opacity-100" : "opacity-0"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                />

                {/* Slide-in Panel */}
                <div
                    className={`absolute top-0 right-0 w-[300px] h-full bg-[#F8F5EF] shadow-2xl transition-transform duration-500 ease-out flex flex-col ${
                        isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
                    }`}
                >
                    <div className="p-6 flex-grow flex flex-col">
                        {/* Close button */}
                        <div className="flex justify-end mb-10">
                            <button
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="p-2 text-[#2A2420]/70 hover:text-[#C8823A] transition-colors bg-white rounded-full shadow-sm"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Mobile Logo */}
                        <div className="relative w-[180px] h-[55px] mb-10 mx-auto">
                            <Image 
                                src="/images/logo-nav.png" 
                                alt="Meru Garden Lodge" 
                                fill 
                                className="object-contain"
                            />
                        </div>

                        {/* Mobile Nav Links */}
                        <nav className="flex flex-col gap-1 items-center">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-[#2A2420] hover:text-[#C8823A] text-2xl py-3 px-4 transition-all w-full text-center"
                                    style={{ fontFamily: "var(--font-serif), Cormorant Garamond, serif" }}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>

                        <div className="mt-auto pt-8 flex flex-col gap-4">
                            <a
                                href="tel:+255123456789"
                                className="flex items-center justify-center gap-2 w-full py-4 bg-white text-[#2A2420] text-sm uppercase tracking-[1.5px] font-semibold border border-[#E5E0D8] transition-colors hover:border-[#2A2420]"
                                style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                            >
                                <Phone className="w-4 h-4" />
                                Call Us
                            </a>
                            <Link
                                href="/book-now"
                                className="flex items-center justify-center gap-2 w-full py-4 bg-[#C8823A] text-white text-sm uppercase tracking-[1.5px] font-semibold hover:bg-[#1A4D2E] transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                                style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
                            >
                                <Calendar className="w-4 h-4" />
                                Book Now
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
