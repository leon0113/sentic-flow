import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, TrendingDown, Users } from "lucide-react";

const problems = [
    {
        icon: Users,
        title: "Missed Opportunities",
        description: "60% of leads go cold within the first hour. If you don't reply instantly, your competitor will.",
        color: "text-orange-500"
    },
    {
        icon: TrendingDown,
        title: "Inefficient Ad Spend",
        description: "Pouring money into ads without precise tracking or conversion optimization is like burning cash.",
        color: "text-red-500"
    },
    {
        icon: AlertTriangle,
        title: "Poor User Experience",
        description: "Even qualified traffic bounces if your UI/UX isn't optimized for conversion. You need a seamless funnel.",
        color: "text-yellow-500"
    }
];

const Problem = () => {
    return (
        <section className="py-24 bg-zinc-950 border-y border-white/5">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Your Business Is <span className="text-red-500">Bleeding Revenue</span>.
                    </h2>
                    <p className="text-gray-400 text-lg">
                        In the age of instant gratification, speed and precision are everything. Fragmented systems and manual follow-ups are costing you deals.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {problems.map((problem, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                            key={problem.title}
                            className="bg-zinc-900/50 border border-white/5 rounded-2xl p-8 hover:bg-zinc-900 transition-colors"
                        >
                            <problem.icon className={`w-12 h-12 ${problem.color} mb-6`} />
                            <h3 className="text-xl font-bold text-white mb-4">{problem.title}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {problem.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Problem;
