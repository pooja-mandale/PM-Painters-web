import React from "react";
import About from "./About";
import HowWeWork from "./HowWeWork";
import HeroSection from "./Herosection";
import HomeServices from "./HomeServices";
import ReasonToChoose from "./ReasonToChoose";
import ProjectCards from "./ProjectCards";
// import RecentNews from "./RecentNews";
import EnquiryPage from "./EnquiryNow";
import Footer from "./Footer";
import RecentNews from "./RecentNews";

const Home: React.FC = () => {
    return <>
        <HeroSection />
        <HomeServices />
        <HowWeWork />
        <About />
        <ProjectCards />
        <ReasonToChoose />
        <EnquiryPage />
        <RecentNews />
        <Footer />
    </>
};

export default Home;