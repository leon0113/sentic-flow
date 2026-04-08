import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Zap, Phone, Video, Database, Bot, TrendingUp, Users, Clock } from "lucide-react";

const technologies = [
    { name: "N8n", color: "from-pink-500 to-rose-600" },
    { name: "Make.com", color: "from-purple-500 to-indigo-600" },
    { name: "Retell AI", color: "from-blue-500 to-cyan-600" },
    { name: "Vapi AI", color: "from-green-500 to-emerald-600" },
    { name: "Eleven Labs", color: "from-orange-500 to-amber-600" },
    { name: "OpenAI", color: "from-teal-500 to-blue-600" },
    { name: "Veo3", color: "from-violet-500 to-purple-600" },
    { name: "HeyGen", color: "from-fuchsia-500 to-pink-600" },
    { name: "GoHighLevel", color: "from-cyan-500 to-blue-600" },
    { name: "Twilio", color: "from-red-500 to-pink-600" },
];

const stats = [
    { icon: Bot, value: "12+", label: "Voice AI Agents", color: "blue" },
    { icon: Users, value: "100+", label: "Automations Built", color: "purple" },
    { icon: Clock, value: "1000+", label: "Hours Saved", color: "pink" },
    { icon: TrendingUp, value: "95%", label: "Client Satisfaction", color: "green" },
];

const projects = [
    {
        id: 1,
        title: "AI Voice Agents",
        description: "Built 12+ intelligent voice AI agents using Vapi AI and Retell AI integrated with Twilio Voice/SMS APIs for automated appointment scheduling, lead qualification, and customer service with real-time CRM data synchronization.",
        icon: Phone,
        features: [
            "Automated appointment scheduling",
            "Lead qualification & routing",
            "24/7 customer service",
            "Real-time CRM sync",
            "Multi-language support",
            "Call analytics & insights"
        ],
        technologies: ["Vapi AI", "Retell AI", "Twilio", "N8n"],
        gradient: "from-blue-500 via-purple-500 to-pink-500",
        image: "/voiceAgent.png"
    },
    {
        id: 2,
        title: "AI Video Generation",
        description: "Developed AI video generation pipelines using Blotato, Veo3, and HeyGen to create personalized marketing content at scale for real estate listings, client testimonials, and social media campaigns.",
        icon: Video,
        features: [
            "Personalized video content",
            "Real estate listing videos",
            "Client testimonial automation",
            "Social media campaigns",
            "Batch video processing",
            "Brand consistency"
        ],
        technologies: ["Veo3", "HeyGen", "Make.com", "OpenAI"],
        gradient: "from-purple-500 via-pink-500 to-rose-500",
        image: "/videoContent.png"
    },
    {
        id: 3,
        title: "CRM Integration & Automation",
        description: "Designed intuitive UI for lead tracking, follow-up scheduling, and pipeline visualization using Tailwind CSS with seamless GoHighLevel integration for complete marketing automation.",
        icon: Database,
        features: [
            "Lead tracking dashboard",
            "Automated follow-ups",
            "Pipeline visualization",
            "Email/SMS campaigns",
            "Workflow automation",
            "Analytics & reporting"
        ],
        technologies: ["GoHighLevel", "N8n", "Power Automation"],
        gradient: "from-green-500 via-emerald-500 to-teal-500",
        image: "/crm.png"
    },
    {
        id: 4,
        title: "AI Booking Automation",
        description: "End-to-end booking automation system with AI-powered scheduling, confirmation, and reminder workflows that integrate with multiple calendar systems and payment gateways.",
        icon: Zap,
        features: [
            "Smart scheduling AI",
            "Calendar integration",
            "Payment processing",
            "Automated reminders",
            "Rescheduling handling",
            "Multi-timezone support"
        ],
        technologies: ["N8n", "Retell AI", "Eleven Labs"],
        gradient: "from-orange-500 via-amber-500 to-yellow-500",
        image: "/booking.png"
    }
];

const Counter = ({ end, duration = 2, suffix = "" }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (!isInView) return;

        let startTime;
        const endValue = parseInt(end);

        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);

            setCount(Math.floor(progress * endValue));

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [isInView, end, duration]);

    return <span ref={ref}>{count}{suffix}</span>;
};

const AIAutomations = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <div ref={containerRef} className="min-h-screen bg-black text-white overflow-hidden">
            {/* Hero Section */}
            <motion.section
                style={{ y, opacity }}
                className="relative min-h-screen flex items-center justify-center pt-32 pb-20"
            >
                {/* Animated background grid */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f12_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f12_1px,transparent_1px)] bg-[size:4rem_4rem]" />
                    <motion.div
                        animate={{
                            backgroundPosition: ["0% 0%", "100% 100%"],
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            repeatType: "reverse"
                        }}
                        className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10"
                    />
                </div>

                <div className="container mx-auto px-4 sm:px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center max-w-5xl mx-auto"
                    >
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-blue-500/30 mb-8"
                        >
                            <Zap className="w-4 h-4 text-blue-400" />
                            <span className="text-sm font-medium text-blue-400">Powered by AI</span>
                        </motion.div>

                        {/* Title */}
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
                            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-600 bg-clip-text text-transparent">
                                AI Automations
                            </span>
                            <br />
                            <span className="text-white">That Scale</span>
                        </h1>

                        {/* Description */}
                        <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-3xl mx-auto leading-relaxed">
                            Transforming businesses with intelligent automation solutions. From AI voice agents to video generation pipelines, we build systems that work 24/7.
                        </p>

                        {/* Technology Pills */}
                        <div className="flex flex-wrap justify-center gap-3 mb-16">
                            {technologies.map((tech, index) => (
                                <motion.div
                                    key={tech.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 + index * 0.05 }}
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    className="group relative"
                                >
                                    <div className={`absolute inset-0 bg-gradient-to-r ${tech.color} rounded-full blur-md opacity-0 group-hover:opacity-50 transition-opacity`} />
                                    <div className="relative px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm hover:border-white/20 transition-colors">
                                        <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                                            {tech.name}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2"
                >
                    <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2">
                        <motion.div
                            animate={{ y: [0, 12, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="w-1.5 h-1.5 rounded-full bg-white/60"
                        />
                    </div>
                </motion.div>
            </motion.section>

            {/* Stats Section */}
            <section className="py-20 relative">
                <div className="container mx-auto px-4 sm:px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => {
                            const Icon = stat.icon;
                            return (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="text-center group"
                                >
                                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 mb-4 group-hover:scale-110 transition-transform">
                                        <Icon className={`w-8 h-8 text-${stat.color}-400`} />
                                    </div>
                                    <div className={`text-4xl md:text-5xl font-bold bg-gradient-to-r from-${stat.color}-400 to-${stat.color}-600 bg-clip-text text-transparent mb-2`}>
                                        <Counter end={stat.value} />
                                    </div>
                                    <div className="text-gray-400 text-sm">{stat.label}</div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Projects Section */}
            <section className="py-20">
                <div className="container mx-auto px-4 sm:px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                                Our Solutions
                            </span>
                        </h2>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                            Cutting-edge AI automation projects that deliver real results
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {projects.map((project, index) => {
                            const Icon = project.icon;
                            return (
                                <motion.div
                                    key={project.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ y: -8 }}
                                    className="group relative"
                                >
                                    {/* Glow effect */}
                                    <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} rounded-3xl blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />

                                    {/* Card */}
                                    <div className="relative h-full bg-gradient-to-br from-white/5 to-white/10 rounded-3xl border border-white/10 overflow-hidden backdrop-blur-sm group-hover:border-white/20 transition-colors">
                                        {/* Image */}
                                        <div className="relative h-48 overflow-hidden">
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                            <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-60 mix-blend-overlay`} />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                                            {/* Icon */}
                                            <div className="absolute top-4 right-4">
                                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center shadow-lg`}>
                                                    <Icon className="w-6 h-6 text-white" />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="p-6 space-y-4">
                                            <h3 className="text-2xl font-bold text-white group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 group-hover:bg-clip-text group-hover:text-transparent transition-all">
                                                {project.title}
                                            </h3>

                                            <p className="text-gray-400 leading-relaxed">
                                                {project.description}
                                            </p>

                                            {/* Features */}
                                            <div className="grid grid-cols-2 gap-2 pt-2">
                                                {project.features.map((feature, idx) => (
                                                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-400">
                                                        <div className={`w-1 h-1 rounded-full bg-gradient-to-r ${project.gradient}`} />
                                                        <span>{feature}</span>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* Technologies */}
                                            <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                                                {project.technologies.map((tech, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent" />
                <div className="container mx-auto px-4 sm:px-6 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center max-w-3xl mx-auto"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Ready to <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">Automate</span>?
                        </h2>
                        <p className="text-gray-400 text-lg mb-8">
                            Let's discuss how AI automation can transform your business operations
                        </p>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/60 transition-shadow"
                        >
                            Get Started
                        </motion.button>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default AIAutomations;
