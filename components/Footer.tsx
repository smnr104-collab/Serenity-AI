import React from 'react';
import { View } from '../types';

export const Footer: React.FC<{ onNavigate: (view: View) => void }> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-white text-lg font-bold mb-4">SerenityAI</h3>
          <p className="text-sm text-slate-400 max-w-sm mb-6">
            Your personalized mental wellness companion. Powered by advanced AI to provide empathy, support, and mindfulness tools whenever you need them.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li><button onClick={() => onNavigate(View.HOME)} className="hover:text-teal-400 transition-colors">Home</button></li>
            <li><button onClick={() => onNavigate(View.EXPLAINER)} className="hover:text-teal-400 transition-colors">How it Works</button></li>
            <li><button onClick={() => onNavigate(View.FAQ)} className="hover:text-teal-400 transition-colors">FAQs</button></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Legal & Privacy</h4>
          <ul className="space-y-2 text-sm">
            <li><span className="cursor-pointer hover:text-teal-400">Privacy Policy</span></li>
            <li><span className="cursor-pointer hover:text-teal-400">Terms of Service</span></li>
            <li><span className="cursor-pointer hover:text-teal-400">Data Security</span></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} SerenityAI. All rights reserved. Not a replacement for professional medical advice.
      </div>
    </footer>
  );
};