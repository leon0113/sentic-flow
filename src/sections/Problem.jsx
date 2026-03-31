import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AlertTriangle, TrendingDown, Users, CheckCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const problems = [
    {
        icon: Users,
        title: "Missed Opportunities",
        description: "60% of leads go cold within the first hour. If you don't reply instantly, your competitor will.",
        stat: "60%",
        statLabel: "leads lost within 1 hour",
        color: "text-orange-400",
        border: "border-orange-500/20",
        glow: "from-orange-500/10 to-transparent",
    },
    {
        icon: TrendingDown,
        title: "Inefficient Ad Spend",
        description: "Pouring money into ads without precise tracking or conversion optimization is like burning cash.",
        stat: "3×",
        statLabel: "average CAC overspend",
        color: "text-red-400",
        border: "border-red-500/20",
        glow: "from-red-500/10 to-transparent",
    },
    {
        icon: AlertTriangle,
        title: "Poor User Experience",
        description: "Even qualified traffic bounces if your UI/UX isn't optimized for conversion. You need a seamless funnel.",
        stat: "70%",
        statLabel: "of visitors never return",
        color: "text-yellow-400",
        border: "border-yellow-500/20",
        glow: "from-yellow-500/10 to-transparent",
    },
];

const fixes = [
    "Instant AI-powered lead response",
    "Precision ad targeting & tracking",
    "Conversion-optimized UI/UX",
    "24/7 automated follow-up",
    "Real-time analytics dashboard",
    "CRM sync & pipeline visibility",
];

const Problem = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Headline entrance
            gsap.from(".prob-heading", {
                y: 20, opacity: 0, duration: 0.7, ease: "power3.out",
                scrollTrigger: { trigger: ".prob-heading", start: "top 95%", once: true },
            });

            // Cards stagger
            gsap.from(".prob-card", {
                y: 25, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power3.out",
                scrollTrigger: { trigger: ".prob-grid", start: "top 95%", once: true },
            });

            // Fix items
            gsap.from(".prob-fix", {
                x: -15, opacity: 0, duration: 0.45, stagger: 0.07, ease: "power2.out",
                scrollTrigger: { trigger: ".prob-fixes", start: "top 95%", once: true },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-12 md:py-16 bg-zinc-950 border-y border-white/5 overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6">

                {/* Heading */}
                <div className="prob-heading text-center max-w-3xl mx-auto mb-8 md:mb-12">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5">
                        Your Business Is{" "}
                        <span className="text-red-500">Bleeding Revenue</span>.
                    </h2>
                    <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                        In the age of instant gratification, speed and precision are everything.
                        Fragmented systems and manual follow-ups are costing you deals every single day.
                    </p>
                </div>

                {/* Problem cards */}
                <div className="prob-grid grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mb-8 md:mb-10">
                    {problems.map((problem) => (
                        <div
                            key={problem.title}
                            className={`prob-card relative bg-zinc-900/60 border ${problem.border} rounded-2xl p-6 md:p-8 overflow-hidden group hover:border-opacity-50 transition-all duration-400`}
                        >
                            {/* Corner glow */}
                            <div className={`absolute top-0 right-0 w-40 h-40 bg-linear-to-bl ${problem.glow} rounded-full blur-2xl pointer-events-none`} />

                            {/* Big stat */}
                            <div className={`text-5xl md:text-6xl font-black ${problem.color} mb-1 opacity-20 leading-none`}>
                                {problem.stat}
                            </div>

                            <problem.icon className={`w-10 h-10 ${problem.color} mb-5 mt-1`} />

                            <h3 className="text-lg md:text-xl font-bold text-white mb-3">{problem.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed mb-4">{problem.description}</p>

                            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/40 border ${problem.border}`}>
                                <span className={`text-xs font-bold ${problem.color}`}>{problem.stat}</span>
                                <span className="text-xs text-gray-500">{problem.statLabel}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Fix section */}
                <div className="prob-fixes bg-linear-to-br from-zinc-900 to-black border border-white/8 rounded-2xl p-6 md:p-10">
                    <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start md:items-center">
                        <div className="md:w-1/3">
                            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                                The SenticFlow <span className="text-blue-400">Fix</span>
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                We patch every revenue leak with intelligent automation, so you capture every opportunity.
                            </p>
                        </div>
                        <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {fixes.map((fix, i) => (
                                <div key={i} className="prob-fix flex items-center gap-3 text-sm text-gray-300">
                                    <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                                    {fix}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Problem;
