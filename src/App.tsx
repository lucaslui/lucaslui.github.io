import Nav from "./sections/Nav";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Recommendations from "./sections/Recommendations";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import s from "./App.module.scss";

export default function App() {
  return (
    <div className={s.root}>
      <Nav />
      <main className={s.main}>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Recommendations />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
