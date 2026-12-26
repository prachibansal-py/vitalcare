import React from 'react';
import { HeartPulse, Download } from 'lucide-react';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const navTo = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5 text-white">
              <span className="w-8 h-8 rounded-lg bg-teal-700 flex items-center justify-center">
                <HeartPulse className="w-4 h-4 text-teal-100" />
              </span>
              <span className="font-display text-xl font-bold">VitalCare</span>
            </div>
            <p className="text-sm font-semibold text-teal-300">Your Health, Our Priority</p>
            <p className="text-xs text-slate-400">
              Campus Health Companion · VitalCare, College Campus, Muzaffarnagar, Uttar Pradesh
            </p>
            <div className="text-xs text-slate-400 space-y-1 pt-1">
              <div>
                Phone:{' '}
                <span className="text-slate-200 font-mono-nums">
                  College Clinic - 0121-XXXXXX
                </span>
              </div>
              <div>
                Email:{' '}
                <a
                  href="mailto:vitalcare.campus@gmail.com"
                  className="text-slate-200 hover:text-teal-300"
                >
                  vitalcare.campus@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 grid grid-cols-2 gap-4 text-xs">
            <div className="space-y-2.5">
              <div className="font-display font-bold text-white text-sm">Care Modules</div>
              <ul className="space-y-2">
                <li>
                  <button type="button" onClick={() => navTo('home')} className="hover:text-teal-300 cursor-pointer">
                    Home
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navTo('dashboard')} className="hover:text-teal-300 cursor-pointer">
                    Dashboard
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navTo('symptom-checker')} className="hover:text-teal-300 cursor-pointer">
                    Symptom Checker
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navTo('appointment')} className="hover:text-teal-300 cursor-pointer">
                    Appointments
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navTo('enroll')} className="hover:text-teal-300 cursor-pointer">
                    Patient Enroll
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <div className="font-display font-bold text-white text-sm">Support</div>
              <ul className="space-y-2">
                <li>
                  <button type="button" onClick={() => navTo('mental-health')} className="hover:text-teal-300 cursor-pointer">
                    Mental Health
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navTo('health-records')} className="hover:text-teal-300 cursor-pointer">
                    Health Records
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navTo('emergency')} className="text-red-300 hover:text-red-200 cursor-pointer">
                    Emergency SOS
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navTo('contact')} className="hover:text-teal-300 cursor-pointer">
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="font-display font-bold text-white text-sm">Project Export Package</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Download the standalone Netlify HTML build or Python Flask source code for submission.
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="/vitalcare-netlify.html"
                download="vitalcare-netlify.html"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-teal-200 border border-slate-700 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Netlify HTML</span>
              </a>
              <a
                href="/app.py"
                download="app.py"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-teal-200 border border-slate-700 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Flask app.py</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>© {new Date().getFullYear()} VitalCare · Your Health, Our Priority. All rights reserved.</div>
          <div>Ambulance 108 · Women Helpline 1091 · College Clinic - 0121-XXXXXX</div>
        </div>
      </div>
    </footer>
  );
};
