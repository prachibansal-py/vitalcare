import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  MessageSquareHeart,
  CalendarCheck,
  Stethoscope,
} from 'lucide-react';
import { SYMPTOM_CATEGORIES, SymptomOption } from '../data/campusData';
import { PageId } from '../types';

interface SymptomCheckerPageProps {
  onNavigate: (page: PageId, doctorName?: string) => void;
  onOpenAi: (initialPrompt?: string) => void;
}

export const SymptomCheckerPage: React.FC<SymptomCheckerPageProps> = ({
  onNavigate,
  onOpenAi,
}) => {
  const [selectedPartId, setSelectedPartId] = useState<string>(SYMPTOM_CATEGORIES[0].id);
  const currentCategory =
    SYMPTOM_CATEGORIES.find((cat) => cat.id === selectedPartId) || SYMPTOM_CATEGORIES[0];
  const [selectedSymptom, setSelectedSymptom] = useState<SymptomOption>(
    currentCategory.symptoms[0]
  );

  const handleSelectCategory = (id: string) => {
    setSelectedPartId(id);
    const cat = SYMPTOM_CATEGORIES.find((c) => c.id === id);
    if (cat && cat.symptoms.length > 0) {
      setSelectedSymptom(cat.symptoms[0]);
    }
  };

  const renderUrgencyBanner = (urgency: SymptomOption['urgency']) => {
    if (urgency === 'Urgent / Emergency') {
      return (
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs font-bold">
          <AlertTriangle className="w-4 h-4 text-red-600" />
          <span>Urgency: Urgent / Emergency Care</span>
        </div>
      );
    }
    if (urgency === 'See Campus Doctor Today') {
      return (
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold">
          <Clock className="w-4 h-4 text-amber-600" />
          <span>Urgency: See Campus Doctor Today</span>
        </div>
      );
    }
    return (
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
        <span>Urgency: Routine Self-Care</span>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-panel-enter">
      <div className="bg-gradient-to-r from-teal-700 via-cyan-800 to-slate-900 rounded-2xl p-6 sm:p-8 text-white">
        <div className="flex items-center gap-2 text-sm font-medium text-teal-200">
          <Stethoscope className="w-4 h-4" />
          <span>Clinical Triage Assistant</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">Symptom Checker</h1>
        <p className="text-sm text-slate-200 mt-1.5 max-w-2xl">
          Select the affected body area and your primary symptom to review probable cause, immediate care advice, and clinical urgency.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Step 1 & Step 2 Selection Column */}
        <div className="lg:col-span-5 space-y-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <div>
            <label
              htmlFor="body-part-select"
              className="block text-sm font-bold text-slate-900 mb-2"
            >
              1. Select Body Part
            </label>
            <select
              id="body-part-select"
              value={selectedPartId}
              onChange={(e) => handleSelectCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-teal-600"
            >
              {SYMPTOM_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="text-sm font-bold text-slate-900 mb-3">
              2. Select Primary Symptom ({currentCategory.name})
            </p>
            <div className="space-y-2.5">
              {currentCategory.symptoms.map((sym) => {
                const isSelected = selectedSymptom.id === sym.id;
                return (
                  <button
                    key={sym.id}
                    type="button"
                    onClick={() => setSelectedSymptom(sym)}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-teal-50 border-teal-600 text-teal-950 font-semibold'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {sym.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Assessment Result Panel */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div>
              <div className="text-xs font-semibold text-teal-700">Assessment Result</div>
              <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
                {selectedSymptom.result}
              </h2>
            </div>
            {renderUrgencyBanner(selectedSymptom.urgency)}
          </div>

          <div className="space-y-5">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Likely Cause</h3>
              <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                {selectedSymptom.cause}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">Recommended Advice</h3>
              <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                {selectedSymptom.advice}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs text-slate-500">Recommended Campus Specialist</div>
                <div className="text-sm font-bold text-slate-900">
                  {selectedSymptom.recommendedDoctor}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenAi(selectedSymptom.result)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-teal-700 text-teal-800 hover:bg-teal-50 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <MessageSquareHeart className="w-4 h-4" />
                  <span>Ask VitalCare AI</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('appointment', selectedSymptom.recommendedDoctor)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Book Doctor Token</span>
                </button>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
            Note: This triage guide is informational support. For severe, worsening, or emergency symptoms, visit the Campus Clinic or trigger Emergency SOS immediately.
          </p>
        </div>
      </div>
    </div>
  );
};
