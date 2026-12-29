import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Preloader } from "./components/Preloader";
import { Hero } from "./components/Hero";
import { ServicesSection } from "./components/ServicesSection";
import { DoctorSection } from "./components/DoctorSection";
import { InfoSection } from "./components/InfoSection";
import { GallerySection } from "./components/GallerySection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { FaqSection } from "./components/FaqSection";
import { LocationBookingSection } from "./components/LocationBookingSection";

export function App() {
  const [selectedService, setSelectedService] = useState("");
  const [loadingDone, setLoadingDone] = useState(false);

  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFF] text-slate-900">
      {!loadingDone && <Preloader onComplete={() => setLoadingDone(true)} />}
      <Navbar />
      <main>
        <Hero ready={loadingDone} />
        <ServicesSection onSelectService={setSelectedService} />
        <DoctorSection />
        <InfoSection />
        <GallerySection />
        <TestimonialsSection />
        <FaqSection />
        <LocationBookingSection selectedService={selectedService} />
      </main>
    </div>
  );
}

export default App;
