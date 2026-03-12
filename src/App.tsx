import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import MVV from './components/MVV';
import Products from './components/Products';
import WhyUs from './components/WhyUs';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

function App() {
  return (
    <LanguageProvider>
      <Header />
      <Hero />
      <About />
      <MVV />
      <Products />
      <WhyUs />
      <CTA />
      <Contact />
      <Footer />
      <FloatingButtons />
    </LanguageProvider>
  );
}

export default App;
