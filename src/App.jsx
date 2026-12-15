import './App.css'
import Navbar from "./components/Navbar.jsx";
import Features from "./components/Features.jsx";
import Pricing from "./components/Pricing.jsx";
import Footer from "./components/Footer.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import Contact from "./components/Contact.jsx";
import Faqs from "./components/Faqs1.jsx";
import Dashboard from "./components/Dashboard.jsx";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
//import {BrowserRouter as Browser, Routes, Route} from "react-router-dom"
function App() {
const location = useLocation();
useEffect(() => {
  const hash = location.hash;

  if (hash) {
    const section = document.querySelector(hash);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  } else {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }
}, [location.pathname, location.hash]);


  return (
    <div className=" bg-white max-h-full">
      {/* <Browser>
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/features" element={<Features />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/faqs" element={<Faqs />} />
          <Route path="/Contact" element={<Contact />} />
        </Routes>
        <Footer />
      </Browser> */}
      {/* <Navbar />
      <Dashboard />
      <Features />
      <Pricing />
      <HowItWorks />
      <Faqs />
      <Contact />
      <Footer /> */}



  


      <Navbar />

      <main>

        {/* Home */}
        <section id="home">
          <Dashboard />
        </section>

        {/* Features */}
        <section id="features">
          <Features />
        </section>

        {/* Pricing */}
        <section id="pricing">
          <Pricing />
        </section>

        {/* How It Works */}
        <section id="how-it-works">
          <HowItWorks />
        </section>

        {/* FAQs */}
        <section id="faqs">
          <Faqs />
        </section>

        {/* Contact */}
        <section id="contact">
          <Contact />
        </section>

      </main>

      <Footer />

    

    </div>
  );
}

export default App


