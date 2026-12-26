import React, { useState } from 'react';
import { UserPlus, MessageSquareHeart, CalendarCheck, LogOut, CheckCircle2 } from 'lucide-react';
import { PageId, PatientProfile } from '../types';

interface EnrollPageProps {
  patient: PatientProfile | null;
  onEnroll: (profile: PatientProfile) => void;
  onLogout: () => void;
  onNavigate: (page: PageId) => void;
  onOpenAi: (initialPrompt?: string) => void;
}

export const EnrollPage: React.FC<EnrollPageProps> = ({
  patient,
  onEnroll,
  onLogout,
  onNavigate,
  onOpenAi,
}) => {
  const [name, setName] = useState(patient?.name || '');
  const [age, setAge] = useState(patient?.age || '');
  const [phone, setPhone] = useState(patient?.phone || '');
  const [collegeId, setCollegeId] = useState(patient?.collegeId || '');
  const [gender, setGender] = useState<PatientProfile['gender']>(patient?.gender || 'Female');
  const [problem, setProblem] = useState(patient?.problem || '');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !age.trim() || !phone.trim() || !collegeId.trim() || !problem.trim()) {
      setError('Please fill in all fields to complete your patient enrollment.');
      return;
    }

    if (!/^\d{10}$/.test(phone.replace(/\D/g, ''))) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    const profile: PatientProfile = {
      name: name.trim(),
      age: age.trim(),
      phone: phone.trim(),
      collegeId: collegeId.trim().toUpperCase(),
      gender,
      problem: problem.trim(),
      enrolledAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    onEnroll(profile);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-panel-enter">
      <div className="bg-gradient-to-r from-teal-700 via-cyan-800 to-slate-900 rounded-2xl p-6 sm:p-8 text-white">
        <div className="flex items-center gap-2 text-sm font-medium text-teal-200">
          <UserPlus className="w-4 h-4" />
          <span>Campus Patient Registration</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">
          {patient ? `Welcome, ${patient.name}` : 'Patient Enroll / Login'}
        </h1>
        <p className="text-sm text-slate-200 mt-1.5 max-w-2xl">
          Enroll once with your campus details to personalize your appointments, dashboard, and instant VitalCare AI consultations.
        </p>
      </div>

      {patient ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-teal-700 text-white font-display font-bold text-xl flex items-center justify-center shrink-0">
                {patient.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" /> Enrolled Campus Patient
                </div>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Welcome, {patient.name}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer self-start sm:self-auto"
            >
              <LogOut className="w-3.5 h-3.5" /> Switch / Log Out
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">College ID</div>
              <div className="font-mono-nums font-bold text-slate-900 mt-1">{patient.collegeId}</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">Age &amp; Gender</div>
              <div className="font-semibold text-slate-900 mt-1">
                {patient.age} yrs · {patient.gender}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">Phone</div>
              <div className="font-mono-nums font-semibold text-slate-900 mt-1">{patient.phone}</div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200">
            <div className="text-xs font-semibold text-teal-800">Primary Health Concern</div>
            <p className="text-sm font-medium text-slate-900 mt-1">{patient.problem}</p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenAi(patient.problem)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <MessageSquareHeart className="w-4 h-4" />
              <span>Chat with VitalCare AI Now</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('appointment')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book Doctor Token</span>
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5"
        >
          <h2 className="font-display text-xl font-bold text-slate-900">
            Student &amp; Patient Enrollment Form
          </h2>

          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-medium">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="enr-name">
                Full Name
              </label>
              <input
                id="enr-name"
                type="text"
                placeholder="e.g. Prachi Bansal"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="enr-age">
                Age
              </label>
              <input
                id="enr-age"
                type="number"
                min={14}
                max={90}
                placeholder="e.g. 20"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono-nums focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="enr-phone">
                Phone Number
              </label>
              <input
                id="enr-phone"
                type="tel"
                placeholder="10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono-nums focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="enr-id">
                College ID
              </label>
              <input
                id="enr-id"
                type="text"
                placeholder="e.g. MUZ-2026-114"
                value={collegeId}
                onChange={(e) => setCollegeId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="enr-gender">
              Gender
            </label>
            <select
              id="enr-gender"
              value={gender}
              onChange={(e) => setGender(e.target.value as PatientProfile['gender'])}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
            >
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="enr-problem">
              Health Problem / Goal
            </label>
            <textarea
              id="enr-problem"
              rows={3}
              placeholder="e.g. Fever, stress, sleep routine, or routine campus checkup"
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-6 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            Complete Enrollment &amp; Open Care Profile
          </button>
        </form>
      )}
    </div>
  );
};
