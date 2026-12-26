import { useState, useEffect } from 'react';
import { Appointment, HealthRecord, PageId, PatientProfile } from './types';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { DashboardPage } from './components/DashboardPage';
import { SymptomCheckerPage } from './components/SymptomCheckerPage';
import { AppointmentPage } from './components/AppointmentPage';
import { MentalHealthPage } from './components/MentalHealthPage';
import { HealthRecordsPage } from './components/HealthRecordsPage';
import { EmergencyPage } from './components/EmergencyPage';
import { ContactPage } from './components/ContactPage';
import { EnrollPage } from './components/EnrollPage';
import { VitalCareChatbot } from './components/VitalCareChatbot';
import { Footer } from './components/Footer';

const STORAGE_KEYS = {
  patient: 'vitalcare_patient_v1',
  appointments: 'vitalcare_appointments_v1',
  records: 'vitalcare_records_v1',
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [preselectedDoctor, setPreselectedDoctor] = useState<string | undefined>(undefined);
  const [aiOpen, setAiOpen] = useState(false);
  const [externalAiPrompt, setExternalAiPrompt] = useState<string | null>(null);

  const [patient, setPatient] = useState<PatientProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.patient);
      return saved ? (JSON.parse(saved) as PatientProfile) : null;
    } catch {
      return null;
    }
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.appointments);
      return saved ? (JSON.parse(saved) as Appointment[]) : [];
    } catch {
      return [];
    }
  });

  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.records);
      return saved ? (JSON.parse(saved) as HealthRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      if (patient) {
        localStorage.setItem(STORAGE_KEYS.patient, JSON.stringify(patient));
      } else {
        localStorage.removeItem(STORAGE_KEYS.patient);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [patient]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.appointments, JSON.stringify(appointments));
    } catch {
      // Ignore storage quota errors
    }
  }, [appointments]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.records, JSON.stringify(healthRecords));
    } catch {
      // Ignore storage quota errors
    }
  }, [healthRecords]);

  const handleNavigate = (page: PageId, doctorName?: string) => {
    if (doctorName) {
      setPreselectedDoctor(doctorName);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAi = (initialPrompt?: string) => {
    setAiOpen(true);
    if (initialPrompt && initialPrompt.trim()) {
      setExternalAiPrompt(initialPrompt);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} patient={patient} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage onNavigate={handleNavigate} onOpenAi={handleOpenAi} patient={patient} />
        )}
        {currentPage === 'dashboard' && (
          <DashboardPage
            patient={patient}
            appointments={appointments}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'symptom-checker' && (
          <SymptomCheckerPage onNavigate={handleNavigate} onOpenAi={handleOpenAi} />
        )}
        {currentPage === 'appointment' && (
          <AppointmentPage
            patient={patient}
            appointments={appointments}
            preselectedDoctor={preselectedDoctor}
            onBookAppointment={(appt) => setAppointments((prev) => [appt, ...prev])}
            onCancelAppointment={(id) =>
              setAppointments((prev) => prev.filter((item) => item.id !== id))
            }
          />
        )}
        {currentPage === 'mental-health' && <MentalHealthPage onNavigate={handleNavigate} />}
        {currentPage === 'health-records' && (
          <HealthRecordsPage
            records={healthRecords}
            onAddRecord={(rec) => setHealthRecords((prev) => [rec, ...prev])}
            onDeleteRecord={(id) =>
              setHealthRecords((prev) => prev.filter((item) => item.id !== id))
            }
          />
        )}
        {currentPage === 'emergency' && <EmergencyPage patient={patient} />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'enroll' && (
          <EnrollPage
            patient={patient}
            onEnroll={(profile) => setPatient(profile)}
            onLogout={() => setPatient(null)}
            onNavigate={handleNavigate}
            onOpenAi={handleOpenAi}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <VitalCareChatbot
        isOpen={aiOpen}
        onToggle={setAiOpen}
        patient={patient}
        externalPrompt={externalAiPrompt}
        onClearExternalPrompt={() => setExternalAiPrompt(null)}
      />
    </div>
  );
}
