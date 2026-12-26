import React, { useState, useEffect } from 'react';
import { HeartHandshake, Wind, Sparkles, UserCheck, Play, Pause, RotateCcw } from 'lucide-react';
import { MOTIVATION_QUOTES, STRESS_QUIZ_QUESTIONS } from '../data/campusData';
import { MoodEntry, PageId } from '../types';

interface MentalHealthPageProps {
  onNavigate: (page: PageId, doctorName?: string) => void;
}

const MOOD_ADVICE: Record<MoodEntry['mood'], string> = {
  Calm: 'You are in a balanced state. Keep your sleep schedule steady and take short stretch breaks between lectures.',
  Okay: 'Steady day. Hydrate well and step outside for 10 minutes of daylight to maintain mental clarity.',
  Stressed: 'Pause for one 4-4-4 breathing cycle and write down just the single most urgent task for today.',
  Anxious: 'Place both feet flat on the floor, drop your shoulders, and start the 4-4-4 box breathing timer below.',
  Overwhelmed: 'You do not need to carry everything alone. Try 4-4-4 breathing now and book a confidential chat with Dr. Rohan Verma.',
};

export const MentalHealthPage: React.FC<MentalHealthPageProps> = ({ onNavigate }) => {
  const [selectedMood, setSelectedMood] = useState<MoodEntry['mood'] | null>(null);
  const [moodLog, setMoodLog] = useState<MoodEntry[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<number[]>(Array(STRESS_QUIZ_QUESTIONS.length).fill(1));
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // 4-4-4 Box Breathing state (Inhale 4s, Hold 4s, Exhale 4s)
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathTick, setBreathTick] = useState(0); // 0..11 seconds cycle

  const [quoteIdx, setQuoteIdx] = useState(0);
  const [counsellorSent, setCounsellorSent] = useState(false);
  const [counsellorNote, setCounsellorNote] = useState('');

  useEffect(() => {
    if (!breathingActive) return;
    const timer = window.setInterval(() => {
      setBreathTick((prev) => (prev + 1) % 12);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [breathingActive]);

  const phaseIndex = Math.floor(breathTick / 4); // 0: Inhale, 1: Hold, 2: Exhale
  const phaseNames = ['Inhale Slowly', 'Hold Gently', 'Exhale Fully'];
  const phaseSecondsLeft = 4 - (breathTick % 4);
  const scaleClass =
    !breathingActive
      ? 'scale-100'
      : phaseIndex === 0
      ? 'scale-115'
      : phaseIndex === 1
      ? 'scale-115'
      : 'scale-95';

  const handleMoodPick = (mood: MoodEntry['mood']) => {
    setSelectedMood(mood);
    setMoodLog((prev) => [
      {
        id: `m-${Date.now()}`,
        mood,
        note: MOOD_ADVICE[mood],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
      ...prev.slice(0, 3),
    ]);
  };

  const totalScore = quizAnswers.reduce((acc, v) => acc + v, 0);
  const maxScore = STRESS_QUIZ_QUESTIONS.length * 3;
  const stressLevel =
    totalScore <= 6 ? 'Low Stress' : totalScore <= 11 ? 'Moderate Stress' : 'High Stress — Support Recommended';

  const handleCounsellorRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setCounsellorSent(true);
    setCounsellorNote('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-panel-enter">
      <div className="bg-gradient-to-r from-teal-700 via-cyan-800 to-slate-900 rounded-2xl p-6 sm:p-8 text-white">
        <div className="flex items-center gap-2 text-sm font-medium text-teal-200">
          <HeartHandshake className="w-4 h-4" />
          <span>Confidential Campus Wellness Center</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">
          Mental Health &amp; Stress Care
        </h1>
        <p className="text-sm text-slate-200 mt-1.5 max-w-2xl">
          Check your daily mood, assess exam stress, practice 4-4-4 guided breathing, or connect privately with campus counsellor Dr. Rohan Verma.
        </p>
      </div>

      {/* Mood Check + 4-4-4 Breathing Exercise */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Mood Check */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">Daily Mood Check</h2>
            <p className="text-xs text-slate-500 mt-0.5">Select how you feel right now for immediate grounding support</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {(['Calm', 'Okay', 'Stressed', 'Anxious', 'Overwhelmed'] as MoodEntry['mood'][]).map(
              (mood) => (
                <button
                  key={mood}
                  type="button"
                  onClick={() => handleMoodPick(mood)}
                  className={`py-2.5 px-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                    selectedMood === mood
                      ? 'bg-teal-700 border-teal-700 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-teal-50'
                  }`}
                >
                  {mood}
                </button>
              )
            )}
          </div>

          {selectedMood && (
            <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-sm text-teal-950">
              <div className="font-bold">Guidance for {selectedMood}:</div>
              <p className="mt-1 text-slate-700">{MOOD_ADVICE[selectedMood]}</p>
            </div>
          )}

          {moodLog.length > 0 && (
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <div className="text-xs font-semibold text-slate-500">Recent Check-ins</div>
              {moodLog.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between text-xs text-slate-600">
                  <span className="font-semibold text-slate-800">{entry.mood}</span>
                  <span className="font-mono-nums text-slate-400">{entry.timestamp}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 4-4-4 Breathing Exercise */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between items-center text-center space-y-5">
          <div className="w-full flex items-center justify-between text-left">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">Breathing Exercise 4-4-4</h2>
              <p className="text-xs text-slate-500 mt-0.5">4s Inhale · 4s Hold · 4s Exhale</p>
            </div>
            <Wind className="w-5 h-5 text-teal-700" />
          </div>

          <div className="py-4 flex flex-col items-center justify-center">
            <div
              className={`w-40 h-40 rounded-full bg-gradient-to-br from-teal-600 to-slate-900 text-white flex flex-col items-center justify-center shadow-md transition-transform duration-700 ${scaleClass}`}
            >
              <div className="text-xs font-medium text-teal-200">
                {breathingActive ? phaseNames[phaseIndex] : 'Ready'}
              </div>
              <div className="font-mono-nums text-4xl font-bold mt-1">
                {breathingActive ? `${phaseSecondsLeft}s` : '4-4-4'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full">
            <button
              type="button"
              onClick={() => setBreathingActive((a) => !a)}
              className="flex-1 py-2.5 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {breathingActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{breathingActive ? 'Pause' : 'Start 4-4-4'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setBreathingActive(false);
                setBreathTick(0);
              }}
              className="py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stress Quiz + Motivation & Talk to Counsellor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Stress Quiz */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">Campus Stress Quiz</h2>
            <p className="text-xs text-slate-500 mt-0.5">Rate each statement over the last 7 days</p>
          </div>

          <div className="space-y-4">
            {STRESS_QUIZ_QUESTIONS.map((q, idx) => (
              <div key={idx} className="pb-4 border-b border-slate-100 last:border-none">
                <p className="text-sm font-medium text-slate-800 mb-2">
                  {idx + 1}. {q}
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: 'Never (0)', val: 0 },
                    { label: 'Sometimes (1)', val: 1 },
                    { label: 'Often (2)', val: 2 },
                    { label: 'Nearly Always (3)', val: 3 },
                  ].map((opt) => (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => {
                        const next = [...quizAnswers];
                        next[idx] = opt.val;
                        setQuizAnswers(next);
                        setQuizSubmitted(false);
                      }}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                        quizAnswers[idx] === opt.val
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={() => setQuizSubmitted(true)}
              className="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold cursor-pointer"
            >
              Calculate Stress Result
            </button>

            {quizSubmitted && (
              <div className="text-sm font-semibold text-slate-900">
                Score: <span className="font-mono-nums">{totalScore}/{maxScore}</span> ·{' '}
                <span className="text-teal-800">{stressLevel}</span>
              </div>
            )}
          </div>
        </div>

        {/* Motivation + Talk to Counsellor */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-teal-700" />
                <h2 className="font-display text-lg font-bold text-slate-900">Daily Motivation</h2>
              </div>
              <button
                type="button"
                onClick={() => setQuoteIdx((i) => (i + 1) % MOTIVATION_QUOTES.length)}
                className="text-xs font-semibold text-teal-700 hover:text-teal-900 cursor-pointer"
              >
                Next Reflection
              </button>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              “{MOTIVATION_QUOTES[quoteIdx].quote}”
            </p>
            <p className="text-xs font-semibold text-slate-500">
              — {MOTIVATION_QUOTES[quoteIdx].author}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-teal-700" />
              <h2 className="font-display text-lg font-bold text-slate-900">Talk to Counsellor</h2>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Dr. Rohan Verma (Mental Health Specialist) · Wellness Suite Room 204 · Mon–Fri 10:00 AM – 6:00 PM
            </p>

            {counsellorSent ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-2">
                <div className="font-bold">Confidential callback request received.</div>
                <p>Dr. Rohan Verma’s desk will reach out with a private slot, or you can reserve an immediate token.</p>
                <button
                  type="button"
                  onClick={() => setCounsellorSent(false)}
                  className="font-semibold underline cursor-pointer"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleCounsellorRequest} className="space-y-3">
                <textarea
                  rows={2}
                  required
                  placeholder="Share what is on your mind (100% confidential)..."
                  value={counsellorNote}
                  onChange={(e) => setCounsellorNote(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
                  >
                    Request Private Callback
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('appointment', 'Dr. Rohan Verma')}
                    className="py-2.5 px-4 rounded-xl border border-teal-700 text-teal-800 hover:bg-teal-50 text-xs font-semibold cursor-pointer"
                  >
                    Book Slot
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
