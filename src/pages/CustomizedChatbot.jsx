import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Sparkles, Upload, Settings, Code, Zap, Shield, Globe, BarChart } from "lucide-react";

const features = [
    {
        icon: Sparkles,
        title: "AI-Powered Responses",
        description: "Advanced natural language processing for human-like conversations",
        gradient: "from-blue-500 to-cyan-500"
    },
    {
        icon: Upload,
        title: "Knowledge Base Upload",
        description: "Upload documents, PDFs, and URLs to train your chatbot",
        gradient: "from-purple-500 to-pink-500"
    },
    {
        icon: Settings,
        title: "Admin Dashboard",
        description: "Easy-to-use panel to manage conversations and update knowledge",
        gradient: "from-green-500 to-emerald-500"
    },
    {
        icon: Code,
        title: "Easy Integration",
        description: "One-line code snippet to add chatbot to any website",
        gradient: "from-orange-500 to-amber-500"
    },
    {
        icon: Zap,
        title: "Instant Responses",
        description: "Lightning-fast AI responses with minimal latency",
        gradient: "from-red-500 to-rose-500"
    },
    {
        icon: Shield,
        title: "Secure & Private",
        description: "Enterprise-grade security with data encryption",
        gradient: "from-indigo-500 to-purple-500"
    },
    {
        icon: Globe,
        title: "Multi-language Support",
        description: "Communicate with customers in their preferred language",
        gradient: "from-teal-500 to-cyan-500"
    },
    {
        icon: BarChart,
        title: "Analytics & Insights",
        description: "Track conversations and customer engagement metrics",
        gradient: "from-violet-500 to-fuchsia-500"
    }
];

const demoMessages = [
    { id: 1, type: "bot", text: "👋 Hi! I'm your AI assistant. How can I help you today?" },
    { id: 2, type: "user", text: "What services do you offer?" },
    { id: 3, type: "bot", text: "We offer custom AI chatbot solutions that can be trained on your business data. Our chatbots can handle customer support, lead generation, appointment booking, and more!" },
    { id: 4, type: "user", text: "Can I customize the chatbot?" },
    { id: 5, type: "bot", text: "Absolutely! You can customize the appearance, personality, knowledge base, and integrate it seamlessly into your website. Plus, you get a full admin panel to manage everything." }
];

const ChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([demoMessages[0]]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const currentMessageIndex = useRef(1);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        if (isOpen && currentMessageIndex.current < demoMessages.length) {
            const timer = setTimeout(() => {
                const nextMessage = demoMessages[currentMessageIndex.current];

                if (nextMessage.type === "user") {
                    setMessages(prev => [...prev, nextMessage]);
                    currentMessageIndex.current++;

                    // Add bot response after user message
                    if (currentMessageIndex.current < demoMessages.length) {
                        setTimeout(() => {
                            setIsTyping(true);
                            setTimeout(() => {
                                setMessages(prev => [...prev, demoMessages[currentMessageIndex.current]]);
                                setIsTyping(false);
                                currentMessageIndex.current++;
                            }, 1500);
                        }, 1000);
                    }
                } else {
                    setIsTyping(true);
                    setTimeout(() => {
                        setMessages(prev => [...prev, nextMessage]);
                        setIsTyping(false);
                        currentMessageIndex.current++;
                    }, 1500);
                }
            }, 2000);

            return () => clearTimeout(timer);
        }
    }, [isOpen, messages]);

    const handleSend = () => {
        if (inputValue.trim()) {
            setMessages(prev => [...prev, { id: Date.now(), type: "user", text: inputValue }]);
            setInputValue("");

            setIsTyping(true);
            setTimeout(() => {
                setMessages(prev => [...prev, {
                    id: Date.now() + 1,
                    type: "bot",
                    text: "Thanks for your message! This is a demo chatbot. In a real implementation, I would provide intelligent responses based on your business data. 🚀"
                }]);
                setIsTyping(false);
            }, 1500);
        }
    };

    return (
        <>
            {/* Chat Button */}
            <AnimatePresence>
                {!isOpen && (
                    <motion.button
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setIsOpen(true)}
                        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg shadow-blue-500/50 flex items-center justify-center group"
                    >
                        <MessageCircle className="w-8 h-8 text-white" />
                        <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 opacity-50 blur-md"
                        />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="fixed bottom-6 right-6 z-50 w-96 h-[600px] bg-gradient-to-br from-gray-900 to-black rounded-2xl shadow-2xl border border-white/10 flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                                    <Sparkles className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-white font-semibold">AI Assistant</h3>
                                    <div className="flex items-center gap-1">
                                        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                        <span className="text-white/80 text-xs">Online</span>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-white/80 hover:text-white transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {messages.map((message) => (
                                <motion.div
                                    key={message.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                                >
                                    <div
                                        className={`max-w-[80%] rounded-2xl px-4 py-2 ${message.type === "user"
                                                ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                                                : "bg-white/10 text-gray-200"
                                            }`}
                                    >
                                        {message.text}
                                    </div>
                                </motion.div>
                            ))}

                            {isTyping && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="flex justify-start"
                                >
                                    <div className="bg-white/10 rounded-2xl px-4 py-3 flex gap-1">
                                        <motion.div
                                            animate={{ y: [0, -5, 0] }}
                                            transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                                            className="w-2 h-2 rounded-full bg-gray-400"
                                        />
                                        <motion.div
                                            animate={{ y: [0, -5, 0] }}
                                            transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                                            className="w-2 h-2 rounded-full bg-gray-400"
                                        />
                                        <motion.div
                                            animate={{ y: [0, -5, 0] }}
                                            transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                                            className="w-2 h-2 rounded-full bg-gray-400"
                                        />
                                    </div>
                                </motion.div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <div className="p-4 border-t border-white/10">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyPress={(e) => e.key === "Enter" && handleSend()}
                                    placeholder="Type your message..."
                                    className="flex-1 bg-white/10 border border-white/10 rounded-full px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                                />
                                <button
                                    onClick={handleSend}
                                    className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center hover:shadow-lg hover:shadow-blue-500/50 transition-shadow"
                                >
                                    <Send className="w-4 h-4 text-white" />
                                </button>
                            </div>
                            <p className="text-xs text-gray-500 mt-2 text-center">
                                This is a demo chatbot. Try typing a message!
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

const CustomizedChatbot = () => {
    return (
        <div className="min-h-screen bg-black text-white">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden">
                {/* Animated background */}
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f12_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f12_1px,transparent_1px)] bg-[size:4rem_4rem]" />
                </div>

                <div className="container mx-auto px-4 sm:px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center max-w-4xl mx-auto"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-blue-500/30 mb-8"
                        >
                            <MessageCircle className="w-4 h-4 text-blue-400" />
                            <span className="text-sm font-medium text-blue-400">AI-Powered Customer Support</span>
                        </motion.div>

                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
                            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-600 bg-clip-text text-transparent">
                                Customized Chatbot
                            </span>
                            <br />
                            <span className="text-white">For Your Business</span>
                        </h1>

                        <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-3xl mx-auto leading-relaxed">
                            Transform your customer support with AI chatbots trained on your business data.
                            Upload knowledge, customize responses, and integrate seamlessly into your website.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/60 transition-shadow"
                            >
                                Try Demo Below →
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-4 rounded-full bg-white/10 border border-white/20 text-white font-semibold hover:bg-white/20 transition-colors"
                            >
                                View Pricing
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 relative">
                <div className="container mx-auto px-4 sm:px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                                Powerful Features
                            </span>
                        </h2>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                            Everything you need to provide exceptional customer support
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ y: -5 }}
                                    className="group relative"
                                >
                                    <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity`} />
                                    <div className="relative bg-gradient-to-br from-white/5 to-white/10 rounded-2xl border border-white/10 p-6 h-full group-hover:border-white/20 transition-colors">
                                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-4`}>
                                            <Icon className="w-6 h-6 text-white" />
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                                        <p className="text-gray-400 text-sm">{feature.description}</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 relative">
                <div className="container mx-auto px-4 sm:px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                                How It Works
                            </span>
                        </h2>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                            Get your custom chatbot up and running in minutes
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {[
                            { step: "01", title: "Upload Knowledge", desc: "Upload your documents, FAQs, or website content to train the AI", icon: Upload },
                            { step: "02", title: "Customize & Train", desc: "Personalize the chatbot's appearance and responses through our admin panel", icon: Settings },
                            { step: "03", title: "Integrate & Launch", desc: "Add one line of code to your website and start engaging customers", icon: Code }
                        ].map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={item.step}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.2 }}
                                    className="text-center"
                                >
                                    <div className="relative mb-6">
                                        <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                                            <Icon className="w-10 h-10 text-white" />
                                        </div>
                                        <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center font-bold text-white">
                                            {item.step}
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                                    <p className="text-gray-400">{item.desc}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Admin Panel Preview */}
            <section className="py-20 relative">
                <div className="container mx-auto px-4 sm:px-6">
                    <div className="max-w-6xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-gradient-to-br from-white/5 to-white/10 rounded-3xl border border-white/10 p-8 md:p-12"
                        >
                            <div className="grid md:grid-cols-2 gap-12 items-center">
                                <div>
                                    <h2 className="text-4xl font-bold mb-6">
                                        <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                                            Powerful Admin Panel
                                        </span>
                                    </h2>
                                    <p className="text-gray-400 text-lg mb-8">
                                        Manage your chatbot with ease through our intuitive dashboard. Update knowledge, view analytics, and customize responses in real-time.
                                    </p>
                                    <ul className="space-y-4">
                                        {[
                                            "Real-time conversation monitoring",
                                            "Knowledge base management",
                                            "Custom response templates",
                                            "Analytics and reporting",
                                            "Multi-user access control"
                                        ].map((item, index) => (
                                            <motion.li
                                                key={item}
                                                initial={{ opacity: 0, x: -20 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: index * 0.1 }}
                                                className="flex items-center gap-3 text-gray-300"
                                            >
                                                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                                                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                </div>
                                                {item}
                                            </motion.li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="relative">
                                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur-2xl opacity-20" />
                                    <div className="relative bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-white/20 p-6 shadow-2xl">
                                        <div className="flex items-center gap-2 mb-4">
                                            <div className="w-3 h-3 rounded-full bg-red-500" />
                                            <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                            <div className="w-3 h-3 rounded-full bg-green-500" />
                                        </div>
                                        <div className="space-y-3">
                                            <div className="h-8 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded" />
                                            <div className="grid grid-cols-3 gap-3">
                                                <div className="h-20 bg-white/5 rounded" />
                                                <div className="h-20 bg-white/5 rounded" />
                                                <div className="h-20 bg-white/5 rounded" />
                                            </div>
                                            <div className="h-32 bg-white/5 rounded" />
                                            <div className="h-12 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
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
                            Ready to <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">Transform</span> Your Customer Support?
                        </h2>
                        <p className="text-gray-400 text-lg mb-8">
                            Join hundreds of businesses using AI chatbots to provide 24/7 customer support
                        </p>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/60 transition-shadow"
                        >
                            Get Started Today
                        </motion.button>
                    </motion.div>
                </div>
            </section>

            {/* Interactive Demo Chatbot */}
            <ChatWidget />
        </div>
    );
};

export default CustomizedChatbot;
