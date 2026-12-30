import { About, Education, Experience, Skills } from "./components/Career";
import { Contact, Footer } from "./components/Contact";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProjectDialogs } from "./components/ProjectDialogs";
import { Projects } from "./components/Projects";
import { Repositories } from "./components/Repositories";

export function App() {
  return (
    <>
      <a href="#experience" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-30 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-3 focus:text-deep">
        Skip to experience
      </a>
      <Header />
      <main>
        <Hero />
        <Experience />
        <Skills />
        <Projects />
        <Repositories />
        <Education />
        <About />
        <Contact />
      </main>
      <Footer />
      <ProjectDialogs />
    </>
  );
}
