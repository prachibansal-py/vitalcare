import React from 'react';
import {
  ArrowRight,
  CalendarCheck,
  HeartHandshake,
  PhoneCall,
  ShieldAlert,
  Stethoscope,
  MessageSquareHeart,
  FileHeart,
} from 'lucide-react';
import { PageId, PatientProfile } from '../types';
import { CAMPUS_SERVICES, DOCTORS, HOW_IT_WORKS, STUDENT_REVIEWS } from '../data/campusData';

interface HomePageProps {
  onNavigate: (page: PageId, doctorName?: string) => void;
  onOpenAi: (initialPrompt?: string) => void;
  patient: PatientProfile | null;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenAi, patient }) => {
  return (
    <div className="space-y-16 pb-16">
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-teal-700 via-cyan-800 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="text-sm font-medium text-teal-200 tracking-wide">
                VitalCare · Campus Health Companion · Muzaffarnagar
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white headline-balance leading-[1.12]">
                Your Health, Our Priority. Complete Campus Care in One Place.
              </h1>

              <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
                {patient
                  ? `Welcome back, ${patient.name}. Access instant symptom triage, book token appointments with five campus specialists, track daily vitals, or message VitalCare AI in seconds.`
                  : 'Trusted student healthcare built for modern campuses. Check symptoms, book doctor tokens without waiting, manage mental wellness, and get instant VitalCare AI guidance anytime.'}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate(patient ? 'appointment' : 'enroll')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-900 hover:bg-teal-50 font-semibold text-sm transition-colors shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{patient ? 'Book Doctor Appointment' : 'Enroll as Patient'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenAi()}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-600/40 hover:bg-teal-600/60 border border-white/25 text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <MessageSquareHeart className="w-4 h-4" />
                  <span>Ask VitalCare AI</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-72 sm:h-80 lg:h-full min-h-[300px] rounded-2xl overflow-hidden border border-white/20 shadow-lg bg-slate-800">
                <img
                  src="/src/assets/images/hero_campus_health_1797353925071.jpg"
                  alt="VitalCare campus physician consulting with a student in a bright modern clinic"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs font-medium text-teal-200">
                    Campus Medical Wing · Open Daily
                  </p>
                  <p className="text-sm font-semibold mt-0.5">
                    5 Specialist Doctors &amp; Instant 24/7 AI Guidance
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick-Access Module Strip */}
          <div className="mt-10 pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <button
              type="button"
              onClick={() => onNavigate('symptom-checker')}
              className="flex items-center gap-3 p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-left transition-colors cursor-pointer"
            >
              <Stethoscope className="w-5 h-5 text-teal-200 shrink-0" />
              <div>
                <div className="text-sm font-semibold text-white">Symptom Checker</div>
                <div className="text-xs text-slate-300">Body part triage</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('mental-health')}
              className="flex items-center gap-3 p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-left transition-colors cursor-pointer"
            >
              <HeartHandshake className="w-5 h-5 text-teal-200 shrink-0" />
              <div>
                <div className="text-sm font-semibold text-white">Mental Health</div>
                <div className="text-xs text-slate-300">4-4-4 breath &amp; quiz</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('health-records')}
              className="flex items-center gap-3 p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-left transition-colors cursor-pointer"
            >
              <FileHeart className="w-5 h-5 text-teal-200 shrink-0" />
              <div>
                <div className="text-sm font-semibold text-white">Health Records</div>
                <div className="text-xs text-slate-300">BP, Sugar &amp; meds</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('emergency')}
              className="flex items-center gap-3 p-3.5 rounded-xl bg-red-600/85 hover:bg-red-600 border border-red-400/40 text-left transition-colors cursor-pointer"
            >
              <ShieldAlert className="w-5 h-5 text-white shrink-0" />
              <div>
                <div className="text-sm font-semibold text-white">Emergency SOS</div>
                <div className="text-xs text-red-100">108 · 0121-XXXXXX</div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-teal-700">Campus Medical Services</p>
            <h2 className="font-display text-3xl font-bold text-slate-900 mt-1 headline-balance">
              Our Services Designed for Student Wellbeing
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Every essential clinical tool — from urgent SOS support to preventive vitals tracking — unified in one clear campus portal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAMPUS_SERVICES.map((service) => (
            <div
              key={service.number}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="font-mono-nums text-sm font-semibold text-teal-700">
                  {service.number}.
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 mt-2">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {service.description}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => onNavigate(service.targetPage)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-900 cursor-pointer"
                >
                  <span>{service.actionLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Doctors */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-teal-700">Specialist Faculty &amp; Physicians</p>
            <h2 className="font-display text-3xl font-bold text-slate-900 mt-1 headline-balance">
              Meet Our Campus Doctors
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('appointment')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>Book Any Specialist</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {DOCTORS.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="aspect-square bg-slate-100 overflow-hidden relative">
                <img
                  src={doc.image}
                  alt={`${doc.name} — ${doc.specialty}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top scale-115 origin-top"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">{doc.name}</h3>
                  <p className="text-sm font-semibold text-teal-700 mt-0.5">{doc.specialty}</p>
                  <p className="text-xs text-slate-500 mt-2">
                    {doc.qualification} · {doc.experience}
                  </p>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">{doc.bio}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100">
                  <p className="text-xs text-slate-500 mb-3">{doc.availability}</p>
                  <button
                    type="button"
                    onClick={() => onNavigate('appointment', doc.name)}
                    className="w-full py-2 px-3 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Book Token
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white border-y border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-teal-700">Simple Clinical Flow</p>
            <h2 className="font-display text-3xl font-bold text-slate-900 mt-1 headline-balance">
              How VitalCare Works on Campus
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {HOW_IT_WORKS.map((item) => (
              <div key={item.step} className="space-y-2.5">
                <div className="font-mono-nums text-2xl font-bold text-teal-700">{item.step}</div>
                <h3 className="font-display text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-teal-700">Campus Community Feedback</p>
            <h2 className="font-display text-3xl font-bold text-slate-900 mt-1 headline-balance">
              Student Reviews Across Departments
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
            <PhoneCall className="w-4 h-4 text-teal-700" />
            <span>College Clinic - 0121-XXXXXX</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STUDENT_REVIEWS.map((review) => (
            <div
              key={review.name}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between"
            >
              <p className="text-sm text-slate-700 leading-relaxed">“{review.quote}”</p>
              <div className="mt-5 pt-4 border-t border-slate-100">
                <div className="text-sm font-bold text-slate-900">{review.name}</div>
                <div className="text-xs text-slate-500 mt-0.5">{review.program}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
