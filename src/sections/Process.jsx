import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, Cpu, BarChart3, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
    {
        number: "01",
        icon: Search,
        title: "Audit & Strategy",
        description: "We analyze your current marketing, design, and workflows to identify high-leverage growth opportunities and revenue leaks.",
        details: ["Revenue gap analysis", "Competitor research", "Tech stack audit", "Custom roadmap"],
        color: "from-blue-500 to-cyan-400",
        delay: 0,
    },
    {
        number: "02",
        icon: Cpu,
        title: "Build & Automate",
        description: "Our team deploys AI agents, redesigns high-friction UI points, and launches targeted ad campaigns across all channels.",
        details: ["AI agent deployment", "UI/UX redesign", "CRM integration", "Ad campaign launch"],
        color: "from-purple-500 to-pink-500",
        delay: 0.15,
    },
    {
        number: "03",
        icon: BarChart3,
        title: "Scale & Optimize",
        description: "We monitor real-time data analytics to refine ROI, optimizing every touchpoint for maximum conversion and revenue growth.",
        details: ["Real-time analytics", "A/B testing", "Conversion optimization", "Monthly reporting"],
        color: "from-green-500 to-emerald-400",
        delay: 0.3,
    },
];

const Process = () => {
    const sectionRef = useRef(null);
    const lineRef    = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Left sticky heading
            gsap.from(".proc-heading", {
                x: -20, opacity: 0, duration: 0.7, ease: "power3.out",
                scrollTrigger: { trigger: ".proc-heading", start: "top 95%", once: true },
            });

            // Animated progress line draw
            gsap.fromTo(lineRef.current,
                { scaleY: 0 },
                {
                    scaleY: 1,
                    ease: "none",
                    transformOrigin: "top center",
                    scrollTrigger: {
                        trigger: ".proc-steps",
                        start: "top 70%",
                        end: "bottom 80%",
                        scrub: 1,
                    },
                }
            );

            // Step cards
            steps.forEach((step, i) => {
                gsap.from(`.proc-step-${i}`, {
                    x: 20, opacity: 0, duration: 0.6, ease: "power3.out",
                    scrollTrigger: {
                        trigger: `.proc-step-${i}`,
                        start: "top 95%",
                        once: true,
                    },
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="process" className="py-12 md:py-16 bg-black relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-900/8 rounded-full blur-[130px] pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">

                    {/* Left — sticky heading */}
                    <div className="proc-heading lg:w-5/12 lg:sticky lg:top-32">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                            <span className="text-xs font-semibold text-blue-400 tracking-wider uppercase">Our Process</span>
                        </div>

                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                            A Holistic <br />
                            Approach to <br />
                            <span className="text-blue-500">Scale.</span>
                        </h2>
                        <p className="text-gray-400 text-base md:text-lg mb-8 leading-relaxed">
                            We don't just automate. We design, market, and analyze your entire business ecosystem — turning every touchpoint into a revenue opportunity.
                        </p>
                        <div className="h-1 w-16 bg-linear-to-r from-blue-500 to-purple-500 rounded-full mb-8" />

                        {/* Mini trust signals */}
                        <div className="space-y-3">
                            {["No long-term contracts", "Results within 30 days", "Dedicated growth team"].map((point, i) => (
                                <div key={i} className="flex items-center gap-2.5 text-sm text-gray-400">
                                    <ArrowRight className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                                    {point}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right — steps */}
                    <div className="lg:w-7/12 relative proc-steps">
                        {/* Animated vertical line */}
                        <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-white/5">
                            <div
                                ref={lineRef}
                                className="absolute inset-0 bg-linear-to-b from-blue-500 via-purple-500 to-green-500"
                                style={{ transformOrigin: "top center" }}
                            />
                            {/* Glow */}
                            <div className="absolute inset-0 bg-linear-to-b from-blue-500 via-purple-500 to-green-500 blur-md opacity-40" />
                        </div>

                        <div className="space-y-6 md:space-y-8">
                            {steps.map((step, index) => {
                                const Icon = step.icon;
                                return (
                                    <div
                                        key={step.number}
                                        className={`proc-step-${index} relative flex gap-6 md:gap-8 group`}
                                    >
                                        {/* Icon circle (on the line) */}
                                        <div className="relative z-10 flex-shrink-0">
                                            <div className={`w-12 h-12 md:w-16 md:h-16 rounded-full bg-linear-to-br ${step.color} flex items-center justify-center shadow-xl`}>
                                                <Icon className="w-5 h-5 md:w-7 md:h-7 text-white" />
                                            </div>
                                        </div>

                                        {/* Card */}
                                        <div className="flex-1 pb-2 group">
                                            <div className="bg-zinc-900/60 border border-white/8 rounded-2xl p-5 md:p-7 hover:border-white/15 transition-all duration-400 hover:-translate-y-1">
                                                <div className="flex items-center justify-between mb-4">
                                                    <span className={`text-sm font-bold text-transparent bg-clip-text bg-linear-to-r ${step.color}`}>
                                                        Step {step.number}
                                                    </span>
                                                    <span className="text-5xl font-black text-white/4 group-hover:text-white/8 transition-colors leading-none">
                                                        {step.number}
                                                    </span>
                                                </div>

                                                <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                                                    {step.title}
                                                </h3>
                                                <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-5">
                                                    {step.description}
                                                </p>

                                                <div className="grid grid-cols-2 gap-2">
                                                    {step.details.map((detail, i) => (
                                                        <div key={i} className="flex items-center gap-2 text-xs text-gray-500">
                                                            <div className={`w-1 h-1 rounded-full bg-linear-to-r ${step.color} shrink-0`} />
                                                            {detail}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;
