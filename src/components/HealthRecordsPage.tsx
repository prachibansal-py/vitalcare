import React, { useState } from 'react';
import { FileHeart, Trash2, CheckCircle2 } from 'lucide-react';
import { HealthRecord } from '../types';

interface HealthRecordsPageProps {
  records: HealthRecord[];
  onAddRecord: (record: HealthRecord) => void;
  onDeleteRecord: (id: string) => void;
}

export const HealthRecordsPage: React.FC<HealthRecordsPageProps> = ({
  records,
  onAddRecord,
  onDeleteRecord,
}) => {
  const [bp, setBp] = useState('');
  const [sugar, setSugar] = useState('');
  const [weight, setWeight] = useState('');
  const [allergy, setAllergy] = useState('');
  const [medicine, setMedicine] = useState('');
  const [savedMessage, setSavedMessage] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bp.trim() && !sugar.trim() && !weight.trim() && !allergy.trim() && !medicine.trim()) {
      return;
    }

    onAddRecord({
      id: `rec-${Date.now()}`,
      recordedAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      bp: bp.trim() || 'Not recorded',
      sugar: sugar.trim() || 'Not recorded',
      weight: weight.trim() || 'Not recorded',
      allergy: allergy.trim() || 'None reported',
      medicine: medicine.trim() || 'None',
    });

    setBp('');
    setSugar('');
    setWeight('');
    setAllergy('');
    setMedicine('');
    setSavedMessage(true);
    window.setTimeout(() => setSavedMessage(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-panel-enter">
      <div className="bg-gradient-to-r from-teal-700 via-cyan-800 to-slate-900 rounded-2xl p-6 sm:p-8 text-white">
        <div className="flex items-center gap-2 text-sm font-medium text-teal-200">
          <FileHeart className="w-4 h-4" />
          <span>Personal Clinical Vitals Log</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">Health Records</h1>
        <p className="text-sm text-slate-200 mt-1.5 max-w-2xl">
          Record your blood pressure, blood sugar, body weight, known allergies, and active medicines for easy reference during campus doctor visits.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Clean Vitals & Allergy Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4"
        >
          <h2 className="font-display text-xl font-bold text-slate-900">Add Health Record</h2>

          {savedMessage && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Health record saved to your profile.</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="rec-bp">
              Blood Pressure (BP)
            </label>
            <input
              id="rec-bp"
              type="text"
              placeholder="e.g. 120/80 mmHg"
              value={bp}
              onChange={(e) => setBp(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono-nums focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="rec-sugar">
              Blood Sugar
            </label>
            <input
              id="rec-sugar"
              type="text"
              placeholder="e.g. 95 mg/dL Fasting"
              value={sugar}
              onChange={(e) => setSugar(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono-nums focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="rec-weight">
              Weight
            </label>
            <input
              id="rec-weight"
              type="text"
              placeholder="e.g. 64 kg"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono-nums focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="rec-allergy">
              Allergy
            </label>
            <input
              id="rec-allergy"
              type="text"
              placeholder="e.g. Dust, Penicillin, Peanuts, or None"
              value={allergy}
              onChange={(e) => setAllergy(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="rec-medicine">
              Current Medicine
            </label>
            <input
              id="rec-medicine"
              type="text"
              placeholder="e.g. Vitamin D3 Weekly, Cetirizine SOS"
              value={medicine}
              onChange={(e) => setMedicine(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-6 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            Save Health Record
          </button>
        </form>

        {/* Saved Vitals Table */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <h2 className="font-display text-xl font-bold text-slate-900 mb-4">
            Saved Vitals &amp; Medication History
          </h2>

          {records.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500 border border-dashed border-slate-200 rounded-xl">
              No health records added yet. Use the form on the left to log your BP, Sugar, Weight, Allergies, or Medicines.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500">
                    <th className="py-3 pr-4 font-semibold">Date</th>
                    <th className="py-3 pr-4 font-semibold">BP</th>
                    <th className="py-3 pr-4 font-semibold">Sugar</th>
                    <th className="py-3 pr-4 font-semibold">Weight</th>
                    <th className="py-3 pr-4 font-semibold">Allergy</th>
                    <th className="py-3 pr-4 font-semibold">Medicine</th>
                    <th className="py-3 text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {records.map((rec) => (
                    <tr key={rec.id} className="hover:bg-slate-50/70">
                      <td className="py-3 pr-4 font-mono-nums text-xs text-slate-500 whitespace-nowrap">
                        {rec.recordedAt}
                      </td>
                      <td className="py-3 pr-4 font-mono-nums font-semibold text-slate-900 whitespace-nowrap">
                        {rec.bp}
                      </td>
                      <td className="py-3 pr-4 font-mono-nums text-slate-700 whitespace-nowrap">
                        {rec.sugar}
                      </td>
                      <td className="py-3 pr-4 font-mono-nums text-slate-700 whitespace-nowrap">
                        {rec.weight}
                      </td>
                      <td className="py-3 pr-4 text-slate-700">{rec.allergy}</td>
                      <td className="py-3 pr-4 text-slate-700">{rec.medicine}</td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => onDeleteRecord(rec.id)}
                          aria-label="Delete record"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
