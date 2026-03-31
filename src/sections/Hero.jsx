import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "../components/ui/Button";
import { ArrowRight, Bot, Clock, TrendingUp, Users, CheckCircle2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const stats = [
    { icon: Bot,        value: "12+",   label: "Voice AI Agents",    iconClass: "text-blue-400" },
    { icon: Users,      value: "50+",   label: "Brands Served",      iconClass: "text-purple-400" },
    { icon: Clock,      value: "1000+", label: "Hours Automated",    iconClass: "text-pink-400" },
    { icon: TrendingUp, value: "95%",   label: "Client Satisfaction",iconClass: "text-green-400" },
];

const techPills = [
    "N8n", "Make.com", "Retell AI", "Vapi AI", "Eleven Labs",
    "OpenAI", "Veo3", "HeyGen", "GoHighLevel", "Twilio",
    "Power Automate", "Airtable", "Claude AI", "Zapier", "HubSpot",
];

const Hero = () => {
    const heroRef  = useRef(null);
    const bgRef    = useRef(null);
    const badgeRef = useRef(null);
    const headRef  = useRef(null);
    const subRef   = useRef(null);
    const ctaRef   = useRef(null);
    const statsRef = useRef(null);
    const chatRef  = useRef(null);
    const marquee1 = useRef(null);
    const marquee2 = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // ── Entrance timeline ──────────────────────────────────────────
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

            tl.from(badgeRef.current, { y: -24, opacity: 0, scale: 0.85, duration: 0.55 })
              .from(".hero-word", { y: 90, opacity: 0, duration: 0.8, stagger: 0.07 }, "-=0.2")
              .from(subRef.current,  { y: 28, opacity: 0, duration: 0.65 }, "-=0.45")
              .from(ctaRef.current,  { y: 22, opacity: 0, duration: 0.55 }, "-=0.35")
              .from(".hero-stat",    { y: 16, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.25")
              .from(chatRef.current, { x: 60, opacity: 0, duration: 0.9, ease: "power2.out" }, "-=1.0");

            // ── Background parallax on scroll ───────────────────────────────
            gsap.to(bgRef.current, {
                y: "28%",
                ease: "none",
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1.5,
                },
            });

            // ── Chat card float ─────────────────────────────────────────────
            gsap.to(chatRef.current, {
                y: -16, duration: 3.2, ease: "sine.inOut", repeat: -1, yoyo: true,
            });

            // ── Orb pulse ───────────────────────────────────────────────────
            gsap.to(".hero-orb-a", { scale: 1.25, opacity: 0.12, duration: 4.5, ease: "sine.inOut", repeat: -1, yoyo: true });
            gsap.to(".hero-orb-b", { scale: 1.18, opacity: 0.09, duration: 5.5, ease: "sine.inOut", repeat: -1, yoyo: true, delay: 1.8 });

            // ── Infinite marquee rows ──────────────────────────────────────
            const m1 = marquee1.current;
            const m2 = marquee2.current;
            if (m1 && m2) {
                gsap.to(m1, { x: "-50%", duration: 32, ease: "linear", repeat: -1 });
                gsap.to(m2, { x: "0%",   duration: 28, ease: "linear", repeat: -1, startAt: { x: "-50%" } });
            }
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={heroRef}
            className="relative min-h-screen flex flex-col justify-center pt-20 pb-6 md:pt-28 md:pb-10 overflow-hidden bg-black"
        >
            {/* ── Background ─────────────────────────────────────────── */}
            <div ref={bgRef} className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="hero-orb-a absolute -top-[15%] left-[5%] w-[260px] sm:w-[460px] lg:w-[680px] h-[260px] sm:h-[460px] lg:h-[680px] bg-blue-600 opacity-[0.08] rounded-full blur-[130px]" />
                <div className="hero-orb-b absolute bottom-0 right-0 w-[220px] sm:w-[360px] lg:w-[520px] h-[220px] sm:h-[360px] lg:h-[520px] bg-purple-600 opacity-[0.07] rounded-full blur-[110px]" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:48px_48px] md:bg-[size:72px_72px]" />
            </div>

            {/* ── Main content ───────────────────────────────────────── */}
            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-20 items-center">

                    {/* Left */}
                    <div className="text-center lg:text-left">
                        {/* Badge */}
                        <div
                            ref={badgeRef}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 md:mb-8"
                        >
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-xs font-medium text-gray-300 tracking-widest uppercase">
                                Trusted by 50+ Brands
                            </span>
                        </div>

                        {/* Headline – split into words for GSAP stagger */}
                        <h1
                            ref={headRef}
                            className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] xl:text-[5rem] font-bold text-white mb-4 md:mb-6 leading-[1.06] tracking-tight"
                        >
                            <span className="hero-word inline-block mr-[0.18em]">Turn</span>
                            <span className="hero-word inline-block mr-[0.18em]">Conversations</span>
                            <br className="hidden sm:block" />
                            <span className="hero-word inline-block mr-[0.18em]">Into</span>
                            <span className="hero-word inline-block mr-[0.18em] text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                                Conversions
                            </span>
                            <br className="hidden sm:block" />
                            <span className="hero-word inline-block">Automatically.</span>
                        </h1>

                        <p
                            ref={subRef}
                            className="text-base sm:text-lg md:text-xl text-gray-400 mb-8 md:mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed"
                        >
                            Your 24/7 AI operations team handles leads, qualifies prospects, and books
                            appointments — combined with expert UI/UX and performance marketing to
                            scale revenue.
                        </p>

                        {/* CTA */}
                        <div
                            ref={ctaRef}
                            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3"
                        >
                            <Button variant="primary" className="w-full sm:w-auto text-base md:text-lg h-12 md:h-14 px-7 md:px-8" icon={ArrowRight}>
                                Start Your Automation
                            </Button>
                            <Button variant="secondary" className="w-full sm:w-auto text-base md:text-lg h-12 md:h-14 px-7 md:px-8">
                                View Case Studies
                            </Button>
                        </div>

                        {/* Stats */}
                        <div
                            ref={statsRef}
                            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4 mt-10 md:mt-12 pt-8 md:pt-10 border-t border-white/10"
                        >
                            {stats.map(({ icon: Icon, value, label, iconClass }) => (
                                <div key={label} className="hero-stat text-center lg:text-left">
                                    <Icon className={`w-4 h-4 ${iconClass} mb-1.5 mx-auto lg:mx-0`} />
                                    <div className="text-2xl sm:text-3xl font-bold text-white">{value}</div>
                                    <div className="text-xs text-gray-500 leading-tight mt-0.5">{label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right – Chat Mockup */}
                    <div ref={chatRef} className="relative hidden md:flex justify-center lg:justify-end">
                        {/* Glow behind card */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-2xl blur-2xl" />

                        <div className="relative bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-5 md:p-6 shadow-2xl w-full max-w-sm lg:max-w-md">
                            {/* Window chrome */}
                            <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-4">
                                <div className="relative">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                                        <span className="text-white text-xs font-bold">SF</span>
                                    </div>
                                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-zinc-900 rounded-full" />
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold text-sm">SenticFlow Assistant</h4>
                                    <p className="text-xs text-blue-400">Active now · AI Agent</p>
                                </div>
                                <div className="ml-auto flex gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                                </div>
                            </div>

                            {/* Messages */}
                            <div className="space-y-4 mb-5">
                                <div className="flex gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex-shrink-0 flex items-center justify-center">
                                        <span className="text-white text-[10px] font-bold">SF</span>
                                    </div>
                                    <div className="bg-white/10 rounded-2xl rounded-tl-none p-3 px-4 max-w-[85%]">
                                        <p className="text-sm text-gray-200">
                                            Hi Alex! I noticed your ad spend increased. Want to analyze the new ROI projections?
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-3 justify-end">
                                    <div className="bg-blue-600 rounded-2xl rounded-tr-none p-3 px-4 max-w-[85%]">
                                        <p className="text-sm text-white">
                                            Yes, show me analytics and qualified leads from the new campaign.
                                        </p>
                                    </div>
                                </div>

                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1.2 }}
                                    className="bg-zinc-950 border border-white/10 rounded-xl p-4 ml-11"
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs text-gray-400 uppercase tracking-wider">Campaign Optimized</span>
                                        <span className="text-xs text-green-400 font-bold">+145% ROI</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden mb-2">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: "75%" }}
                                            transition={{ duration: 1.5, delay: 1.4 }}
                                            className="h-full bg-gradient-to-r from-blue-500 to-green-400 rounded-full"
                                        />
                                    </div>
                                    <p className="text-[10px] text-gray-500 text-right">Powered by Next-Gen AI Models</p>
                                </motion.div>

                                {/* Typing indicator */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 2.2 }}
                                    className="flex gap-3"
                                >
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex-shrink-0 flex items-center justify-center">
                                        <span className="text-white text-[10px] font-bold">SF</span>
                                    </div>
                                    <div className="bg-white/10 rounded-2xl rounded-tl-none p-3 px-4">
                                        <div className="flex gap-1 items-center h-4">
                                            {[0, 1, 2].map(i => (
                                                <motion.div
                                                    key={i}
                                                    animate={{ y: [-2, 2, -2] }}
                                                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.18 }}
                                                    className="w-1.5 h-1.5 rounded-full bg-gray-400"
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Input */}
                            <div className="relative">
                                <input
                                    disabled type="text" placeholder="Type a message..."
                                    className="w-full bg-black/50 border border-white/10 rounded-full px-4 py-3 text-sm text-gray-400 focus:outline-none"
                                />
                                <div className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-blue-600 rounded-full opacity-50">
                                    <ArrowRight className="w-3 h-3 text-white" />
                                </div>
                            </div>
                        </div>

                        {/* Floating badges */}
                        <motion.div
                            animate={{ y: [0, -8, 0] }}
                            transition={{ duration: 2.6, repeat: Infinity, delay: 0.4 }}
                            className="absolute -top-4 -right-2 lg:-right-6 bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 shadow-xl"
                        >
                            <p className="text-xs text-gray-300">🤖 AI Agent Active</p>
                        </motion.div>
                        <motion.div
                            animate={{ y: [0, 8, 0] }}
                            transition={{ duration: 3.1, repeat: Infinity, delay: 1 }}
                            className="absolute -bottom-4 -left-2 lg:-left-6 bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 shadow-xl"
                        >
                            <p className="text-xs text-green-400 flex items-center gap-1.5">
                                <CheckCircle2 className="w-3 h-3" />
                                47 leads qualified today
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* ── Tech marquee strip ─────────────────────────────────── */}
            <div className="relative mt-10 md:mt-14 overflow-hidden select-none">
                {/* Fade edges */}
                <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

                {/* Row 1 – slides left */}
                <div className="flex mb-2">
                    <div ref={marquee1} className="flex gap-3 flex-shrink-0 whitespace-nowrap">
                        {[...techPills, ...techPills].map((tech, i) => (
                            <span
                                key={i}
                                className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-400 flex-shrink-0"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Row 2 – slides right */}
                <div className="flex">
                    <div ref={marquee2} className="flex gap-3 flex-shrink-0 whitespace-nowrap">
                        {[...techPills, ...techPills].map((tech, i) => (
                            <span
                                key={i}
                                className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-400 flex-shrink-0"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Scroll indicator ───────────────────────────────────── */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
            >
                <span className="text-[10px] text-gray-600 uppercase tracking-widest">Scroll</span>
                <div className="w-5 h-9 rounded-full border border-white/20 flex items-start justify-center p-1.5">
                    <motion.div
                        animate={{ y: [0, 14, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-1 h-1 rounded-full bg-white/50"
                    />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
