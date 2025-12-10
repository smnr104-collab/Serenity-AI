import React, { useState } from 'react';
import { View, NavProps } from '../types';
import { Menu, X, HeartHandshake } from 'lucide-react';

export const Navbar: React.FC<NavProps> = ({ currentView, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', view: View.HOME },
    { label: 'How It Works', view: View.EXPLAINER },
    { label: 'FAQ', view: View.FAQ },
    { label: 'Mood Insights', view: View.DASHBOARD },
    { label: 'Chat with Serenity', view: View.CHATBOT, primary: true },
  ];

  const handleNavClick = (view: View) => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer gap-2" 
            onClick={() => handleNavClick(View.HOME)}
          >
            <div className="bg-teal-600 p-1.5 rounded-lg">
              <HeartHandshake className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-600">
              SerenityAI
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.view)}
                className={`text-sm font-medium transition-colors duration-200 
                  ${item.primary 
                    ? 'bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-full shadow-md hover:shadow-lg' 
                    : `${currentView === item.view ? 'text-teal-600' : 'text-slate-600 hover:text-teal-600'}`
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-slate-600 hover:text-teal-600 hover:bg-slate-100 focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.view)}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium 
                  ${item.primary 
                    ? 'bg-teal-50 text-teal-700' 
                    : `${currentView === item.view ? 'text-teal-600 bg-slate-50' : 'text-slate-600 hover:bg-slate-50 hover:text-teal-600'}`
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};