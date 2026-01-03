"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-secondary-blue/80 backdrop-blur-lg border-b border-white/10 py-4" : "bg-transparent py-6"
                }`}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold text-white flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary-blue rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-xl">S</span>
                    </div>
                    SoterCare
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <Link href="#" className="text-gray-300 hover:text-white transition-colors">Features</Link>
                    <Link href="#" className="text-gray-300 hover:text-white transition-colors">Technology</Link>
                    <Link href="#" className="text-gray-300 hover:text-white transition-colors">About</Link>
                    <button className="px-6 py-2 bg-primary-blue hover:bg-blue-600 text-white rounded-full font-medium transition-all shadow-lg shadow-blue-500/20">
                        Order Now
                    </button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="absolute top-full left-0 w-full bg-secondary-blue border-b border-white/10 p-4 flex flex-col gap-4 md:hidden animate-fade-in-up">
                    <Link href="#" className="text-gray-300 hover:text-white py-2">Features</Link>
                    <Link href="#" className="text-gray-300 hover:text-white py-2">Technology</Link>
                    <Link href="#" className="text-gray-300 hover:text-white py-2">About</Link>
                    <button className="w-full py-3 bg-primary-blue text-white rounded-lg">
                        Order Now
                    </button>
                </div>
            )}
        </nav>
    );
}
