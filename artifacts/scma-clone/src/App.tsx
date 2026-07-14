import Header from "./components/Header";
import Hero from "./components/Hero";
import Shop from "./components/Shop";
import About from "./components/About";
import Programs from "./components/Programs";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import MapSection from "./components/MapSection";
import Footer from "./components/Footer";
import ChatWidget from "./components/ChatWidget";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Shop />
        <About />
        <Programs />
        <Gallery />
        <Contact />
        <MapSection />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}

export default App;
