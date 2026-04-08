import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, Zap, MessageCircle, Sparkles, TrendingUp, Code } from "lucide-react";

const showcasePages = [
    {
        id: 1,
        title: "Our Works",
        subtitle: "Portfolio Showcase",
        description: "Explore our stunning portfolio with scroll-triggered animations, alternating layouts, and an interactive progress timeline.",
        icon: Briefcase,
        href: "/our-works",
        gradient: "from-blue-500 via-purple-500 to-pink-500",
        features: ["6 Featured Projects", "Animated Timeline", "Scroll Effects"],
        preview: {
            type: "timeline",
            items: 6
        }
    },
    {
        id: 2,
        title: "AI Automations",
        subtitle: "Intelligent Solutions",
        description: "Discover our AI-powered automation solutions including voice agents, video generation, and CRM integrations.",
        icon: Zap,
        href: "/ai-automations",
        gradient: "from-green-500 via-emerald-500 to-teal-500",
        features: ["12+ Voice Agents", "AI Video Gen", "100+ Automations"],
        preview: {
            type: "stats",
            stats: ["12+", "100+", "1000+"]
        }
    },
    {
        id: 3,
        title: "Customized Chatbot",
        subtitle: "AI Customer Support",
        description: "Experience our interactive chatbot demo with auto-playing conversations, knowledge base training, and seamless integration.",
        icon: MessageCircle,
        href: "/customized-chatbot",
        gradient: "from-orange-500 via-amber-500 to-yellow-500",
        features: ["Live Demo", "Admin Panel", "Easy Integration"],
        preview: {
            type: "chat",
            messages: 3
        }
    }
];

const TimelinePreview = ({ items }) => {
    return (
        <div className="relative h-32 flex items-center justify-center">
            {/* Vertical line */}
            <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-blue-500/20 via-purple-500/40 to-pink-500/20" />

            {/* Dots */}
            <div className="absolute left-1/2 -translate-x-1/2 h-full flex flex-col justify-around py-4">
                {[...Array(Math.min(items, 4))].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: i * 0.1, duration: 0.3 }}
                        className="relative"
                    >
                        <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                            className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"
                        />
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

const StatsPreview = ({ stats }) => {
    return (
        <div className="h-32 flex items-center justify-around px-4">
            {stats.map((stat, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.15 }}
                    className="text-center"
                >
                    <div className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent">
                        {stat}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                        {i === 0 ? "Agents" : i === 1 ? "Projects" : "Hours"}
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

const ChatPreview = ({ messages }) => {
    return (
        <div className="h-32 flex flex-col justify-center gap-2 px-4">
            {[...Array(messages)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.2 }}
                    className={`flex ${i % 2 === 0 ? 'justify-start' : 'justify-end'}`}
                >
                    <div
                        className={`px-3 py-1.5 rounded-full text-xs ${i % 2 === 0
                                ? 'bg-white/10 text-gray-300'
                                : 'bg-gradient-to-r from-orange-500 to-amber-600 text-white'
                            }`}
                    >
                        {i % 2 === 0 ? 'How can I help?' : 'Tell me more'}
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

const PageShowcase = () => {
    return (
        <section className="py-12 md:py-16 relative overflow-hidden" id="showcase">
            {/* Background effects */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent" />

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-8 md:mb-10"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-blue-500/30 mb-6"
                    >
                        <Sparkles className="w-4 h-4 text-blue-400" />
                        <span className="text-sm font-medium text-blue-400">Explore Our Solutions</span>
                    </motion.div>

                    <h2 className="text-4xl md:text-6xl font-bold mb-6">
                        <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-600 bg-clip-text text-transparent">
                            Discover What We Offer
                        </span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Interactive showcases of our portfolio, AI automations, and custom chatbot solutions
                    </p>
                </motion.div>

                {/* Showcase Cards */}
                <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {showcasePages.map((page, index) => {
                        const Icon = page.icon;
                        return (
                            <motion.div
                                key={page.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ delay: index * 0.15 }}
                                className="group relative"
                            >
                                <Link to={page.href}>
                                    {/* Glow effect */}
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        whileHover={{ opacity: 0.3 }}
                                        transition={{ duration: 0.3 }}
                                        className={`absolute inset-0 bg-gradient-to-r ${page.gradient} rounded-3xl blur-2xl`}
                                    />

                                    {/* Card */}
                                    <motion.div
                                        whileHover={{ y: -8, scale: 1.02 }}
                                        transition={{ duration: 0.3 }}
                                        className="relative h-full bg-gradient-to-br from-white/5 to-white/10 rounded-3xl border border-white/10 overflow-hidden backdrop-blur-sm group-hover:border-white/20 transition-colors"
                                    >
                                        {/* Header */}
                                        <div className="p-6 border-b border-white/10">
                                            <div className="flex items-start justify-between mb-4">
                                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${page.gradient} flex items-center justify-center shadow-lg`}>
                                                    <Icon className="w-7 h-7 text-white" />
                                                </div>
                                                <motion.div
                                                    whileHover={{ x: 5 }}
                                                    className="text-gray-400 group-hover:text-white transition-colors"
                                                >
                                                    <ArrowRight className="w-5 h-5" />
                                                </motion.div>
                                            </div>

                                            <h3 className="text-2xl font-bold text-white mb-1 group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 group-hover:bg-clip-text group-hover:text-transparent transition-all">
                                                {page.title}
                                            </h3>
                                            <p className="text-sm text-blue-400 mb-3">{page.subtitle}</p>
                                            <p className="text-gray-400 text-sm leading-relaxed">
                                                {page.description}
                                            </p>
                                        </div>

                                        {/* Preview Area */}
                                        <div className="relative bg-black/20">
                                            {page.preview.type === "timeline" && (
                                                <TimelinePreview items={page.preview.items} />
                                            )}
                                            {page.preview.type === "stats" && (
                                                <StatsPreview stats={page.preview.stats} />
                                            )}
                                            {page.preview.type === "chat" && (
                                                <ChatPreview messages={page.preview.messages} />
                                            )}
                                        </div>

                                        {/* Features */}
                                        <div className="p-6 pt-4">
                                            <div className="flex flex-wrap gap-2">
                                                {page.features.map((feature, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300"
                                                    >
                                                        {feature}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Hover overlay */}
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            whileHover={{ opacity: 1 }}
                                            className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none"
                                        />
                                    </motion.div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-16"
                >
                    <p className="text-gray-400 text-sm">
                        Click any card to explore the full experience
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default PageShowcase;
