import Footer from "@/components/layout/Footer";
import Navigation from "@/components/layout/Navigation";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Ticker from "@/components/sections/Ticker";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

/** The whole site is this one page; each section lives in components/sections. */
export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Ticker />
        <AnimateOnScroll>
          <About />
        </AnimateOnScroll>
        <Experience />
        <Projects />
        <AnimateOnScroll>
          <Skills />
        </AnimateOnScroll>
      </main>
      <Footer />
    </>
  );
}
