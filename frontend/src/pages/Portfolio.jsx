import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Project";
import Contact from "../components/Contact";
import Footer from "../components/Footer";


const Portfolio = () => {
  return (
    <main className="bg-[#0a0a0a] text-gray-200">
        <Hero />
        <About />
        <Projects />
        <Contact />
        <Footer />
    </main>
  )
}

export default Portfolio