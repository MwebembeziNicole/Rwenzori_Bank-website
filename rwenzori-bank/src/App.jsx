import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import DigitalBanking from './components/DigitalBanking';
import AboutUs from './components/Aboutus';
import Testimonials from './components/Testimonials';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <DigitalBanking /> 
        <AboutUs />  
        <Testimonials />  
      </main>
    </>
  );
}

export default App;