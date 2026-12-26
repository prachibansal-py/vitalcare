import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, HeartPulse, ShieldAlert } from 'lucide-react';
import { PageId, PatientProfile } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  patient: PatientProfile | null;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, patient }) => {
  const [careOpen, setCareOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCareOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const navigate = (page: PageId) => {
    onNavigate(page);
    setCareOpen(false);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isCareSubpage =
    currentPage === 'mental-health' ||
    currentPage === 'health-records' ||
    currentPage === 'emergency' ||
    currentPage === 'contact';

  const firstName = patient?.name.trim().split(/\s+/)[0] || '';

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-teal-700 via-cyan-800 to-slate-900 text-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => navigate('home')}
          className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 rounded-lg py-1 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="w-8 h-8 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
            <HeartPulse className="w-4 h-4 text-teal-200" />
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-white">VitalCare</span>
        </button>

        {/* Zone 2: Primary Navigation (4-5 concise links) */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          <button
            type="button"
            onClick={() => navigate('home')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              currentPage === 'home'
                ? 'border-teal-300 text-white'
                : 'border-transparent text-slate-200 hover:text-white hover:border-white/40'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              currentPage === 'dashboard'
                ? 'border-teal-300 text-white'
                : 'border-transparent text-slate-200 hover:text-white hover:border-white/40'
            }`}
          >
            Dashboard
          </button>
          <button
            type="button"
            onClick={() => navigate('symptom-checker')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              currentPage === 'symptom-checker'
                ? 'border-teal-300 text-white'
                : 'border-transparent text-slate-200 hover:text-white hover:border-white/40'
            }`}
          >
            Symptom Checker
          </button>
          <button
            type="button"
            onClick={() => navigate('appointment')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              currentPage === 'appointment'
                ? 'border-teal-300 text-white'
                : 'border-transparent text-slate-200 hover:text-white hover:border-white/40'
            }`}
          >
            Appointments
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setCareOpen((prev) => !prev)}
              aria-expanded={careOpen}
              className={`flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                isCareSubpage
                  ? 'border-teal-300 text-white'
                  : 'border-transparent text-slate-200 hover:text-white hover:border-white/40'
              }`}
            >
              <span>Care Hub</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${careOpen ? 'rotate-180' : ''}`} />
            </button>

            {careOpen && (
              <div className="absolute right-0 mt-3 w-56 rounded-xl bg-white text-slate-900 shadow-xl border border-slate-200 py-2 z-50 animate-panel-enter">
                <button
                  type="button"
                  onClick={() => navigate('mental-health')}
                  className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    currentPage === 'mental-health'
                      ? 'bg-teal-50 text-teal-800'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Mental Health
                </button>
                <button
                  type="button"
                  onClick={() => navigate('health-records')}
                  className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    currentPage === 'health-records'
                      ? 'bg-teal-50 text-teal-800'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Health Records
                </button>
                <button
                  type="button"
                  onClick={() => navigate('emergency')}
                  className={`w-full text-left px-4 py-2.5 text-sm font-medium flex items-center justify-between transition-colors cursor-pointer ${
                    currentPage === 'emergency'
                      ? 'bg-red-50 text-red-700'
                      : 'text-red-600 hover:bg-red-50/70'
                  }`}
                >
                  <span>Emergency SOS</span>
                  <ShieldAlert className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    currentPage === 'contact'
                      ? 'bg-teal-50 text-teal-800'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Contact Us
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => navigate('enroll')}
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-white text-slate-900 hover:bg-teal-50 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
          >
            {patient ? `Welcome, ${firstName}` : 'Patient Enroll'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-slate-900 border-t border-white/10 px-4 py-4 space-y-1">
          {[
            { id: 'home' as PageId, label: 'Home' },
            { id: 'dashboard' as PageId, label: 'Dashboard' },
            { id: 'symptom-checker' as PageId, label: 'Symptom Checker' },
            { id: 'appointment' as PageId, label: 'Appointment' },
            { id: 'mental-health' as PageId, label: 'Mental Health' },
            { id: 'health-records' as PageId, label: 'Health Records' },
            { id: 'emergency' as PageId, label: 'Emergency SOS' },
            { id: 'contact' as PageId, label: 'Contact Us' },
            {
              id: 'enroll' as PageId,
              label: patient ? `Welcome, ${firstName} (Profile)` : 'Patient Enroll / Login',
            },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                currentPage === item.id
                  ? 'bg-teal-600 text-white'
                  : item.id === 'emergency'
                  ? 'text-red-300 hover:bg-white/10'
                  : 'text-slate-200 hover:bg-white/10'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
