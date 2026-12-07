import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import DigitalBanking from './components/DigitalBanking';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <DigitalBanking />  
      </main>
    </>
  );
}

export default App;