import React, { useState, useEffect } from 'react';
import { CalendarCheck, Ticket, Trash2, CheckCircle2 } from 'lucide-react';
import { DOCTORS } from '../data/campusData';
import { Appointment, PatientProfile } from '../types';

interface AppointmentPageProps {
  patient: PatientProfile | null;
  appointments: Appointment[];
  preselectedDoctor?: string;
  onBookAppointment: (appt: Appointment) => void;
  onCancelAppointment: (id: string) => void;
}

export const AppointmentPage: React.FC<AppointmentPageProps> = ({
  patient,
  appointments,
  preselectedDoctor,
  onBookAppointment,
  onCancelAppointment,
}) => {
  const todayStr = new Date().toISOString().split('T')[0];

  const [name, setName] = useState(patient?.name || '');
  const [collegeId, setCollegeId] = useState(patient?.collegeId || '');
  const [phone, setPhone] = useState(patient?.phone || '');
  const [date, setDate] = useState(todayStr);
  const [doctorName, setDoctorName] = useState(preselectedDoctor || DOCTORS[0].name);
  const [problem, setProblem] = useState(patient?.problem || '');
  const [error, setError] = useState('');
  const [latestBooked, setLatestBooked] = useState<Appointment | null>(null);

  useEffect(() => {
    if (preselectedDoctor) {
      setDoctorName(preselectedDoctor);
    }
  }, [preselectedDoctor]);

  useEffect(() => {
    if (patient) {
      if (!name) setName(patient.name);
      if (!collegeId) setCollegeId(patient.collegeId);
      if (!phone) setPhone(patient.phone);
    }
  }, [patient, name, collegeId, phone]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !collegeId.trim() || !phone.trim() || !date || !problem.trim()) {
      setError('Please complete all required fields before booking your token.');
      return;
    }

    if (!/^\d{10}$/.test(phone.replace(/\D/g, ''))) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    const doc = DOCTORS.find((d) => d.name === doctorName) || DOCTORS[0];
    const tokenNum = `VC-${101 + appointments.length + Math.floor(Math.random() * 80)}`;

    const newBooking: Appointment = {
      id: `appt-${Date.now()}`,
      tokenNumber: tokenNum,
      patientName: name.trim(),
      collegeId: collegeId.trim().toUpperCase(),
      phone: phone.trim(),
      date,
      doctorName: doc.name,
      doctorSpecialty: doc.specialty,
      problem: problem.trim(),
      bookedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    onBookAppointment(newBooking);
    setLatestBooked(newBooking);
    setProblem('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-panel-enter">
      <div className="bg-gradient-to-r from-teal-700 via-cyan-800 to-slate-900 rounded-2xl p-6 sm:p-8 text-white">
        <div className="flex items-center gap-2 text-sm font-medium text-teal-200">
          <CalendarCheck className="w-4 h-4" />
          <span>Campus OPD Queue System</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">
          Book a Doctor Appointment
        </h1>
        <p className="text-sm text-slate-200 mt-1.5 max-w-2xl">
          Reserve your consultation slot with our five campus specialists and receive an instant clinic token number.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Booking Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5"
        >
          <h2 className="font-display text-xl font-bold text-slate-900">Patient &amp; Slot Details</h2>

          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-medium">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="appt-name">
                Full Name
              </label>
              <input
                id="appt-name"
                type="text"
                placeholder="e.g. Aarav Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="appt-id">
                College ID
              </label>
              <input
                id="appt-id"
                type="text"
                placeholder="e.g. VC2026-CS041"
                value={collegeId}
                onChange={(e) => setCollegeId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="appt-phone">
                Phone Number
              </label>
              <input
                id="appt-phone"
                type="tel"
                placeholder="10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono-nums focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="appt-date">
                Preferred Date
              </label>
              <input
                id="appt-date"
                type="date"
                min={todayStr}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono-nums focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="appt-doctor">
              Select Campus Doctor
            </label>
            <select
              id="appt-doctor"
              value={doctorName}
              onChange={(e) => setDoctorName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
            >
              {DOCTORS.map((doc) => (
                <option key={doc.id} value={doc.name}>
                  {doc.name} — {doc.specialty} ({doc.room})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="appt-problem">
              Health Problem / Symptoms
            </label>
            <textarea
              id="appt-problem"
              rows={3}
              placeholder="Briefly describe your symptoms or reason for visit..."
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-6 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm transition-colors shadow-xs cursor-pointer"
          >
            Confirm Booking &amp; Generate Token Number
          </button>
        </form>

        {/* Token Confirmation & Upcoming List */}
        <div className="lg:col-span-5 space-y-6">
          {latestBooked && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 space-y-3 animate-panel-enter">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="w-4 h-4" /> Appointment Confirmed
                </span>
                <span className="font-mono-nums text-sm font-bold text-emerald-900">
                  Token {latestBooked.tokenNumber}
                </span>
              </div>
              <div className="text-lg font-bold text-slate-900">{latestBooked.doctorName}</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>Patient: {latestBooked.patientName} ({latestBooked.collegeId})</div>
                <div>Date: {latestBooked.date} · Booked at {latestBooked.bookedAt}</div>
                <div>Concern: {latestBooked.problem}</div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Booked Tokens ({appointments.length})
              </h2>
              <Ticket className="w-5 h-5 text-teal-700" />
            </div>

            {appointments.length === 0 ? (
              <p className="text-sm text-slate-500 py-4">
                No appointments booked yet. Fill out the form to get your instant OPD token number.
              </p>
            ) : (
              <div className="space-y-3">
                {appointments.map((appt) => (
                  <div
                    key={appt.id}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-bold text-teal-800">
                        <span className="font-mono-nums">{appt.tokenNumber}</span>
                        <span>·</span>
                        <span>{appt.date}</span>
                      </div>
                      <div className="text-sm font-bold text-slate-900">{appt.doctorName}</div>
                      <div className="text-xs text-slate-600">
                        {appt.patientName} · {appt.problem}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onCancelAppointment(appt.id)}
                      title="Cancel appointment"
                      className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
