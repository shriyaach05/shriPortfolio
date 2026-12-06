import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero
          name="Shriya Acharya"
          role="Full Stack Developer"
          tagline="I build web apps from database to interface, with clean code and thoughtful design."
        />
        <About />
        <Skills />
      </main>
    </>
  );
}

export default App;