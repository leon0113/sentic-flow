import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "../components/ui/Button";
import { ArrowRight, Mail, MessageSquare, Calendar, Shield } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const trustPoints = [
    { icon: Shield,      label: "No long-term contracts" },
    { icon: Calendar,    label: "Results within 30 days" },
    { icon: MessageSquare, label: "Dedicated support team" },
    { icon: Mail,        label: "Free strategy audit" },
];

const Contact = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 95%",
                    once: true,
                },
                defaults: { ease: "power3.out" },
            });

            tl.from(".cta-badge",   { y: -10, opacity: 0, scale: 0.9, duration: 0.4 })
              .from(".cta-heading",  { y: 20,  opacity: 0, duration: 0.6 }, "-=0.2")
              .from(".cta-sub",      { y: 15,  opacity: 0, duration: 0.5 }, "-=0.3")
              .from(".cta-btn",      { y: 15,  opacity: 0, duration: 0.45 }, "-=0.25")
              .from(".cta-trust",    { y: 10,  opacity: 0, duration: 0.4, stagger: 0.08 }, "-=0.2");

            // Pulsing glow orbs
            gsap.to(".cta-orb-a", { scale: 1.3, opacity: 0.12, duration: 4, ease: "sine.inOut", repeat: -1, yoyo: true });
            gsap.to(".cta-orb-b", { scale: 1.2, opacity: 0.08, duration: 5, ease: "sine.inOut", repeat: -1, yoyo: true, delay: 2 });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="results"
            className="py-14 md:py-20 bg-zinc-950 relative overflow-hidden"
        >
            {/* Background orbs */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="cta-orb-a absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600 opacity-[0.07] rounded-full blur-[120px]" />
                <div className="cta-orb-b absolute bottom-0 right-1/4 w-[350px] h-[350px] bg-purple-600 opacity-[0.06] rounded-full blur-[100px]" />
                {/* Grid */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-size-[60px_60px]" />
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center">
                <div className="max-w-3xl mx-auto">

                    {/* Badge */}
                    <div className="cta-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 mb-7">
                        <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                        <span className="text-xs font-semibold text-blue-400 tracking-wider uppercase">
                            Free Audit · No Commitment
                        </span>
                    </div>

                    {/* Heading */}
                    <h2 className="cta-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
                        Ready to Stop <br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 via-purple-500 to-pink-500">
                            Losing Leads?
                        </span>
                    </h2>

                    <p className="cta-sub text-base sm:text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Join the top 1% of agencies using AI to automate growth. Book your free audit today and see the future of your business — built, deployed, and scaling in weeks.
                    </p>

                    {/* CTA button */}
                    <div className="cta-btn">
                        <Button
                            variant="primary"
                            className="text-base md:text-lg h-14 md:h-16 px-10 md:px-12 rounded-full shadow-blue-500/25 shadow-xl hover:shadow-blue-500/40 hover:shadow-2xl transition-shadow"
                            icon={ArrowRight}
                        >
                            Book Your Free Audit
                        </Button>
                    </div>

                    {/* Trust points */}
                    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mt-10">
                        {trustPoints.map(({ icon: Icon, label }) => (
                            <div key={label} className="cta-trust flex items-center gap-2 text-sm text-gray-500">
                                <Icon className="w-4 h-4 text-gray-600 shrink-0" />
                                {label}
                            </div>
                        ))}
                    </div>

                    <p className="mt-8 text-xs text-gray-600 tracking-wide">
                        Automating the future of agency operations.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Contact;
