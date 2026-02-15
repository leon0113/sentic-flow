import React from "react";
import { Button } from "../components/ui/Button";
import { ArrowRight } from "lucide-react";

const Contact = () => {
    return (
        <section id="results" className="py-32 bg-zinc-950 relative overflow-hidden">
            <div className="absolute inset-0 bg-blue-600/5" />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
                        Ready to Stop <br />
                        <span className="text-blue-500">Losing Leads?</span>
                    </h2>

                    <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Join the top 1% of agencies using AI to automate growth. Book your free audit today and see the future of your business.
                    </p>

                    <Button variant="primary" className="text-lg h-16 px-10 rounded-full shadow-blue-500/25 shadow-xl" icon={ArrowRight}>
                        Book Your Free Audit
                    </Button>

                    <p className="mt-6 text-sm text-gray-500">
                        Automating the future of agency operations.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Contact;
