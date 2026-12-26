import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Doctors } from './components/Doctors';
import { Services } from './components/Services';
import { Facilities } from './components/Facilities';
import { OperatingHours } from './components/OperatingHours';
import { AppointmentForm } from './components/AppointmentForm';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [appointmentPreset, setAppointmentPreset] = useState({
    doctor: '',
    type: '',
  });

  const handleSelectDoctor = (doctor, type) => {
    setAppointmentPreset({ doctor, type });
  };

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Doctors onSelectDoctor={handleSelectDoctor} />
        <Services />
        <Facilities />
        <OperatingHours />
        <AppointmentForm
          key={`${appointmentPreset.doctor}-${appointmentPreset.type}`}
          selectedDoctor={appointmentPreset.doctor}
          selectedType={appointmentPreset.type}
        />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
