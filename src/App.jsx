import StarField from "./components/StarField";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Approach from "./components/Approach";
import Capabilities from "./components/Capabilities";
import Experience from "./components/Experience";
import Work from "./components/Work";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <StarField />
      <Navbar />
      <main>
        <Hero />
        <Approach />
        <Capabilities />
        <Experience />
        <Work />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
