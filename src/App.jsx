import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import Search from './components/sections/Search';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 pb-10 pt-20 sm:px-6">
        <Hero />
        <Search />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
