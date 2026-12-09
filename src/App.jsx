import './App.css'
import Navbar from "./components/Navbar.jsx";
import Features from "./components/Features.jsx";
import Pricing from "./components/Pricing.jsx";
import Footer from "./components/Footer.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import Faqs from "./components/Faqs1.jsx";
function App() {


  return (
    <div className=" bg-white max-h-full">
      
      <Navbar />
      
      <section id="home">
      <Features />
      </section>
      <section id="pricing">
      <Pricing />
      </section>
      <section id="howitworks">
      <HowItWorks />
      </section>
      <section id="faqs">
      <Faqs />
      </section>
      
      <Footer />
    </div>
  );
}

export default App
