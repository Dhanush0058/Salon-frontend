import { useState } from 'react';
import { CallToastProvider } from './components/CallToastProvider';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Founders from './components/Founders';
import About from './components/About';
import Services from './components/Services';
import WhyChoose from './components/WhyChoose';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import BookingForm from './components/BookingForm';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  return (
    <CallToastProvider>
      <div className="min-h-screen bg-[#0E0E0E] text-white overflow-x-hidden">
        <Navbar />
        <main>
          <Hero />
          <Founders />
          <About />
          <Services onSelectService={setSelectedService} />
          <WhyChoose />
          <Gallery />
          <Testimonials />
          <BookingForm selectedService={selectedService} />
          <Contact />
        </main>
        <Footer />
      </div>
    </CallToastProvider>
  );
}
