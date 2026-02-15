import React from "react";
import { motion } from "framer-motion";

const steps = [
    {
        number: "01",
        title: "Audit & Strategy",
        description: "We analyze your current marketing, design, and workflows to identify high-leverage growth opportunities."
    },
    {
        number: "02",
        title: "Build & Automate",
        description: "Our team deploys AI agents, redesigns high-friction UI points, and launches targeted ad campaigns."
    },
    {
        number: "03",
        title: "Scale & Optimize",
        description: "We monitor real-time data analytics to refine ROI, optimizing every touchpoint for maximum conversion."
    }
];

const Process = () => {
    return (
        <section id="process" className="py-24 bg-black relative overflow-hidden">
            {/* Decorative Circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row gap-16 items-start">
                    <div className="md:w-1/3 sticky top-32">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
                            A Holistic <br />
                            Approach to <br />
                            <span className="text-blue-500">Scale.</span>
                        </h2>
                        <p className="text-gray-400 text-lg mb-8">
                            We don't just automate. We design, market, and analyze your entire business ecosystem.
                        </p>
                        <div className="h-1 w-20 bg-blue-600 rounded-full" />
                    </div>

                    <div className="md:w-2/3 space-y-12">
                        {steps.map((step, index) => (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true, margin: "-100px" }}
                                key={step.number}
                                className="flex gap-6 group"
                            >
                                <span className="text-6xl font-black text-white/5 group-hover:text-white/10 transition-colors">
                                    {step.number}
                                </span>
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                                        {step.title}
                                    </h3>
                                    <p className="text-gray-400 text-lg leading-relaxed max-w-lg">
                                        {step.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;
