import React from "react";
import { motion } from "framer-motion";
import { Button } from "../components/ui/Button";
import { ArrowRight } from "lucide-react";

const Hero = () => {
    return (
        <section className="relative min-h-screen flex flex-col justify-center pt-32 pb-20 overflow-hidden bg-black">
            {/* Background Gradients */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[10%] left-[20%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[10%] right-[20%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-xs font-medium text-gray-300 tracking-wide uppercase">Trusted by 50+ Brands</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
                            Turn Conversations <br />
                            Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Conversions</span> <br />
                            Automatically.
                        </h1>

                        <p className="text-xl text-gray-400 mb-10 max-w-lg leading-relaxed">
                            Your 24/7 AI operations team handles leads, qualifies prospects, and books appointments. Combined with expert UI/UX and Ads to scale your revenue.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-4">
                            <Button variant="primary" className="w-full sm:w-auto text-lg h-14 px-8" icon={ArrowRight}>
                                Start Your Automation
                            </Button>
                            <Button variant="secondary" className="w-full sm:w-auto text-lg h-14 px-8">
                                View Case Studies
                            </Button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        {/* Chat Interface Mockup */}
                        <div className="relative bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl max-w-md mx-auto lg:ml-auto">
                            {/* Header */}
                            <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-4">
                                <div className="relative">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                                        <span className="text-white text-xs font-bold">SF</span>
                                    </div>
                                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-zinc-900 rounded-full" />
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold text-sm">SenticFlow Assistant</h4>
                                    <p className="text-xs text-blue-400">Active now • AI Agent</p>
                                </div>
                            </div>

                            {/* Messages */}
                            <div className="space-y-4 mb-6">
                                {/* AI Message */}
                                <div className="flex gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex-shrink-0 flex items-center justify-center">
                                        <span className="text-white text-[10px] font-bold">SF</span>
                                    </div>
                                    <div className="bg-white/10 rounded-2xl rounded-tl-none p-3 px-4 max-w-[85%]">
                                        <p className="text-sm text-gray-200">
                                            Hi Alex! I noticed your ad spend increased. Want to analyze the new ROI projections?
                                        </p>
                                    </div>
                                </div>

                                {/* User Message */}
                                <div className="flex gap-3 justify-end">
                                    <div className="bg-blue-600 rounded-2xl rounded-tr-none p-3 px-4 max-w-[85%]">
                                        <p className="text-sm text-white">
                                            Yes, show me the analytics dashboard and qualified leads from the new campaign.
                                        </p>
                                    </div>
                                </div>

                                {/* AI Analysis Card */}
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1 }}
                                    className="bg-zinc-950 border border-white/10 rounded-xl p-4 mt-2 ml-11"
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs text-gray-400 uppercase tracking-wider">Campaign Optimized</span>
                                        <span className="text-xs text-green-400 font-bold">+145% ROI</span>
                                    </div>
                                    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden mb-2">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: "75%" }}
                                            transition={{ duration: 1.5, delay: 1.2 }}
                                            className="h-full bg-gradient-to-r from-blue-500 to-green-400"
                                        />
                                    </div>
                                    <p className="text-[10px] text-gray-500 text-right">Powered by Next-Gen AI Models</p>
                                </motion.div>
                            </div>

                            {/* Input Area */}
                            <div className="relative">
                                <input
                                    disabled
                                    type="text"
                                    placeholder="Type a message..."
                                    className="w-full bg-black/50 border border-white/10 rounded-full px-4 py-3 text-sm text-gray-400 focus:outline-none"
                                />
                                <div className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-blue-600 rounded-full opacity-50">
                                    <ArrowRight className="w-3 h-3 text-white" />
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
