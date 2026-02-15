import React from "react";
import Hero from "../sections/Hero";
import Problem from "../sections/Problem";
import Process from "../sections/Process";
import Services from "../sections/Services";
import PageShowcase from "../sections/PageShowcase";
import Contact from "../sections/Contact";

const Home = () => {
    return (
        <main>
            <Hero />
            <Problem />
            <Process />
            <Services />
            <PageShowcase />
            <Contact />
        </main>
    );
};

export default Home;
