import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Goals from './components/Goals';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import DigitalBanking from './components/DigitalBanking';
import AboutUs from './components/AboutUs';
import Testimonials from './components/Testimonials';
import News from './components/News';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Goals />
        <Services />
        <WhyChooseUs />
        <DigitalBanking />
        <AboutUs />
        <Testimonials />
        <News />
      </main>

      <Footer />
    </>
  );
}

export default App;