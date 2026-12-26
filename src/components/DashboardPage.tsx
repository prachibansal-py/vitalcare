import React, { useState } from 'react';
import {
  Droplets,
  Moon,
  Footprints,
  Calculator,
  CalendarClock,
  Lightbulb,
  Plus,
  Minus,
  RefreshCw,
} from 'lucide-react';
import { Appointment, PageId, PatientProfile } from '../types';
import { DAILY_HEALTH_TIPS } from '../data/campusData';

interface DashboardPageProps {
  patient: PatientProfile | null;
  appointments: Appointment[];
  onNavigate: (page: PageId) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  patient,
  appointments,
  onNavigate,
}) => {
  const [waterMl, setWaterMl] = useState<number>(1750);
  const [sleepHours, setSleepHours] = useState<number>(7);
  const [steps, setSteps] = useState<number>(5400);
  const [heightCm, setHeightCm] = useState<string>('170');
  const [weightKg, setWeightKg] = useState<string>('64');
  const [tipIndex, setTipIndex] = useState<number>(0);

  const hMeters = (parseFloat(heightCm) || 0) / 100;
  const wKg = parseFloat(weightKg) || 0;
  const bmi = hMeters > 0 && wKg > 0 ? +(wKg / (hMeters * hMeters)).toFixed(1) : 0;

  let bmiLabel = 'Enter valid values';
  let bmiAdvice = 'Enter your height and weight to calculate Body Mass Index.';
  let bmiColorClass = 'text-slate-600';

  if (bmi > 0) {
    if (bmi < 18.5) {
      bmiLabel = 'Underweight';
      bmiAdvice = 'Include calorie-dense proteins like paneer, nuts, bananas, and dal.';
      bmiColorClass = 'text-amber-700';
    } else if (bmi < 25) {
      bmiLabel = 'Healthy Range';
      bmiAdvice = 'Maintain your balanced meals, hydration, and regular campus walks.';
      bmiColorClass = 'text-emerald-700';
    } else if (bmi < 30) {
      bmiLabel = 'Overweight';
      bmiAdvice = 'Add 30 minutes of brisk walking daily and cut down sugary snacks.';
      bmiColorClass = 'text-amber-700';
    } else {
      bmiLabel = 'Obesity Range';
      bmiAdvice = 'Consult Dr. Anjali Sharma for a sustainable nutrition and fitness plan.';
      bmiColorClass = 'text-red-700';
    }
  }

  // Dynamic Health Score based directly on user's tracked water, sleep, steps, and BMI
  const waterScore = Math.min(25, Math.round((waterMl / 3000) * 25));
  const sleepScore = sleepHours >= 7 && sleepHours <= 9 ? 25 : Math.max(8, Math.round((sleepHours / 8) * 20));
  const stepsScore = Math.min(25, Math.round((steps / 8000) * 25));
  const bmiScore = bmi >= 18.5 && bmi < 25 ? 25 : bmi > 0 ? 16 : 15;
  const healthScore = Math.min(100, waterScore + sleepScore + stepsScore + bmiScore);

  const nextAppointment = appointments[0] || null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-panel-enter">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-700 via-cyan-800 to-slate-900 rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="text-sm font-medium text-teal-200">
            {patient ? `${patient.name} · ID: ${patient.collegeId}` : 'Campus Student Wellness Overview'}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">
            Personal Health Dashboard
          </h1>
          <p className="text-sm text-slate-200 mt-1.5">
            Track daily hydration, sleep, movement, BMI, and upcoming campus consultations in one view.
          </p>
        </div>

        <div className="bg-white/10 border border-white/20 rounded-xl px-6 py-4 flex items-center gap-5 shrink-0">
          <div>
            <div className="text-xs font-medium text-teal-200">Computed Health Score</div>
            <div className="font-mono-nums text-3xl font-bold text-white mt-0.5">
              {healthScore} <span className="text-base font-normal text-slate-300">/ 100</span>
            </div>
          </div>
          <div className="text-xs text-slate-200 border-l border-white/20 pl-4 space-y-1">
            <div>Water: {waterScore}/25</div>
            <div>Sleep: {sleepScore}/25</div>
            <div>Steps: {stepsScore}/25</div>
          </div>
        </div>
      </div>

      {/* 3 Primary Activity Trackers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Water Intake */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-600">Water Intake</span>
              <Droplets className="w-5 h-5 text-teal-700" />
            </div>
            <div className="font-mono-nums text-3xl font-bold text-slate-900 mt-3">
              {waterMl} ml
            </div>
            <div className="text-xs text-slate-500 mt-1">Daily goal: 3,000 ml ({Math.round(waterMl / 250)} glasses)</div>
            <div className="w-full h-2 rounded-full bg-slate-100 mt-4 overflow-hidden">
              <div
                className="h-full bg-teal-600 transition-all"
                style={{ width: `${Math.min(100, (waterMl / 3000) * 100)}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-3 mt-5">
            <button
              type="button"
              onClick={() => setWaterMl((w) => Math.max(0, w - 250))}
              className="flex-1 py-2 px-3 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" /> 250ml
            </button>
            <button
              type="button"
              onClick={() => setWaterMl((w) => Math.min(5000, w + 250))}
              className="flex-1 py-2 px-3 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> 250ml
            </button>
          </div>
        </div>

        {/* Sleep Tracker */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-600">Sleep Duration</span>
              <Moon className="w-5 h-5 text-cyan-700" />
            </div>
            <div className="font-mono-nums text-3xl font-bold text-slate-900 mt-3">
              {sleepHours} hrs
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Recommended: 7–8 hours ·{' '}
              <span className={sleepHours >= 7 ? 'text-emerald-700 font-semibold' : 'text-amber-700 font-semibold'}>
                {sleepHours >= 7 ? 'Restful Target Met' : 'Below Target'}
              </span>
            </div>
            <input
              type="range"
              min={3}
              max={11}
              step={0.5}
              value={sleepHours}
              onChange={(e) => setSleepHours(parseFloat(e.target.value))}
              aria-label="Adjust sleep hours"
              className="w-full mt-4 accent-teal-700 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 mt-2">
            <span>3 hrs</span>
            <span>7.5 hrs optimal</span>
            <span>11 hrs</span>
          </div>
        </div>

        {/* Steps Counter */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-600">Campus Steps</span>
              <Footprints className="w-5 h-5 text-teal-700" />
            </div>
            <div className="font-mono-nums text-3xl font-bold text-slate-900 mt-3">
              {steps.toLocaleString()}
            </div>
            <div className="text-xs text-slate-500 mt-1">Daily goal: 8,000 steps</div>
            <div className="w-full h-2 rounded-full bg-slate-100 mt-4 overflow-hidden">
              <div
                className="h-full bg-cyan-700 transition-all"
                style={{ width: `${Math.min(100, (steps / 8000) * 100)}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-3 mt-5">
            <button
              type="button"
              onClick={() => setSteps((s) => Math.max(0, s - 500))}
              className="flex-1 py-2 px-3 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
            >
              -500 steps
            </button>
            <button
              type="button"
              onClick={() => setSteps((s) => s + 1000)}
              className="flex-1 py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
            >
              +1,000 steps
            </button>
          </div>
        </div>
      </div>

      {/* BMI Calculator + Upcoming Appointment & Daily Health Tip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* BMI Calculator */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">BMI Calculator</h2>
              <p className="text-xs text-slate-500">Body Mass Index instant assessment</p>
            </div>
            <Calculator className="w-5 h-5 text-teal-700" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="bmi-height">
                Height (cm)
              </label>
              <input
                id="bmi-height"
                type="number"
                min={90}
                max={240}
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono-nums focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="bmi-weight">
                Weight (kg)
              </label>
              <input
                id="bmi-weight"
                type="number"
                min={25}
                max={220}
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono-nums focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
          </div>

          <div className="mt-5 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs text-slate-500">Your BMI Score</div>
              <div className="font-mono-nums text-2xl font-bold text-slate-900 mt-0.5">
                {bmi > 0 ? bmi : '—'}
              </div>
              <div className={`text-sm font-semibold mt-0.5 ${bmiColorClass}`}>{bmiLabel}</div>
            </div>
            <p className="text-xs text-slate-600 sm:max-w-xs leading-relaxed">{bmiAdvice}</p>
          </div>
        </div>

        {/* Right Stack: Upcoming Appointment + Daily Tip */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-lg font-bold text-slate-900">Upcoming Appointment</h2>
              <CalendarClock className="w-5 h-5 text-teal-700" />
            </div>

            {nextAppointment ? (
              <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-teal-800">
                    Token {nextAppointment.tokenNumber} · {nextAppointment.date}
                  </div>
                  <div className="text-base font-bold text-slate-900 mt-1">
                    {nextAppointment.doctorName}
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">
                    {nextAppointment.doctorSpecialty} · Concern: {nextAppointment.problem}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('appointment')}
                  className="px-4 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Slip
                </button>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-800">No upcoming clinic token booked</div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Reserve an instant campus OPD slot with any specialist.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('appointment')}
                  className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Book Now
                </button>
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-amber-600" />
                <h2 className="font-display text-lg font-bold text-slate-900">Daily Health Tip</h2>
              </div>
              <button
                type="button"
                onClick={() => setTipIndex((i) => (i + 1) % DAILY_HEALTH_TIPS.length)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-900 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Next Tip
              </button>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {DAILY_HEALTH_TIPS[tipIndex]}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
