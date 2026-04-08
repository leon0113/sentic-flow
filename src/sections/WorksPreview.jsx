import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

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

const ProjectCard = ({ project }) => (
    <div className="group relative bg-zinc-900/60 border border-white/8 rounded-2xl overflow-hidden hover:border-white/18 transition-all duration-400 h-full">
        <div className="relative h-44 overflow-hidden">
            <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className={`absolute inset-0 bg-linear-to-br ${project.gradient} opacity-40 mix-blend-overlay`} />
            <div className="absolute inset-0 bg-linear-to-t from-zinc-900 via-zinc-900/30 to-transparent" />
            <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-white/10 text-xs text-gray-300">{project.tag}</span>
            </div>
        </div>
        <div className="p-4 md:p-5">
            <h3 className="text-base md:text-lg font-bold text-white mb-2">{project.title}</h3>
            <p className="text-xs text-gray-500 leading-relaxed mb-4">{project.description}</p>
            <div className="grid grid-cols-2 gap-1.5">
                {project.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-xs text-gray-500">
                        <div className={`w-1 h-1 rounded-full bg-linear-to-r ${project.gradient} shrink-0`} />
                        {f}
                    </div>
                ))}
            </div>
        </div>
        <div className={`absolute inset-0 bg-linear-to-br ${project.gradient} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500 rounded-2xl pointer-events-none`} />
    </div>
);

const WorksPreview = () => {
    return (
        <section className="py-12 md:py-16 bg-black relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-blue-600/5 rounded-full blur-[90px]" />
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8 md:mb-10"
                >
                    <div>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 mb-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                            <span className="text-xs font-semibold text-purple-400 tracking-wider uppercase">Our Work</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
                            Projects That <br className="hidden sm:block" />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-pink-500">Drive Results</span>
                        </h2>
                        <p className="text-gray-400 text-sm sm:text-base md:text-lg mt-3 max-w-xl">
                            From AI-powered platforms to beautiful consumer apps — built to convert.
                        </p>
                    </div>
                    <Link
                        to="/our-works"
                        className="group inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/10 text-sm text-gray-300 hover:border-white/25 hover:text-white transition-all duration-300 shrink-0"
                    >
                        View All Projects
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.45, delay: index * 0.08 }}
                        >
                            <ProjectCard project={project} />
                        </motion.div>
                    ))}
                </div>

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
