
import React, { useState, useEffect } from 'react';
import { ArrowLeft, BookText, Save, Moon, Sun, Info, Calendar as CalendarIcon, Clock } from 'lucide-react';
import { UserProfile } from '../types';

interface SettingsViewProps {
  user: UserProfile;
  onUpdate: (updates: Partial<UserProfile>) => void;
  theme: 'light' | 'dark';
  onBack: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ user, onUpdate, theme, onBack }) => {
  const [localNotes, setLocalNotes] = useState(user.notes || '');
  const [currentTime, setCurrentTime] = useState(new Date());

  // Live Clock Effect
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const saveNotes = () => {
    onUpdate({ notes: localNotes });
  };

  // Calendar Logic
  const daysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (month: number, year: number) => new Date(year, month, 1).getDay();
  
  const currentMonth = currentTime.getMonth();
  const currentYear = currentTime.getFullYear();
  const today = currentTime.getDate();
  
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dayLabels = ["S", "M", "T", "W", "T", "F", "S"];

  const renderCalendar = () => {
    const totalDays = daysInMonth(currentMonth, currentYear);
    const startDay = firstDayOfMonth(currentMonth, currentYear);
    const days = [];
    
    // Empty slots for previous month
    for (let i = 0; i < startDay; i++) {
      days.push(<div key={`empty-${i}`} className="p-2 text-center text-transparent">0</div>);
    }
    
    // Days of current month
    for (let day = 1; day <= totalDays; day++) {
      const isToday = day === today;
      days.push(
        <div 
          key={day} 
          className={`p-2 text-center text-[10px] font-bold rounded-lg transition-colors ${
            isToday 
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
              : theme === 'dark' ? 'text-slate-400 hover:bg-slate-700' : 'text-slate-600 hover:bg-indigo-50'
          }`}
        >
          {day}
        </div>
      );
    }
    return days;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <button 
        onClick={onBack} 
        className={`flex items-center gap-2 mb-8 font-bold uppercase text-xs tracking-widest transition-colors ${theme === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-indigo-600'}`}
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar: Settings & Live Station */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Live Station: Clock & Calendar */}
          <div className={`p-8 rounded-[2.5rem] border shadow-xl transition-all ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
            <div className="flex items-center gap-3 mb-6">
              <Clock className="w-5 h-5 text-indigo-500" />
              <h3 className={`text-xl font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Live Station</h3>
            </div>
            
            {/* Digital Clock */}
            <div className={`mb-8 p-6 rounded-3xl text-center border ${theme === 'dark' ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-100'}`}>
              <p className="text-3xl font-black text-indigo-600 tracking-tighter">
                {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </p>
              <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mt-2 ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>
                {currentTime.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' })}
              </p>
            </div>

            {/* Calendar Widget */}
            <div className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-100'}`}>
              <div className="flex items-center justify-between mb-4 px-2">
                <span className={`text-xs font-black uppercase tracking-widest ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                  {monthNames[currentMonth]} {currentYear}
                </span>
                <CalendarIcon className="w-4 h-4 text-indigo-500" />
              </div>
              <div className="grid grid-cols-7 gap-1">
                {dayLabels.map(label => (
                  <div key={label} className="p-2 text-center text-[9px] font-black text-slate-400 uppercase">{label}</div>
                ))}
                {renderCalendar()}
              </div>
            </div>
          </div>

          {/* Interface Settings */}
          <div className={`p-8 rounded-[2.5rem] border shadow-xl ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
            <h3 className={`text-xl font-black mb-6 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>App Preferences</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Display Mode</label>
                <div className={`p-1.5 rounded-2xl flex ${theme === 'dark' ? 'bg-slate-900' : 'bg-indigo-50/50 border border-indigo-100'}`}>
                  <button 
                    onClick={() => onUpdate({ themePreference: 'light' })}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-bold text-xs ${theme === 'light' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
                  >
                    <Sun className="w-4 h-4" /> Light
                  </button>
                  <button 
                    onClick={() => onUpdate({ themePreference: 'dark' })}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-bold text-xs ${theme === 'dark' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-500'}`}
                  >
                    <Moon className="w-4 h-4" /> Dark
                  </button>
                </div>
              </div>

              <div className={`p-4 rounded-2xl border flex items-start gap-3 ${theme === 'dark' ? 'bg-slate-900/50 border-slate-700' : 'bg-indigo-50 border-indigo-100'}`}>
                <Info className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" />
                <p className={`text-[10px] leading-relaxed font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-indigo-600'}`}>
                  Theme and notebook entries are stored locally on this browser session for privacy.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Notebook Panel */}
        <div className="lg:col-span-8">
          <div className={`rounded-[3rem] shadow-2xl border overflow-hidden flex flex-col min-h-[600px] transition-all ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
            <div className={`p-6 border-b flex items-center justify-between ${theme === 'dark' ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-100'}`}>
              <div className="flex items-center gap-3">
                <div className="bg-indigo-600 p-2 rounded-xl"><BookText className="text-white w-5 h-5" /></div>
                <h3 className={`font-black text-xl tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>My Personal Notebook</h3>
              </div>
              <button 
                onClick={saveNotes}
                className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-indigo-700 shadow-lg transition-all active:scale-95"
              >
                <Save className="w-4 h-4" /> Save Entry
              </button>
            </div>
            
            <div className="flex-grow relative group">
              <textarea
                value={localNotes}
                onChange={(e) => setLocalNotes(e.target.value)}
                placeholder="Start typing your personal rental notes here..."
                className={`w-full h-full min-h-[500px] p-10 outline-none resize-none leading-[2.5rem] font-medium transition-colors ${
                  theme === 'dark' 
                  ? 'bg-slate-800 text-slate-300 placeholder-slate-600' 
                  : 'bg-white text-slate-700 placeholder-slate-400'
                }`}
                style={{
                  backgroundImage: theme === 'dark' 
                    ? 'linear-gradient(transparent, transparent 39px, rgba(255,255,255,0.05) 40px)' 
                    : 'linear-gradient(transparent, transparent 39px, #f1f5f9 40px)',
                  backgroundSize: '100% 40px'
                }}
              />
              <div className={`absolute bottom-6 left-10 text-[10px] font-bold text-slate-400 uppercase tracking-widest transition-opacity`}>
                Last updated: {currentTime.toLocaleTimeString()}
              </div>
              <div className="absolute bottom-6 right-10 text-[10px] font-bold text-slate-400 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                {localNotes.length} characters written
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
