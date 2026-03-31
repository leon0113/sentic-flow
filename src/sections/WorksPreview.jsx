import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        id: 1,
        title: "School CMS",
        description: "Comprehensive content management system for educational institutions — students, teachers, courses and admin tasks in one platform.",
        features: ["Student Management", "Course Scheduling", "Grade Tracking", "Parent Portal"],
        image: "/schoolCMS.png",
        tag: "Education",
        gradient: "from-blue-500 to-cyan-400",
    },
    {
        id: 2,
        title: "Real Estate Management",
        description: "Advanced property platform enabling agencies to list, manage, and track properties with integrated CRM tools.",
        features: ["Property Listings", "Client Management", "Virtual Tours", "Analytics Dashboard"],
        image: "/realEstate.png",
        tag: "Real Estate",
        gradient: "from-purple-500 to-pink-500",
    },
    {
        id: 3,
        title: "E-commerce Platform",
        description: "Full-featured online store with inventory management, payment processing, and deep customer analytics.",
        features: ["Product Catalog", "Payment Gateway", "Order Tracking", "Customer Analytics"],
        image: "/ecom.png",
        tag: "E-Commerce",
        gradient: "from-orange-500 to-amber-400",
    },
    {
        id: 4,
        title: "Doctor Appointment System",
        description: "Healthcare scheduling system connecting patients with doctors — automated reminders and medical record management.",
        features: ["Online Booking", "Appointment Reminders", "Patient Records", "Doctor Schedules"],
        image: "/doctor.png",
        tag: "Healthcare",
        gradient: "from-green-500 to-emerald-400",
    },
];

const WorksPreview = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header
            gsap.from(".wp-header", {
                y: 20, opacity: 0, duration: 0.6, ease: "power3.out",
                scrollTrigger: { trigger: ".wp-header", start: "top 95%", once: true },
            });

            // Cards stagger
            gsap.from(".wp-card", {
                y: 25, opacity: 0, duration: 0.55, stagger: 0.08, ease: "power3.out",
                scrollTrigger: { trigger: ".wp-grid", start: "top 95%", once: true },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-12 md:py-16 bg-black relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-blue-600/5 rounded-full blur-[90px]" />
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10">

                {/* Header */}
                <div className="wp-header flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-8 md:mb-10">
                    <div>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 mb-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                            <span className="text-xs font-semibold text-purple-400 tracking-wider uppercase">Our Work</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
                            Projects That <br className="hidden sm:block" />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-pink-500">
                                Drive Results
                            </span>
                        </h2>
                        <p className="text-gray-400 text-base md:text-lg mt-3 max-w-xl">
                            From AI-powered platforms to beautiful consumer apps — built to convert.
                        </p>
                    </div>
                    <Link
                        to="/our-works"
                        className="group inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/10 text-sm text-gray-300 hover:border-white/25 hover:text-white transition-all duration-300 flex-shrink-0"
                    >
                        View All Projects
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* Grid */}
                <div className="wp-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            className="wp-card group relative bg-zinc-900/60 border border-white/8 rounded-2xl overflow-hidden hover:border-white/18 transition-all duration-400"
                        >
                            {/* Image */}
                            <div className="relative h-44 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                                />
                                <div className={`absolute inset-0 bg-linear-to-br ${project.gradient} opacity-40 mix-blend-overlay`} />
                                <div className="absolute inset-0 bg-linear-to-t from-zinc-900 via-zinc-900/30 to-transparent" />

                                {/* Tag */}
                                <div className="absolute top-3 left-3">
                                    <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-white/10 text-xs text-gray-300">
                                        {project.tag}
                                    </span>
                                </div>

                                {/* Hover link icon */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileHover={{ opacity: 1, scale: 1 }}
                                    className="absolute top-3 right-3"
                                >
                                    <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                                        <ExternalLink className="w-3.5 h-3.5 text-white" />
                                    </div>
                                </motion.div>
                            </div>

                            {/* Content */}
                            <div className="p-4 md:p-5">
                                <h3 className="text-base md:text-lg font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-linear-to-r group-hover:from-white group-hover:to-gray-300 transition-all">
                                    {project.title}
                                </h3>
                                <p className="text-xs text-gray-500 leading-relaxed mb-4">
                                    {project.description}
                                </p>

                                {/* Features */}
                                <div className="grid grid-cols-2 gap-1.5">
                                    {project.features.map((f, i) => (
                                        <div key={i} className="flex items-center gap-1.5 text-xs text-gray-500">
                                            <div className={`w-1 h-1 rounded-full bg-linear-to-r ${project.gradient} flex-shrink-0`} />
                                            {f}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Bottom glow on hover */}
                            <div className={`absolute inset-0 bg-linear-to-br ${project.gradient} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500 rounded-2xl pointer-events-none`} />
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center mt-8">
                    <Link
                        to="/our-works"
                        className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-gray-300 hover:bg-white/8 hover:border-white/20 hover:text-white transition-all duration-300 group"
                    >
                        Explore Full Portfolio
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default WorksPreview;
