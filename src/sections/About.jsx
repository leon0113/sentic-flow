import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const stats = [
    { label: "Projects Delivered", value: "250+" },
    { label: "Client Satisfaction", value: "98%" },
    { label: "Growth Generated", value: "$50M+" },
    { label: "Team Experts", value: "40+" },
];

const About = () => {
    return (
        <section id="about" className="py-24 bg-zinc-950">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="relative">
                        <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl" />
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl" />

                        <img
                            src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2940&auto=format&fit=crop"
                            alt="Team at work"
                            className="rounded-2xl shadow-2xl border border-white/10 relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
                        />
                    </div>

                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                                Driving Innovation <br />
                                <span className="text-blue-500">Since 2024.</span>
                            </h2>

                            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                                We are a collective of visionaries, engineers, and strategists dedicated to reshaping how businesses operate in the digital age. Our mission is simple: to bridge the gap between complex technology and tangible business growth.
                            </p>

                            <div className="grid grid-cols-2 gap-6 mb-10">
                                {stats.map((stat) => (
                                    <div key={stat.label}>
                                        <h4 className="text-3xl font-bold text-white mb-1">{stat.value}</h4>
                                        <p className="text-sm text-gray-500">{stat.label}</p>
                                    </div>
                                ))}
                            </div>

                            <ul className="space-y-4">
                                {["Data-Driven Decision Making", "Scalable AI Infrastructure", "User-Centric Design Philosophy"].map((item) => (
                                    <li key={item} className="flex items-center text-gray-300">
                                        <CheckCircle2 className="w-5 h-5 text-blue-500 mr-3" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
