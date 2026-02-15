import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const projects = [
    {
        id: 1,
        title: "School CMS",
        description: "A comprehensive Content Management System designed for educational institutions to manage students, teachers, courses, and administrative tasks efficiently.",
        features: ["Student Management", "Course Scheduling", "Grade Tracking", "Parent Portal"],
        image: "/schoolCMS.jpeg"
    },
    {
        id: 2,
        title: "Real Estate Management",
        description: "Advanced property management platform enabling real estate agencies to list, manage, and track properties with integrated client relationship tools.",
        features: ["Property Listings", "Client Management", "Virtual Tours", "Analytics Dashboard"],
        image: "/schoolCMS.jpeg"
    },
    {
        id: 3,
        title: "E-commerce Platform",
        description: "Full-featured online shopping platform with inventory management, payment processing, and customer analytics for modern retail businesses.",
        features: ["Product Catalog", "Payment Gateway", "Order Tracking", "Customer Analytics"],
        image: "/schoolCMS.jpeg"
    },
    {
        id: 4,
        title: "Point of Sale (POS)",
        description: "Streamlined POS system for retail and hospitality businesses with real-time inventory tracking and sales reporting capabilities.",
        features: ["Sales Processing", "Inventory Control", "Receipt Generation", "Sales Reports"],
        image: "/schoolCMS.jpeg"
    },
    {
        id: 5,
        title: "Portfolio Website",
        description: "Modern, responsive portfolio websites for professionals and creatives to showcase their work with stunning visual presentations.",
        features: ["Responsive Design", "Project Showcase", "Contact Forms", "SEO Optimized"],
        image: "/schoolCMS.jpeg"
    },
    {
        id: 6,
        title: "Doctor Appointment Management",
        description: "Healthcare appointment scheduling system connecting patients with doctors, featuring automated reminders and medical record management.",
        features: ["Online Booking", "Appointment Reminders", "Patient Records", "Doctor Schedules"],
        image: "/schoolCMS.jpeg"
    }
];

const ProjectCard = ({ project, index }) => {
    const cardRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ["start end", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8]);
    const x = useTransform(
        scrollYProgress,
        [0, 0.3, 0.7, 1],
        index % 2 === 0 ? [-100, 0, 0, -100] : [100, 0, 0, 100]
    );

    const isEven = index % 2 === 0;

    return (
        <motion.div
            ref={cardRef}
            style={{ opacity, scale }}
            className="relative grid md:grid-cols-2 gap-8 md:gap-12 items-center mb-32 last:mb-0"
        >
            {/* Image Section */}
            <motion.div
                style={{ x: isEven ? x : 0 }}
                className={`${isEven ? 'md:order-2' : 'md:order-1'} relative group`}
            >
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-blue-500/10 to-purple-600/10 p-1">
                    <div className="relative overflow-hidden rounded-xl bg-black">
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-[300px] md:h-[400px] object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                </div>
            </motion.div>

            {/* Text Section */}
            <motion.div
                style={{ x: isEven ? 0 : x }}
                className={`${isEven ? 'md:order-1' : 'md:order-2'} space-y-6`}
            >
                <div className="inline-block px-4 py-1 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-blue-500/30">
                    <span className="text-sm font-medium text-blue-400">Project {String(index + 1).padStart(2, '0')}</span>
                </div>

                <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                    {project.title}
                </h3>

                <p className="text-gray-400 text-lg leading-relaxed">
                    {project.description}
                </p>

                <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Key Features</h4>
                    <div className="grid grid-cols-2 gap-3">
                        {project.features.map((feature, idx) => (
                            <div
                                key={idx}
                                className="flex items-center gap-2 text-gray-400"
                            >
                                <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600" />
                                <span className="text-sm">{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

const OurWorks = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <div ref={containerRef} className="min-h-screen bg-black text-white pt-32 pb-20">
            {/* Header */}
            <div className="container mx-auto px-6 mb-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto"
                >
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-600 bg-clip-text text-transparent">
                        Our Works
                    </h1>
                    <p className="text-gray-400 text-lg md:text-xl">
                        Transforming ideas into powerful digital solutions. Explore our portfolio of successful projects.
                    </p>
                </motion.div>
            </div>

            {/* Projects Section with Progress Line */}
            <div className="container mx-auto px-6 relative">
                {/* Enhanced Animated Progress Line */}
                <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2">
                    {/* Background glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/20 to-transparent blur-xl" />

                    {/* Base line */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent" />

                    {/* Animated progress fill with glow */}
                    <motion.div
                        style={{ scaleY }}
                        className="absolute top-0 left-0 right-0 origin-top"
                    >
                        {/* Main gradient line */}
                        <div className="absolute inset-0 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-600" />

                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-600 blur-md opacity-75" />

                        {/* Animated shimmer effect */}
                        <motion.div
                            animate={{
                                y: ["0%", "200%"],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "linear"
                            }}
                            className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-transparent h-1/4"
                        />
                    </motion.div>

                    {/* Milestone markers for each project */}
                    {projects.map((project, index) => {
                        const position = ((index + 0.5) / projects.length) * 100;
                        return (
                            <motion.div
                                key={project.id}
                                style={{
                                    top: `${position}%`,
                                }}
                                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
                            >
                                {/* Milestone circle */}
                                <motion.div
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="relative"
                                >
                                    {/* Outer ring with pulse */}
                                    <motion.div
                                        animate={{
                                            scale: [1, 1.5, 1],
                                            opacity: [0.5, 0, 0.5]
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            delay: index * 0.3
                                        }}
                                        className="absolute inset-0 w-8 h-8 -left-4 -top-4 rounded-full border-2 border-blue-500"
                                    />

                                    {/* Main milestone dot */}
                                    <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg shadow-blue-500/50 border-2 border-white/20">
                                        {/* Inner glow */}
                                        <div className="absolute inset-0 rounded-full bg-white/50 blur-sm" />
                                    </div>
                                </motion.div>
                            </motion.div>
                        );
                    })}

                    {/* Animated progress dot */}
                    <motion.div
                        style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
                        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                    >
                        {/* Outer glow rings */}
                        <motion.div
                            animate={{
                                scale: [1, 2, 1],
                                opacity: [0.5, 0, 0.5]
                            }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="absolute inset-0 w-8 h-8 -left-4 -top-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 blur-md"
                        />

                        {/* Main dot */}
                        <motion.div
                            animate={{
                                scale: [1, 1.2, 1],
                            }}
                            transition={{
                                duration: 1,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="w-5 h-5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg shadow-blue-500/50 border-2 border-white"
                        >
                            {/* Inner shine */}
                            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/80 to-transparent" />

                            {/* Ping effect */}
                            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 animate-ping opacity-75" />
                        </motion.div>

                        {/* Trailing particles */}
                        {[...Array(3)].map((_, i) => (
                            <motion.div
                                key={i}
                                animate={{
                                    y: [0, -30 * (i + 1)],
                                    opacity: [0.8, 0],
                                    scale: [1, 0.5]
                                }}
                                transition={{
                                    duration: 1,
                                    repeat: Infinity,
                                    delay: i * 0.2,
                                    ease: "easeOut"
                                }}
                                className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-500"
                            />
                        ))}
                    </motion.div>
                </div>

                {/* Projects */}
                <div className="relative z-10">
                    {projects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default OurWorks;
