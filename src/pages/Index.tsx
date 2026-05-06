import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { StarField } from "@/components/StarField";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background">
      <div className="fixed inset-0 z-0 opacity-60 pointer-events-none">
        <StarField />
      </div>
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
      </div>
    </div>
  );
};

export default Index;
