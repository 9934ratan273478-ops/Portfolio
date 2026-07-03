import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Header from "./components/Header";
import Herosection from "./components/Herosection";
import Education from "./components/Education";
import Certificates from "./components/Certificates";
import Aboutsection from "./components/Aboutsection";
import Experience from "./components/Experience";
import Project from "./components/project";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      offset: 100,
    });
  }, []);

  return (
    <div className="bg-[#111827] min-h-screen">
      <Header />
      <Herosection />
      <Education />
      <Certificates />
      <Aboutsection />
      <Experience />
      <Project />
      <ContactSection />
      <Footer />
    </div>
  );
}


export default App;