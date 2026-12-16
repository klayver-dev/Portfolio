import { useRef } from "react";
import { usePageMotion } from "@/hooks/usePageMotion";
import { Navbar } from "@/layout/Navbar";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Projects } from "@/sections/Projects";
import { Experience } from "@/sections/Experience";
import { Contact } from "@/sections/Contact";
import { Footer } from "./layout/Footer";
import { Certificates } from "./sections/Certificates";
import { Skills } from "./sections/Skills";

function App() {
  const pageRef = useRef(null);
  usePageMotion(pageRef);

  return (
    <div
      ref={pageRef}
      className="min-h-screen overflow-x-clip bg-background text-foreground"
    >
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Certificates />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
