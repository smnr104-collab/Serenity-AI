import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MoodEntry } from '../types';
import { Sun, Cloud, CloudRain, TrendingUp } from 'lucide-react';

// Mock data
const moodData: MoodEntry[] = [
  { day: 'Mon', score: 6, label: 'Okay' },
  { day: 'Tue', score: 5, label: 'Tired' },
  { day: 'Wed', score: 8, label: 'Great' },
  { day: 'Thu', score: 7, label: 'Good' },
  { day: 'Fri', score: 4, label: 'Anxious' },
  { day: 'Sat', score: 9, label: 'Happy' },
  { day: 'Sun', score: 8, label: 'Relaxed' },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Your Wellness Dashboard</h1>
        
        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-4">
              <div className="bg-yellow-100 p-3 rounded-xl">
                <Sun className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Average Mood</p>
                <p className="text-xl font-bold text-slate-800">Good (7.2)</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-4">
              <div className="bg-teal-100 p-3 rounded-xl">
                <TrendingUp className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Weekly Progress</p>
                <p className="text-xl font-bold text-slate-800">+15% Improvement</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-3 rounded-xl">
                <CloudRain className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Last Low Point</p>
                <p className="text-xl font-bold text-slate-800">Friday (Anxious)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Chart Section */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-96">
          <h2 className="text-lg font-bold text-slate-800 mb-6">Weekly Mood Trend</h2>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={moodData}>
              <defs>
                <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b' }} 
              />
              <YAxis 
                hide 
                domain={[0, 10]} 
              />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                cursor={{ stroke: '#0d9488', strokeWidth: 1 }}
              />
              <Area 
                type="monotone" 
                dataKey="score" 
                stroke="#0d9488" 
                strokeWidth={3} 
                fillOpacity={1} 
                fill="url(#colorMood)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
             <h3 className="font-bold text-slate-800 mb-4">AI Insight</h3>
             <p className="text-slate-600 leading-relaxed">
               Your mood tends to dip on Fridays. This might be related to work stress accumulation. 
               <br/><br/>
               <strong>Recommendation:</strong> Try a short "Transition to Weekend" breathing exercise at 5 PM on Fridays.
             </p>
           </div>
           <div className="bg-teal-600 p-6 rounded-2xl shadow-md text-white">
             <div className="flex items-center gap-2 mb-4">
               <Cloud className="w-6 h-6 text-teal-200" />
               <h3 className="font-bold">Mindfulness Tip</h3>
             </div>
             <p className="text-teal-50 text-lg">
               "Feelings are just visitors, let them come and go."
             </p>
             <p className="mt-4 text-sm text-teal-200 opacity-80">- Mooji</p>
           </div>
        </div>

      </div>
    </div>
  );
};