import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Workshop from './components/Workshop';
import PromiseSection from './components/PromiseSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Services />
        <Workshop />
        <PromiseSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
