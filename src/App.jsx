import { useEffect } from 'react';
import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import WorkSection from './sections/WorkSection';
import ExperienceSection from './sections/ExperienceSection';
import HobbiesSection from './sections/HobbiesSection';
import ContactSection from './sections/ContactSection';

function App() {
  // Scroll reveal effect
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <AnimatedBackground />
      <div className="content-wrapper">
        <div className="container">
          <Navbar />
          <Hero />
          <WorkSection />
          <ExperienceSection />
          <HobbiesSection />
          <ContactSection />
        </div>
        <Footer />
      </div>
    </>
  );
}

export default App;
