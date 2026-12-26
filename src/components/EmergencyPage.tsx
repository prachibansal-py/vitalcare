import React, { useState } from 'react';
import { ShieldAlert, PhoneCall, Ambulance, Building2, CheckCircle2, HeartHandshake } from 'lucide-react';
import { PatientProfile } from '../types';

interface EmergencyPageProps {
  patient: PatientProfile | null;
}

export const EmergencyPage: React.FC<EmergencyPageProps> = ({ patient }) => {
  const [sosTriggered, setSosTriggered] = useState(false);
  const [sosTime, setSosTime] = useState('');

  const handleSos = () => {
    setSosTriggered(true);
    setSosTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-panel-enter">
      {/* Urgent Banner */}
      <div className="bg-gradient-to-r from-red-700 via-red-800 to-slate-900 rounded-2xl p-6 sm:p-8 text-white">
        <div className="flex items-center gap-2 text-sm font-medium text-red-200">
          <ShieldAlert className="w-4 h-4" />
          <span>24/7 Campus Emergency Response</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">
          Emergency SOS &amp; Helplines
        </h1>
        <p className="text-sm text-red-100 mt-1.5 max-w-2xl">
          In case of severe injury, chest pain, fainting, breathing crisis, or urgent campus safety issue, trigger SOS or tap any helpline below to call immediately.
        </p>
      </div>

      {/* Big Red SOS Button Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-xs text-center space-y-6">
        <div className="max-w-xl mx-auto space-y-2">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Immediate Campus Medical Alert
          </h2>
          <p className="text-sm text-slate-600">
            Pressing SOS alerts the VitalCare Campus Medical Wing desk and prepares rapid dispatch details.
          </p>
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleSos}
            className="w-48 h-48 rounded-full bg-red-600 hover:bg-red-700 active:scale-95 text-white font-display font-extrabold text-3xl tracking-wide shadow-xl border-8 border-red-100 transition-transform flex flex-col items-center justify-center gap-1 cursor-pointer"
          >
            <ShieldAlert className="w-10 h-10" />
            <span>SOS</span>
            <span className="text-xs font-semibold tracking-normal text-red-100">
              Tap for Help
            </span>
          </button>
        </div>

        {sosTriggered && (
          <div className="max-w-2xl mx-auto p-5 rounded-2xl bg-red-50 border border-red-200 text-left space-y-2 animate-panel-enter">
            <div className="flex items-center gap-2 text-sm font-bold text-red-800">
              <CheckCircle2 className="w-5 h-5 text-red-600" />
              <span>Emergency SOS Dispatch Prepared at {sosTime}</span>
            </div>
            <p className="text-xs text-red-900 leading-relaxed">
              Campus Clinic Desk (<span className="font-mono-nums font-bold">College Clinic - 0121-XXXXXX</span>) alert ready
              {patient ? ` for ${patient.name} (ID: ${patient.collegeId}, Phone: ${patient.phone})` : ''}.
              Location: VitalCare, College Campus, Muzaffarnagar, Uttar Pradesh. Please tap Ambulance 108 or contact the Campus Clinic Desk immediately.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 text-white text-xs font-bold">
                <PhoneCall className="w-3.5 h-3.5" /> College Clinic - 0121-XXXXXX
              </div>
              <a
                href="tel:108"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
              >
                <Ambulance className="w-3.5 h-3.5" /> Call Ambulance: 108
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Essential Emergency Contacts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <a
          href="tel:108"
          className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:border-red-300 transition-colors block"
        >
          <Ambulance className="w-6 h-6 text-red-600" />
          <div className="text-xs font-semibold text-slate-500 mt-3">National Ambulance</div>
          <div className="font-mono-nums text-2xl font-bold text-slate-900 mt-1">108</div>
          <div className="text-xs text-red-700 font-semibold mt-3">Tap to Call 24/7 →</div>
        </a>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <PhoneCall className="w-6 h-6 text-teal-700" />
          <div className="text-xs font-semibold text-slate-500 mt-3">Phone</div>
          <div className="font-mono-nums text-lg font-bold text-slate-900 mt-1">
            College Clinic - 0121-XXXXXX
          </div>
          <div className="text-xs text-teal-700 font-semibold mt-3">Direct Doctor Desk</div>
        </div>

        <a
          href="tel:1091"
          className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:border-cyan-400 transition-colors block"
        >
          <HeartHandshake className="w-6 h-6 text-cyan-700" />
          <div className="text-xs font-semibold text-slate-500 mt-3">Women Helpline</div>
          <div className="font-mono-nums text-2xl font-bold text-slate-900 mt-1">1091</div>
          <div className="text-xs text-cyan-800 font-semibold mt-3">24/7 Safety Support →</div>
        </a>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <Building2 className="w-6 h-6 text-slate-800" />
          <div className="text-xs font-semibold text-slate-500 mt-3">Nearest Hospital</div>
          <div className="text-base font-bold text-slate-900 mt-1">
            District Hospital, Muzaffarnagar
          </div>
          <div className="text-xs text-slate-600 mt-1.5 leading-relaxed">
            24x7 Trauma &amp; Emergency Ward · ~12 mins from College Campus Main Gate.
          </div>
        </div>
      </div>
    </div>
  );
};
