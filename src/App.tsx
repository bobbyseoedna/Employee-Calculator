/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  Info, 
  ChevronRight, 
  Scale, 
  Clock, 
  DollarSign, 
  ArrowRight,
  ShieldCheck,
  Gavel,
  AlertTriangle,
  FileText
} from 'lucide-react';
import { motion } from 'motion/react';

// --- Types ---

interface CalculationResult {
  regularHours: number;
  overtimeHours: number;
  doubleTimeHours: number;
  regularPay: number;
  overtimePay: number;
  doubleTimePay: number;
  totalPay: number;
  totalHours: number;
}

// --- Constants ---

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// Brand Colors based on website: Red, Black, White
const BRAND_COLORS = {
  primary: '#e11d48', // Vibrant Red
  secondary: '#000000', // Black
  bg: '#ffffff',
  slate: '#f8fafc',
  text: '#000000',
  muted: '#64748b'
};

// --- Helper Functions ---

const calculateCaliforniaOvertime = (hourlyRate: number, weeklyHours: number[]): CalculationResult => {
  let totalRegularHours = 0;
  let totalOvertimeHours = 0;
  let totalDoubleTimeHours = 0;
  
  let workweekTotalHours = 0;

  weeklyHours.forEach((hours, index) => {
    let dailyReg = 0;
    let dailyOT = 0;
    let dailyDT = 0;

    // 7th Consecutive Day Rule
    // If worked all 7 days, the first 8 hours on the 7th day are 1.5x, and anything over 8 is 2x.
    if (index === 6 && weeklyHours.every(h => h > 0)) {
      if (hours > 8) {
        dailyOT = 8;
        dailyDT = hours - 8;
      } else {
        dailyOT = hours;
      }
    } else {
      // Standard Daily Rules
      if (hours > 12) {
        dailyReg = 8;
        dailyOT = 4;
        dailyDT = hours - 12;
      } else if (hours > 8) {
        dailyReg = 8;
        dailyOT = hours - 8;
      } else {
        dailyReg = hours;
      }
    }

    totalRegularHours += dailyReg;
    totalOvertimeHours += dailyOT;
    totalDoubleTimeHours += dailyDT;
    workweekTotalHours += hours;
  });

  // Weekly Overtime Rule: Over 40 hours in a workweek
  // Daily overtime already counts towards the 40 limit for regular hours.
  if (totalRegularHours > 40) {
    const extra = totalRegularHours - 40;
    totalOvertimeHours += extra;
    totalRegularHours = 40;
  }

  const regularPay = totalRegularHours * hourlyRate;
  const overtimePay = totalOvertimeHours * hourlyRate * 1.5;
  const doubleTimePay = totalDoubleTimeHours * hourlyRate * 2;

  return {
    regularHours: totalRegularHours,
    overtimeHours: totalOvertimeHours,
    doubleTimeHours: totalDoubleTimeHours,
    regularPay,
    overtimePay,
    doubleTimePay,
    totalPay: regularPay + overtimePay + doubleTimePay,
    totalHours: workweekTotalHours
  };
};

// --- Components ---

const Logo = () => (
  <div className="flex flex-col items-center md:items-start">
    <div className="flex flex-col items-center mb-1">
       <span className="text-[9px] font-bold text-black uppercase tracking-[0.3em] leading-none mb-1">Justice For All</span>
       <div className="flex gap-1 items-end">
          <div className="w-1.5 h-3 bg-red-600 rounded-t-full"></div>
          <div className="w-1.5 h-4 bg-red-600 rounded-t-full"></div>
          <div className="w-1.5 h-5 bg-red-600 rounded-t-full"></div>
          <div className="w-1.5 h-4 bg-red-600 rounded-t-full"></div>
          <div className="w-1.5 h-3 bg-red-600 rounded-t-full"></div>
       </div>
    </div>
    <div className="bg-red-600 px-3 py-1 rounded-sm">
      <h1 className="text-white font-black text-lg tracking-tight leading-none" style={{ fontFamily: 'serif' }}>
        EMPLOYEE LAW GROUP
      </h1>
    </div>
  </div>
);

export default function App() {
  const [hourlyRate, setHourlyRate] = useState<number>(25);
  const [weeklyHours, setWeeklyHours] = useState<number[]>(new Array(7).fill(8));

  const results = useMemo(() => calculateCaliforniaOvertime(hourlyRate, weeklyHours), [hourlyRate, weeklyHours]);

  const handleHourChange = (index: number, value: string) => {
    const newHours = [...weeklyHours];
    newHours[index] = Math.max(0, parseFloat(value) || 0);
    setWeeklyHours(newHours);
  };

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-red-100">
      {/* Header */}
      <header className="bg-white border-b-4 border-black sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <Logo />
          <div className="flex items-center gap-8 text-sm font-bold uppercase tracking-wider">
            <a href="#" className="hover:text-red-600 transition-colors">Practice Areas</a>
            <a href="#" className="hover:text-red-600 transition-colors">Attorneys</a>
            <a href="#" className="bg-black text-white px-6 py-3 rounded-none hover:bg-red-600 transition-all shadow-[4px_4px_0px_0px_rgba(225,29,72,1)]">
              Free Consultation
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4"
          >
            California <span className="text-red-600">Overtime</span> Calculator
          </motion.h2>
          <p className="text-slate-500 font-medium max-w-2xl mx-auto">
            Know your rights. California has some of the strictest overtime laws in the country. 
            Use our professional tool to estimate your fair compensation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          
          {/* Left Column: Calculator Inputs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-slate-50 border-2 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex items-center gap-3 mb-8">
                <Calculator className="w-6 h-6 text-red-600" />
                <h3 className="text-xl font-black uppercase">Input Your Hours</h3>
              </div>
              
              <div className="mb-10">
                <label className="block text-xs font-black uppercase tracking-widest mb-3">Hourly Rate ($)</label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-black" />
                  <input 
                    type="number" 
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(parseFloat(e.target.value) || 0)}
                    className="w-full bg-white border-2 border-black p-4 pl-12 text-2xl font-black focus:outline-none focus:ring-4 focus:ring-red-600/20 transition-all"
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div className="space-y-6">
                <label className="block text-xs font-black uppercase tracking-widest">Hours Worked Per Day</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
                  {DAYS.map((day, idx) => (
                    <div key={day} className="space-y-2">
                      <span className="block text-[10px] font-black uppercase text-center">{day.slice(0, 3)}</span>
                      <input 
                        type="number"
                        value={weeklyHours[idx]}
                        onChange={(e) => handleHourChange(idx, e.target.value)}
                        className="w-full bg-white border-2 border-black p-3 text-center font-black text-lg focus:outline-none focus:border-red-600 transition-all"
                        placeholder="0"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-red-600 text-white p-8 flex items-start gap-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <ShieldCheck className="w-10 h-10 shrink-0" />
              <div>
                <h4 className="text-lg font-black uppercase mb-2">Protecting California Workers</h4>
                <p className="text-sm font-medium opacity-90 leading-relaxed">
                  If your employer is failing to pay you according to these laws, you may be entitled to back pay, 
                  penalties, and interest. Employee Law Group is here to fight for your justice.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-5">
            <div className="bg-black text-white p-10 sticky top-32 shadow-[8px_8px_0px_0px_rgba(225,29,72,1)]">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-sm font-black uppercase tracking-[0.2em]">Weekly Estimate</h3>
                <Clock className="w-6 h-6 text-red-600" />
              </div>

              <div className="mb-12">
                <div className="text-6xl font-black tracking-tighter mb-2">
                  ${results.totalPay.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className="flex items-center gap-2 text-red-500 font-bold uppercase text-xs tracking-widest">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  Total for {results.totalHours} hours
                </div>
              </div>

              <div className="space-y-6 border-t border-white/20 pt-10">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold uppercase opacity-60">Regular Pay ({results.regularHours}h)</span>
                  <span className="text-xl font-black">${results.regularPay.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-red-500">
                  <span className="text-xs font-bold uppercase">Overtime (1.5x) ({results.overtimeHours}h)</span>
                  <span className="text-xl font-black">${results.overtimePay.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-red-400">
                  <span className="text-xs font-bold uppercase">Double Time (2x) ({results.doubleTimeHours}h)</span>
                  <span className="text-xl font-black">${results.doubleTimePay.toFixed(2)}</span>
                </div>
              </div>

              <button className="w-full mt-12 bg-red-600 text-white font-black uppercase py-5 text-sm tracking-widest hover:bg-white hover:text-black transition-all flex items-center justify-center gap-3">
                Free Case Evaluation
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Detailed Content Section */}
        <section className="mt-24 border-t-4 border-black pt-20">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-10">
              <Gavel className="w-10 h-10 text-red-600" />
              <h2 className="text-4xl font-black uppercase tracking-tight">California Overtime Laws Explained</h2>
            </div>

            <div className="prose prose-slate max-w-none space-y-12">
              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <h3 className="text-xl font-black uppercase flex items-center gap-2">
                    <Clock className="w-5 h-5 text-red-600" />
                    Daily Overtime
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    In California, non-exempt employees must be paid <strong>one and one-half (1.5x)</strong> times their regular rate of pay for all hours worked over <strong>eight (8)</strong> up to and including twelve (12) hours in any workday.
                  </p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-black uppercase flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    Double Time
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Employees are entitled to <strong>double (2x)</strong> their regular rate of pay for all hours worked in excess of <strong>twelve (12)</strong> hours in any single workday.
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 p-8 border-l-8 border-red-600">
                <h3 className="text-xl font-black uppercase mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-red-600" />
                  The 7th Consecutive Day Rule
                </h3>
                <p className="text-slate-600 leading-relaxed mb-4">
                  California law provides special protections for employees who work seven consecutive days in a single workweek:
                </p>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <span>The first 8 hours worked on the 7th consecutive day must be paid at <strong>1.5x</strong> the regular rate.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <span>Any hours worked over 8 on that 7th day must be paid at <strong>2x</strong> the regular rate.</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-black uppercase">Weekly Overtime</h3>
                <p className="text-slate-600 leading-relaxed">
                  Beyond daily limits, California also requires 1.5x pay for all hours worked in excess of <strong>40 hours</strong> in a single workweek. It is important to note that daily overtime hours already paid do not "double count" toward the 40-hour weekly threshold, but the calculation ensures you are always paid the higher amount required by law.
                </p>
              </div>

              <div className="bg-black text-white p-10 text-center">
                <h3 className="text-2xl font-black uppercase mb-4">Think you're being underpaid?</h3>
                <p className="mb-8 opacity-80 max-w-xl mx-auto">
                  Wage theft is a serious issue in California. Our attorneys specialize in recovering unpaid wages for employees across the state.
                </p>
                <button className="bg-red-600 text-white px-10 py-4 font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                  Contact Employee Law Group Now
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            <div>
              <Logo />
              <p className="mt-6 text-sm opacity-50 leading-relaxed">
                Specializing in employment litigation, offering legal services for discrimination, harassment & wrongful termination across California.
              </p>
            </div>
            <div>
              <h4 className="font-black uppercase mb-6 tracking-widest text-red-600">Locations</h4>
              <ul className="space-y-4 text-sm opacity-70">
                <li>Torrance, California</li>
                <li>Sacramento, California</li>
                <li>Serving all of California</li>
              </ul>
            </div>
            <div>
              <h4 className="font-black uppercase mb-6 tracking-widest text-red-600">Contact</h4>
              <ul className="space-y-4 text-sm opacity-70">
                <li>Free Consultation Available</li>
                <li>No Fees Unless We Win</li>
                <li>Justice For All</li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">
              © 2026 Employee Law Group. All rights reserved.
            </p>
            <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest opacity-40">
              <a href="#" className="hover:text-red-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-red-600 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
