import React from "react";
import { motion } from "framer-motion";
import { BrainCircuit, PhoneCall, Target, Workflow, MessageCircle, RefreshCw, Star, ArrowRight } from "lucide-react";

const services = [
    {
        icon: BrainCircuit,
        title: "Custom AI Agent Development",
        tagline: "We build AI agents that work autonomously, 24/7, so your team doesn't have to.",
        description: "The #1 highest-scoring keyword cluster. This is your anchor service — building autonomous agents using n8n, Make.com, and custom LLM stacks for Healthcare, Real Estate, and Professional Services.",
        color: "from-blue-500 to-cyan-400",
        highlight: "Anchor Service",
    },
    {
        icon: PhoneCall,
        title: "AI Voice Agent & Receptionist",
        tagline: "Never miss a call. Your AI receptionist answers, qualifies, and books — round the clock.",
        description: "The hottest sub-niche with the lowest competition relative to demand. Built with Vapi & Retell AI — perfect for clinics and law firms that desperately need 24/7 call handling.",
        color: "from-purple-500 to-pink-500",
        highlight: "Lowest Competition",
    },
    {
        icon: Target,
        title: "Intelligent Lead Gen & Sales AI",
        tagline: "AI that finds, qualifies, and nurtures leads while you focus on closing.",
        description: "Scored 6.8/10 — tied for highest revenue potential. The engine behind Lead-to-Listing Pipelines for real estate and intake systems for professional services.",
        color: "from-orange-500 to-red-500",
        highlight: "Highest Revenue",
    },
    {
        icon: Workflow,
        title: "Workflow Automation (n8n / Make)",
        tagline: "Connect your tools, eliminate manual tasks, and let automation run your operations.",
        description: "n8n automation appears in 80%+ of top competitor gigs with HIGH keyword scores. This is the infrastructure layer — the engine room — that connects all your other services.",
        color: "from-green-500 to-emerald-400",
        highlight: "80%+ Demand",
    },
    {
        icon: MessageCircle,
        title: "Multi-Channel AI Chatbot",
        tagline: "One AI brain, every channel your customers use — web, WhatsApp, SMS, and more.",
        description: "Multi-channel commands premium pricing. Serves all three niches — patient queries for healthcare, client intake for law firms, property inquiries for real estate.",
        color: "from-blue-600 to-indigo-500",
        highlight: "Premium Pricing",
    },
    {
        icon: RefreshCw,
        title: "CRM Integration & AI Automation",
        tagline: "Your CRM, supercharged with AI — automated follow-ups, smart segmentation, zero data gaps.",
        description: "GoHighLevel searches grew +1,489% on Fiverr. CRM sync reframed as an AI service — targeting HubSpot, Salesforce, and GoHighLevel integrations.",
        color: "from-teal-500 to-emerald-500",
        highlight: "+1,489% Growth",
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

const ServiceCard = ({ service }) => (
    <div className="group relative bg-zinc-900/70 border border-white/8 rounded-2xl p-6 md:p-8 hover:border-white/15 hover:-translate-y-1.5 transition-all duration-350 overflow-hidden h-full">
        <div className={`absolute inset-0 bg-linear-to-br ${service.color} opacity-0 group-hover:opacity-[0.05] transition-opacity duration-500 rounded-2xl pointer-events-none`} />
        <div className="flex items-start justify-between mb-6">
            <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl bg-linear-to-br ${service.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
            </div>
            <span className={`px-2.5 py-1 rounded-full text-xs font-medium text-transparent bg-clip-text bg-linear-to-r ${service.color} border border-white/8`}>
                {service.highlight}
            </span>
        </div>
        <h3 className="text-lg md:text-xl font-bold text-white mb-2">{service.title}</h3>
        <p className="text-blue-400/80 text-sm font-medium italic mb-3">"{service.tagline}"</p>
        <p className="text-gray-500 text-xs leading-relaxed">{service.description}</p>
        <div className="mt-4 flex items-center gap-1.5 text-xs text-gray-600 group-hover:text-gray-400 transition-colors">
            <span>Learn more</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
        </div>
    </div>
);

const Services = () => {
    return (
        <section id="solutions" className="py-12 md:py-16 bg-black relative overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 relative z-10">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5 }}
                    className="text-center max-w-3xl mx-auto mb-8 md:mb-12"
                >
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
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-8 md:mb-10">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.45, delay: index * 0.07 }}
                        >
                            <ServiceCard service={service} />
                        </motion.div>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="relative bg-linear-to-br from-zinc-900 to-black border border-white/8 rounded-2xl p-5 md:p-6 overflow-hidden"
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
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
