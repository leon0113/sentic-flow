import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bot, Users, Clock, TrendingUp, Zap, Phone, Video, Database } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const bigStats = [
    { value: "12+",   label: "Voice AI Agents Built",    icon: Bot,         color: "from-blue-500 to-cyan-400" },
    { value: "100+",  label: "Automations Deployed",      icon: Zap,         color: "from-purple-500 to-pink-500" },
    { value: "1000+", label: "Hours Saved for Clients",   icon: Clock,       color: "from-orange-500 to-amber-400" },
    { value: "95%",   label: "Client Satisfaction Rate",  icon: TrendingUp,  color: "from-green-500 to-emerald-400" },
];

const automationTypes = [
    { icon: Phone,    label: "AI Voice Agents",      desc: "Vapi AI · Retell AI · Twilio" },
    { icon: Video,    label: "AI Video Generation",  desc: "Veo3 · HeyGen · Blotato" },
    { icon: Database, label: "CRM Integration",      desc: "GoHighLevel · HubSpot · N8n" },
    { icon: Zap,      label: "Booking Automation",   desc: "N8n · Eleven Labs · Retell AI" },
    { icon: Bot,      label: "Lead Qualification",   desc: "OpenAI · Make.com · Vapi AI" },
    { icon: Users,    label: "Marketing Workflows",  desc: "GoHighLevel · N8n · Power Automate" },
];

const row1 = ["N8n", "Make.com", "Retell AI", "Vapi AI", "Eleven Labs", "OpenAI", "Veo3", "HeyGen", "GoHighLevel", "Twilio", "Airtable", "Zapier"];
const row2 = ["Power Automate", "HubSpot", "Claude AI", "Salesforce", "Notion AI", "Slack", "Google Analytics", "Meta Ads", "ActiveCampaign", "Monday.com", "Stripe", "Calendly"];

const TechMarquee = () => {
    const sectionRef = useRef(null);
    const m1Ref = useRef(null);
    const m2Ref = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Stats entrance
            gsap.from(".tm-stat", {
                y: 20, opacity: 0, duration: 0.6, stagger: 0.09, ease: "power3.out",
                scrollTrigger: {
                    trigger: ".tm-stats-grid",
                    start: "top 95%",
                    once: true,
                },
            });

            // Automation cards entrance
            gsap.from(".tm-card", {
                y: 15, opacity: 0, duration: 0.5, stagger: 0.07, ease: "power2.out",
                scrollTrigger: {
                    trigger: ".tm-cards-grid",
                    start: "top 95%",
                    once: true,
                },
            });

            // Marquee rows
            if (m1Ref.current) gsap.to(m1Ref.current, { x: "-50%", duration: 34, ease: "linear", repeat: -1 });
            if (m2Ref.current) gsap.to(m2Ref.current, { x: "0%", duration: 28, ease: "linear", repeat: -1, startAt: { x: "-50%" } });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-12 md:py-16 bg-zinc-950 border-y border-white/5 overflow-hidden">
            {/* Subtle radial glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px]" />
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10">

                {/* Section header */}
                <div className="text-center mb-8 md:mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 mb-5">
                        <Zap className="w-3.5 h-3.5 text-blue-400" />
                        <span className="text-xs font-semibold text-blue-400 tracking-wider uppercase">Powered by AI</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
                        Numbers That <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-purple-500">Speak</span>
                    </h2>
                    <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
                        Real results from real automations — built with the most powerful AI stack available.
                    </p>
                </div>

                {/* Big stats */}
                <div className="tm-stats-grid grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-10 md:mb-14">
                    {bigStats.map(({ value, label, icon: Icon, color }) => (
                        <div
                            key={label}
                            className="tm-stat group relative bg-white/3 border border-white/8 rounded-2xl p-5 md:p-7 text-center hover:border-white/15 transition-colors duration-300"
                        >
                            <div className={`absolute inset-0 bg-linear-to-br ${color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`} />
                            <div className={`w-11 h-11 md:w-14 md:h-14 rounded-xl bg-linear-to-br ${color} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                                <Icon className="w-5 h-5 md:w-7 md:h-7 text-white" />
                            </div>
                            <div className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-2 text-transparent bg-clip-text bg-linear-to-r ${color}`}>
                                {value}
                            </div>
                            <div className="text-gray-400 text-xs sm:text-sm leading-tight">{label}</div>
                        </div>
                    ))}
                </div>

                {/* Automation type cards */}
                <div className="mb-8 md:mb-12">
                    <h3 className="text-center text-xl md:text-2xl font-bold text-white mb-5">
                        What We Automate
                    </h3>
                    <div className="tm-cards-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {automationTypes.map(({ icon: Icon, label, desc }) => (
                            <div
                                key={label}
                                className="tm-card flex items-center gap-4 bg-white/3 border border-white/8 rounded-xl p-4 md:p-5 hover:bg-white/5 hover:border-white/15 transition-all duration-300 group"
                            >
                                <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/20 transition-colors">
                                    <Icon className="w-5 h-5 text-blue-400" />
                                </div>
                                <div>
                                    <div className="text-sm font-semibold text-white">{label}</div>
                                    <div className="text-xs text-gray-500 mt-0.5">{desc}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Tech marquee */}
            <div className="relative overflow-hidden select-none">
                <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-linear-to-r from-zinc-950 to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-linear-to-l from-zinc-950 to-transparent z-10 pointer-events-none" />

                {/* Row 1 – left */}
                <div className="flex mb-2.5">
                    <div ref={m1Ref} className="flex gap-3 flex-shrink-0 whitespace-nowrap">
                        {[...row1, ...row1].map((t, i) => (
                            <span key={i} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/4 border border-white/8 text-sm text-gray-400 flex-shrink-0">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block" />
                                {t}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Row 2 – right */}
                <div className="flex">
                    <div ref={m2Ref} className="flex gap-3 flex-shrink-0 whitespace-nowrap">
                        {[...row2, ...row2].map((t, i) => (
                            <span key={i} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/4 border border-white/8 text-sm text-gray-400 flex-shrink-0">
                                <span className="w-1.5 h-1.5 rounded-full bg-purple-500 inline-block" />
                                {t}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TechMarquee;
