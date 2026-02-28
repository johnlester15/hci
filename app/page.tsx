"use client";

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, Check, Flame, Map, Clock, Eye, Activity, 
  RotateCcw, Zap, BarChart3, X, Target, Heart, 
  Settings, ChevronRight, Trophy, Calendar, TrendingUp, Timer,
  Share2, Info, Moon, Sun, Monitor, Dumbbell
} from 'lucide-react';

// Types for our local history
type WorkoutRecord = {
  id: number;
  type: string;
  duration: string;
  calories: string;
  date: string;
};

export default function ProfessionalFitness() {
  const [showIntro, setShowIntro] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [phase, setPhase] = useState<'user' | 'system' | 'output'>('user');
  const [timer, setTimer] = useState(0);
  const [bpm, setBpm] = useState(72);
  const [workoutType, setWorkoutType] = useState('Morning Run');
  
  // Dynamic Session Results
  const [finalStats, setFinalStats] = useState({ kcal: "0", time: "0:00", avgBpm: 0 });

  const [history, setHistory] = useState<WorkoutRecord[]>([
    { id: 1, type: 'Cycling', duration: '45:00', calories: '420', date: 'Yesterday' },
    { id: 2, type: 'HIIT Session', duration: '20:15', calories: '280', date: '2 days ago' },
  ]);

  // Mock data for the live heart rate graph
  const [graphData, setGraphData] = useState(Array(20).fill(70));

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (phase === 'system') {
      interval = setInterval(() => {
        setTimer(t => t + 1);
        const newBpm = Math.floor(130 + Math.random() * 20);
        setBpm(newBpm);
        setGraphData(prev => [...prev.slice(1), newBpm]);
      }, 1000);
    } 
    return () => clearInterval(interval);
  }, [phase]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const finishWorkout = () => {
    setFinalStats({
      kcal: (timer * 0.18).toFixed(0),
      time: formatTime(timer),
      avgBpm: Math.floor(graphData.reduce((a, b) => a + b, 0) / graphData.length)
    });
    setPhase('output');
  };

  const saveSession = () => {
    const newRecord = {
      id: Date.now(),
      type: workoutType,
      duration: finalStats.time,
      calories: finalStats.kcal,
      date: 'Today'
    };
    setHistory([newRecord, ...history]);
    setTimer(0);
    setPhase('user');
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 font-sans selection:bg-[#3b82f6] ${isDark ? 'bg-[#0a0b0d] text-slate-200' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* 1. ONBOARDING MODAL */}
      <AnimatePresence>
        {showIntro && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className={`p-8 rounded-[1.5rem] max-w-md w-full shadow-2xl border ${isDark ? 'bg-[#16181d] border-white/10' : 'bg-white border-slate-200'}`}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>The Training Loop</h2>
                  <p className="text-xs text-slate-500 mt-1">Inspired by Norman's Action Cycle</p>
                </div>
                <div className="bg-[#3b82f6]/20 p-2 rounded-lg text-[#3b82f6]">
                  <Zap size={20} />
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {[
                  { t: "1. Set Intent", d: "Choose your workout. This bridges the 'Gulf of Execution' by turning your desire into a specific action." },
                  { t: "2. Guided Effort", d: "Our system monitors your body in real-time, providing immediate feedback so you stay in the zone." },
                  { t: "3. Evaluate", d: "Review your final metrics to compare your performance against your goal. Closing the loop builds habits." }
                ].map((step, i) => (
                  <div key={i} className={`p-4 rounded-xl border ${isDark ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                    <h4 className={`text-xs font-bold uppercase tracking-wider mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{step.t}</h4>
                    <p className="text-[11px] text-slate-400">{step.d}</p>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setShowIntro(false)}
                className="w-full py-3 bg-[#3b82f6] text-white text-sm font-bold rounded-xl hover:bg-[#2563eb] transition-all"
              >
                Start Training
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. NAVIGATION */}
      <nav className={`fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md border-b transition-colors ${isDark ? 'bg-[#0a0b0d]/80 border-white/5' : 'bg-white/80 border-slate-200'}`}>
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="p-1.5 bg-[#3b82f6] rounded-lg rotate-[-10deg] group-hover:rotate-0 transition-transform">
              <Dumbbell size={18} className="text-white" />
            </div>
            <h1 className={`text-sm font-black tracking-widest uppercase ${isDark ? 'text-white' : 'text-slate-900'}`}>EliteFit</h1>
          </div>
          <div className="hidden md:flex gap-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            <button onClick={() => setPhase('user')} className={phase === 'user' ? (isDark ? 'text-white' : 'text-slate-900') : ''}>Dashboard</button>
            <button className="hover:text-blue-500 transition-colors">Programs</button>
            <button className="hover:text-blue-500 transition-colors">Community</button>
          </div>
        </div>
        
        <div className="flex items-center gap-4 relative">
           <div className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border ${isDark ? 'bg-white/5 border-white/10' : 'bg-slate-100 border-slate-200'}`}>
              <Trophy size={14} className="text-yellow-500" />
              <span className="text-[10px] font-bold uppercase">12 Day Streak</span>
           </div>
           
           <div className="relative">
             <button 
                onClick={() => setShowSettings(!showSettings)}
                className={`p-1 transition-colors ${showSettings ? 'text-[#3b82f6]' : 'text-slate-500 hover:text-slate-300'}`}
             >
                <Settings size={18} className={`${showSettings ? 'rotate-90' : 'rotate-0'} transition-transform duration-300`} />
             </button>

             {/* SETTINGS DROPDOWN */}
             <AnimatePresence>
               {showSettings && (
                 <>
                   <div className="fixed inset-0 z-10" onClick={() => setShowSettings(false)} />
                   <motion.div 
                     initial={{ opacity: 0, y: 10, scale: 0.95 }}
                     animate={{ opacity: 1, y: 0, scale: 1 }}
                     exit={{ opacity: 0, y: 10, scale: 0.95 }}
                     className={`absolute right-0 mt-3 w-56 z-20 rounded-2xl shadow-2xl border p-4 ${isDark ? 'bg-[#16181d] border-white/10' : 'bg-white border-slate-200'}`}
                   >
                     <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-4">Quick Settings</p>
                     
                     <div className="space-y-2">
                       <button 
                        onClick={() => setIsDark(!isDark)}
                        className={`w-full flex items-center justify-between p-2.5 rounded-xl transition-colors ${isDark ? 'hover:bg-white/5' : 'hover:bg-slate-50'}`}
                       >
                         <div className="flex items-center gap-3">
                           {isDark ? <Moon size={16} className="text-[#3b82f6]"/> : <Sun size={16} className="text-orange-500"/>}
                           <span className="text-xs font-bold">Theme</span>
                         </div>
                         <div className={`w-8 h-4 rounded-full relative ${isDark ? 'bg-[#3b82f6]' : 'bg-slate-300'}`}>
                           <motion.div 
                              animate={{ x: isDark ? 16 : 2 }}
                              className="absolute top-0.5 w-3 h-3 bg-white rounded-full"
                           />
                         </div>
                       </button>

                       <button className={`w-full flex items-center gap-3 p-2.5 rounded-xl transition-colors ${isDark ? 'hover:bg-white/5 text-slate-400' : 'hover:bg-slate-50 text-slate-600'}`}>
                          <Monitor size={16} />
                          <span className="text-xs font-bold">System Mode</span>
                       </button>
                     </div>

                     <div className={`mt-4 pt-4 border-t ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
                        <p className="text-[10px] text-slate-500 font-bold">Maubert (PRO)</p>
                     </div>
                   </motion.div>
                 </>
               )}
             </AnimatePresence>
           </div>
        </div>
      </nav>

      <main className="pt-24 px-6 max-w-6xl mx-auto pb-20">
        
        {/* PHASE 1: DASHBOARD */}
        {phase === 'user' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <section>
                <h2 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Welcome back, Maubert</h2>
                <p className="text-sm text-slate-500">Your body is recovered and ready for a session.</p>
              </section>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className={`p-6 rounded-2xl border ${isDark ? 'bg-[#16181d] border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Start New Session</h3>
                  <div className="space-y-3">
                    {['Morning Run', 'HIIT Session', 'Cycling'].map((type) => (
                      <button 
                        key={type}
                        onClick={() => setWorkoutType(type)}
                        className={`w-full flex justify-between items-center p-3 rounded-xl text-xs font-bold transition-all border ${workoutType === type ? 'bg-[#3b82f6] text-white border-[#3b82f6]' : (isDark ? 'bg-white/5 text-slate-400 border-white/5' : 'bg-slate-50 text-slate-600 border-slate-100 hover:border-slate-300')}`}
                      >
                        {type}
                        <ChevronRight size={14} />
                      </button>
                    ))}
                  </div>
                  <button 
                    onClick={() => setPhase('system')}
                    className={`w-full mt-6 py-4 font-bold rounded-xl text-xs uppercase tracking-widest transition-all ${isDark ? 'bg-white text-black hover:bg-slate-200' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
                  >
                    Begin {workoutType}
                  </button>
                </div>

                <div className={`p-6 bg-gradient-to-br from-[#3b82f6]/20 to-transparent rounded-2xl border relative overflow-hidden ${isDark ? 'border-[#3b82f6]/20' : 'border-[#3b82f6]/30 bg-white'}`}>
                   <TrendingUp className="absolute right-[-10px] bottom-[-10px] size-32 text-[#3b82f6]/10" />
                   <h3 className="text-xs font-bold text-[#3b82f6] uppercase tracking-wider mb-4">Daily Insights</h3>
                   <p className={`text-sm font-medium leading-relaxed mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>You're burning 12% more calories this week compared to last.</p>
                   <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase">
                      <Clock size={12} /> Last active: 22h ago
                   </div>
                </div>
              </div>

              {/* HISTORY SECTION */}
              <section>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Recent Activity</h3>
                  <button className="text-[10px] font-bold text-[#3b82f6] hover:underline">View All</button>
                </div>
                <div className="space-y-2">
                  {history.map((item) => (
                    <div key={item.id} className={`flex items-center justify-between p-4 rounded-xl border transition-colors ${isDark ? 'bg-[#16181d] border-white/5' : 'bg-white border-slate-100 shadow-sm'}`}>
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-lg ${isDark ? 'bg-white/5' : 'bg-slate-50'}`}><Activity size={16} className="text-slate-400" /></div>
                        <div>
                          <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{item.type}</p>
                          <p className="text-[10px] text-slate-500">{item.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{item.duration}</p>
                        <p className="text-[10px] text-slate-500">{item.calories} kcal</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* SIDEBAR METRICS */}
            <div className="space-y-4">
              <div className={`p-6 rounded-2xl border ${isDark ? 'bg-[#16181d] border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="flex items-center gap-2 mb-6">
                  <Target size={16} className="text-[#3b82f6]" />
                  <h3 className="text-xs font-bold uppercase">Target Progress</h3>
                </div>
                <div className="flex justify-center py-4">
                   <div className="relative w-32 h-32 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" className={isDark ? "text-white/5" : "text-slate-100"} />
                        <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray={376} strokeDashoffset={376 - (376 * 0.65)} className="text-[#3b82f6] transition-all duration-1000" />
                      </svg>
                      <div className="absolute flex flex-col items-center">
                        <span className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>65%</span>
                        <span className="text-[8px] text-slate-500 uppercase">of Daily</span>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* PHASE 2: ACTIVE SESSION */}
        {phase === 'system' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`fixed inset-0 z-50 flex flex-col items-center justify-center p-6 transition-colors duration-500 ${isDark ? 'bg-[#0a0b0d]' : 'bg-slate-50'}`}>
            <div className="absolute top-10 left-10 flex items-center gap-4">
              <div className="w-2 h-2 bg-[#3b82f6] rounded-full animate-ping" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Live Recording: {workoutType}</span>
            </div>

            <div className="text-center mb-12">
              <span className="text-xs text-slate-500 font-bold uppercase tracking-[0.2em] mb-4 block">Current Duration</span>
              <h1 className={`text-7xl font-light tabular-nums tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>{formatTime(timer)}</h1>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-4xl mb-12">
              <MetricCard isDark={isDark} label="BPM" value={bpm.toString()} icon={<Heart size={14} className="text-red-500" />} />
              <MetricCard isDark={isDark} label="Calories" value={(timer * 0.18).toFixed(0)} icon={<Flame size={14} className="text-orange-500" />} />
              <MetricCard isDark={isDark} label="Pace" value="5'12\" icon={<Timer size={14} className="text-blue-500" />} />
              <MetricCard isDark={isDark} label="Intensity" value="High" icon={<Zap size={14} className="text-yellow-500" />} />
            </div>

            {/* LIVE GRAPH SIMULATION */}
            <div className="w-full max-w-xl h-24 flex items-end gap-1 mb-16">
              {graphData.map((val, i) => (
                <div key={i} className={`flex-1 rounded-t-sm transition-all duration-500 ${isDark ? 'bg-[#3b82f6]/30' : 'bg-[#3b82f6]/60'}`} style={{ height: `${(val / 200) * 100}%` }} />
              ))}
            </div>

            <button 
              onClick={finishWorkout}
              className={`px-12 py-4 font-bold rounded-2xl text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-xl ${isDark ? 'bg-white text-black shadow-white/5' : 'bg-slate-900 text-white shadow-slate-200'}`}
            >
              Complete Workout
            </button>
          </motion.div>
        )}

        {/* PHASE 3: EVALUATION */}
        {phase === 'output' && (
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="max-w-2xl mx-auto py-10">
            <div className="text-center mb-12">
              <div className="bg-[#3b82f6]/10 p-4 rounded-full inline-block mb-6">
                <Trophy className="text-[#3b82f6]" size={40} />
              </div>
              <h2 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Session Complete</h2>
              <p className="text-slate-500 text-sm mt-2 font-medium italic">"Great consistency. Your heart rate recovery was 15% faster today."</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className={`p-6 rounded-2xl border group hover:border-[#3b82f6]/30 transition-colors ${isDark ? 'bg-[#16181d] border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="flex justify-between items-start mb-1">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total Effort</p>
                  <Flame size={12} className="text-orange-500" />
                </div>
                <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{finalStats.kcal} <span className="text-xs text-slate-500 font-normal">kcal</span></p>
              </div>
              <div className={`p-6 rounded-2xl border group hover:border-[#3b82f6]/30 transition-colors ${isDark ? 'bg-[#16181d] border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="flex justify-between items-start mb-1">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Final Time</p>
                  <Clock size={12} className="text-[#3b82f6]" />
                </div>
                <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{finalStats.time}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
                {[{l: "Avg Heart Rate", v: finalStats.avgBpm + " BPM"}, {l: "Recovery", v: "+12%"}, {l: "Intensity", v: "Optimal"}].map((stat, i) => (
                  <div key={i} className={`text-center p-3 rounded-xl ${isDark ? 'bg-white/5' : 'bg-slate-100'}`}>
                    <p className="text-[8px] font-bold text-slate-500 uppercase mb-1">{stat.l}</p>
                    <p className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'} ${stat.l === 'Recovery' ? 'text-green-500' : ''}`}>{stat.v}</p>
                  </div>
                ))}
            </div>

            <div className={`p-6 border rounded-2xl mb-12 flex gap-4 items-center ${isDark ? 'bg-[#3b82f6]/5 border-[#3b82f6]/20' : 'bg-blue-50 border-blue-100'}`}>
              <Eye className="text-[#3b82f6] shrink-0" size={20} />
              <p className="text-xs text-slate-400 leading-relaxed">
                <strong className={isDark ? "text-white" : "text-slate-900"}>Coach Note:</strong> You maintained an average of {finalStats.avgBpm} BPM. This bridges the Gulf of Evaluation for tomorrow.
              </p>
            </div>

            <div className="flex gap-4">
              <button onClick={saveSession} className="flex-1 py-4 bg-[#3b82f6] text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-2">
                <Check size={16} /> Log & Close
              </button>
              <button onClick={() => setPhase('system')} className={`px-6 py-4 rounded-xl font-bold text-xs uppercase border hover:text-blue-500 transition-all flex items-center gap-2 ${isDark ? 'bg-white/5 text-slate-400 border-white/10' : 'bg-white text-slate-600 border-slate-200'}`}>
                <RotateCcw size={14} /> Resume
              </button>
            </div>
            
            <button className="w-full mt-4 py-3 flex items-center justify-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest hover:opacity-70 transition-colors">
               <Share2 size={12} /> Share Performance
            </button>
          </motion.div>
        )}
      </main>
    </div>
  );
}

function MetricCard({ label, value, icon, isDark }: { label: string; value: string; icon: React.ReactNode; isDark: boolean }) {
  return (
    <div className={`p-4 border rounded-2xl flex flex-col items-center text-center transition-colors ${isDark ? 'bg-white/5 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
      <div className="mb-2">{icon}</div>
      <p className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{value}</p>
      <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1">{label}</p>
    </div>
  );
}