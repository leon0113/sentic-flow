import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BrainCircuit, BarChart3, Globe, Palette, Megaphone, RefreshCw, Star } from "lucide-react";

const services = [
    {
        icon: BrainCircuit,
        title: "AI Automation",
        description: "Smart lead qualification that filters tire-kickers and books meetings 24/7.",
        color: "from-blue-500 to-cyan-400"
    },
    {
        icon: BarChart3,
        title: "Advanced Data Analytics",
        description: "Real-time ROI tracking and deep insights into your customer journey and campaign performance.",
        color: "from-purple-500 to-pink-500"
    },
    {
        icon: Megaphone,
        title: "Digital Marketing",
        description: "Full-service strategy covering content, SEO, and multi-channel outreach to amplify your brand.",
        color: "from-orange-500 to-red-500"
    },
    {
        icon: Palette,
        title: "Premium UI/UX Design",
        description: "High-converting interfaces and user flows designed to turn visitors into loyal customers.",
        color: "from-green-500 to-emerald-400"
    },
    {
        icon: Globe,
        title: "Facebook Ads",
        description: "High-performance ad campaigns with precise targeting to lower your CAC and scale revenue.",
        color: "from-blue-600 to-indigo-500"
    },
    {
        icon: RefreshCw,
        title: "2-Way CRM Sync",
        description: "Seamlessly integrates with HubSpot, Salesforce, and GoHighLevel to keep data consistent.",
        color: "from-teal-500 to-emerald-500"
    }
];

const ServiceCard = ({ service, index }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative bg-zinc-900 border border-white/5 rounded-2xl p-8 hover:bg-zinc-800/50 transition-colors duration-300"
        >
            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} p-3 mb-6 transform group-hover:scale-110 transition-transform duration-300 flex items-center justify-center shadow-lg`}>
                <service.icon className="w-full h-full text-white" />
            </div>

            <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                {service.title}
            </h3>

            <p className="text-gray-400 leading-relaxed text-sm">
                {service.description}
            </p>

            {/* Hover Glow Effect */}
            <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 blur-xl transition-opacity duration-500 rounded-2xl -z-10`} />
        </motion.div>
    );
};

const Services = () => {
    return (
        <section id="solutions" className="py-24 bg-black relative">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Complete <span className="text-blue-500">Digital Transformation</span>
                    </h2>
                    <p className="text-gray-400 text-lg">
                        From AI automation to creative design and performance marketing, we provide every tool you need to dominate your market.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
                    {services.map((service, index) => (
                        <ServiceCard key={service.title} service={service} index={index} />
                    ))}
                </div>

                {/* Testimonial */}
                <div className="max-w-4xl mx-auto bg-gradient-to-br from-zinc-900 to-black border border-white/10 rounded-2xl p-10 md:p-14 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px]" />

                    <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
                        <div className="w-16 h-16 rounded-full bg-blue-600/20 flex items-center justify-center flex-shrink-0">
                            <Star className="w-8 h-8 text-blue-500 fill-blue-500" />
                        </div>
                        <div>
                            <p className="text-xl md:text-2xl text-white font-medium italic mb-6 leading-relaxed">
                                "SenticFlow didn't just automate our leads; they overhauled our entire acquisition funnel. The new ad strategy combined with their AI qualification cut our cost per lead in half."
                            </p>
                            <div>
                                <h4 className="text-white font-bold">David Chen</h4>
                                <p className="text-gray-500 text-sm">Founder, Scaling Socials Agency</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
