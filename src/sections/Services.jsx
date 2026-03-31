import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BrainCircuit, BarChart3, Globe, Palette, Megaphone, RefreshCw, Star, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
    {
        icon: BrainCircuit,
        title: "AI Automation",
        description: "Smart lead qualification that filters tire-kickers and books meetings 24/7 — no human needed.",
        color: "from-blue-500 to-cyan-400",
        highlight: "24/7 active",
    },
    {
        icon: BarChart3,
        title: "Advanced Analytics",
        description: "Real-time ROI tracking and deep insights into your customer journey and campaign performance.",
        color: "from-purple-500 to-pink-500",
        highlight: "Live dashboards",
    },
    {
        icon: Megaphone,
        title: "Digital Marketing",
        description: "Full-service strategy covering content, SEO, and multi-channel outreach to amplify your brand.",
        color: "from-orange-500 to-red-500",
        highlight: "Multi-channel",
    },
    {
        icon: Palette,
        title: "Premium UI/UX Design",
        description: "High-converting interfaces and user flows designed to turn visitors into loyal customers.",
        color: "from-green-500 to-emerald-400",
        highlight: "Conversion-first",
    },
    {
        icon: Globe,
        title: "Facebook & Meta Ads",
        description: "High-performance ad campaigns with precise targeting to lower your CAC and scale revenue fast.",
        color: "from-blue-600 to-indigo-500",
        highlight: "Lower CAC",
    },
    {
        icon: RefreshCw,
        title: "2-Way CRM Sync",
        description: "Seamlessly integrates with HubSpot, Salesforce, and GoHighLevel to keep data perfectly consistent.",
        color: "from-teal-500 to-emerald-500",
        highlight: "Zero data loss",
    },
];

const testimonials = [
    {
        quote: "SenticFlow didn't just automate our leads; they overhauled our entire acquisition funnel. The new ad strategy combined with their AI qualification cut our cost per lead in half.",
        name: "David Chen",
        role: "Founder, Scaling Socials Agency",
        avatar: "DC",
    },
    {
        quote: "Within 3 weeks of deployment, our booking rate jumped 40%. The AI voice agents handle everything — we don't miss a single lead anymore.",
        name: "Sarah Mitchell",
        role: "Director, Elite Realty Group",
        avatar: "SM",
    },
];

const Services = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Heading
            gsap.from(".svc-heading", {
                y: 20, opacity: 0, duration: 0.7, ease: "power3.out",
                scrollTrigger: { trigger: ".svc-heading", start: "top 95%", once: true },
            });

            // Service cards
            gsap.from(".svc-card", {
                y: 25, opacity: 0, duration: 0.55, stagger: 0.07, ease: "power3.out",
                scrollTrigger: { trigger: ".svc-grid", start: "top 95%", once: true },
            });

            // Testimonial
            gsap.from(".svc-testimonial", {
                y: 20, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power3.out",
                scrollTrigger: { trigger: ".svc-testimonials", start: "top 95%", once: true },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="solutions" className="py-12 md:py-16 bg-black relative overflow-hidden">
            {/* Background texture */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 relative z-10">

                {/* Heading */}
                <div className="svc-heading text-center max-w-3xl mx-auto mb-8 md:mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 mb-5">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                        <span className="text-xs font-semibold text-green-400 tracking-wider uppercase">Our Services</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5">
                        Complete{" "}
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-purple-500">
                            Digital Transformation
                        </span>
                    </h2>
                    <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                        From AI automation to creative design and performance marketing — every tool you need to dominate your market.
                    </p>
                </div>

                {/* Services grid */}
                <div className="svc-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-8 md:mb-10">
                    {services.map((service) => (
                        <div
                            key={service.title}
                            className="svc-card group relative bg-zinc-900/70 border border-white/8 rounded-2xl p-6 md:p-8 hover:border-white/15 hover:-translate-y-1.5 transition-all duration-350 overflow-hidden"
                        >
                            {/* Hover glow */}
                            <div className={`absolute inset-0 bg-linear-to-br ${service.color} opacity-0 group-hover:opacity-[0.05] transition-opacity duration-500 rounded-2xl pointer-events-none`} />

                            <div className="flex items-start justify-between mb-6">
                                <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl bg-linear-to-br ${service.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                    <service.icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
                                </div>
                                <span className={`px-2.5 py-1 rounded-full text-xs font-medium text-transparent bg-clip-text bg-linear-to-r ${service.color} border border-white/8`}>
                                    {service.highlight}
                                </span>
                            </div>

                            <h3 className="text-lg md:text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-linear-to-r group-hover:from-white group-hover:to-gray-300 transition-all">
                                {service.title}
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {service.description}
                            </p>

                            <div className="mt-5 flex items-center gap-1.5 text-xs text-gray-600 group-hover:text-gray-400 transition-colors">
                                <span>Learn more</span>
                                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Testimonials */}
                <div className="svc-testimonials grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                    {testimonials.map((t, i) => (
                        <div
                            key={i}
                            className="svc-testimonial relative bg-linear-to-br from-zinc-900 to-black border border-white/8 rounded-2xl p-5 md:p-6 overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/8 rounded-full blur-[60px] pointer-events-none" />

                            <div className="flex items-center gap-1 mb-3">
                                {[...Array(5)].map((_, si) => (
                                    <Star key={si} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                                ))}
                            </div>

                            <p className="text-sm md:text-base text-white font-medium italic mb-4 leading-relaxed relative z-10">
                                "{t.quote}"
                            </p>

                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                                    {t.avatar}
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-white">{t.name}</div>
                                    <div className="text-xs text-gray-500">{t.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
