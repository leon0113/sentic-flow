import { AnimatePresence, motion } from "framer-motion"; // ← motion was missing
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "../../lib/utils";
import { Button } from "../ui/Button";

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const closeMenu = () => setIsMobileMenuOpen(false);

    useEffect(() => {
        document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [isMobileMenuOpen]);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Our Works", href: "/our-works" },
        { name: "AI Automations", href: "/ai-automations" },
        { name: "Customized Chatbot", href: "/customized-chatbot" },
    ];

    return (
        <>
            <nav
                className={cn(
                    "fixed inset-x-0 top-0 z-50 w-screen transition-all duration-300 border-b border-transparent overflow-hidden",
                    isScrolled
                        ? "bg-black/80 backdrop-blur-lg border-white/10 py-3 md:py-4"
                        : "bg-transparent py-4 md:py-6"
                )}
            >
                {/* overflow-hidden prevents children from bleeding outside */}
                <div className="flex items-center justify-between w-full px-4 sm:px-6 max-w-7xl mx-auto overflow-hidden">
                    {/* Logo — shrink-0 on icon, min-w-0 + overflow-hidden on text */}
                    <Link
                        to="/"
                        className="flex items-center gap-2 hover:opacity-80 transition-opacity shrink-0 max-w-[60%]"
                    >
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shrink-0">
                            <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-white rounded-full opacity-50" />
                        </div>
                        <span className="text-white font-bold text-base sm:text-lg md:text-xl tracking-tight overflow-hidden text-ellipsis whitespace-nowrap">
                            SenticFlow
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-6 lg:gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                className={cn(
                                    "text-sm font-medium transition-colors whitespace-nowrap",
                                    location.pathname === link.href ? "text-white" : "text-gray-400 hover:text-white"
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Button variant="primary" className="px-5 py-2 text-sm">
                            Book Audit
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle — shrink-0 ensures it never gets squeezed */}
                    <button
                        className="md:hidden text-white p-2 hover:text-blue-400 transition-colors shrink-0 ml-2"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </nav>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-[60] md:hidden"
                    >
                        <div
                            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                            onClick={closeMenu}
                        />

                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "tween", duration: 0.25, ease: "easeOut" }}
                            className="absolute right-0 top-0 h-full w-4/5 max-w-[280px] bg-zinc-950 border-l border-white/10 flex flex-col"
                        >
                            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                                <span className="text-white font-bold text-lg">Menu</span>
                                <button
                                    onClick={closeMenu}
                                    className="text-gray-400 hover:text-white p-1"
                                    aria-label="Close menu"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="flex-1 flex flex-col gap-1 px-4 py-6 overflow-y-auto">
                                {navLinks.map((link, i) => (
                                    <motion.div
                                        key={link.name}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.05 + i * 0.05 }}
                                    >
                                        <Link
                                            to={link.href}
                                            onClick={closeMenu}
                                            className={cn(
                                                "block px-4 py-3 rounded-xl text-base font-medium transition-colors",
                                                location.pathname === link.href
                                                    ? "text-white bg-white/10"
                                                    : "text-gray-400 hover:text-white hover:bg-white/5"
                                            )}
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="px-5 pb-8">
                                <Link to="/" onClick={closeMenu}>
                                    <Button variant="primary" className="w-full py-3 text-sm">
                                        Book Audit
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;