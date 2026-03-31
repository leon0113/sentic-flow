import React from "react";
import Hero from "../sections/Hero";
import TechMarquee from "../sections/TechMarquee";
import Problem from "../sections/Problem";
import Process from "../sections/Process";
import Services from "../sections/Services";
import WorksPreview from "../sections/WorksPreview";
import PageShowcase from "../sections/PageShowcase";
import Contact from "../sections/Contact";

const Home = () => {
    return (
        <main>
            <Hero />
            <TechMarquee />
            <Problem />
            <Process />
            <Services />
            <WorksPreview />
            <PageShowcase />
            <Contact />
        </main>
    );
};

export default Home;
