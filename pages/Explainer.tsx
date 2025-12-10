import React from 'react';
import { View } from '../types';
import { BrainCircuit, Sliders, LineChart, MessageCircleHeart, Users, Lock, ChevronRight } from 'lucide-react';

export const Explainer: React.FC<{ onNavigate: (view: View) => void }> = ({ onNavigate }) => {
  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-teal-50 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">How SerenityAI Works</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Your Guide to Personalized Mental Wellness. We harness the power of AI to create a companion that truly understands and supports you.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16 space-y-20">
        
        {/* Section 1 */}
        <div className="flex flex-col md:flex-row gap-10 items-start">
          <div className="bg-teal-100 p-6 rounded-3xl shrink-0">
            <BrainCircuit className="w-10 h-10 text-teal-700" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Emotional Analysis with Advanced AI</h2>
            <p className="text-slate-600 mb-6 text-lg leading-relaxed">
              SerenityAI uses Natural Language Processing (NLP) to analyze your journal entries and interactions, identifying emotional cues to understand your current state.
            </p>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-teal-500 mt-0.5 shrink-0" />
                  <span className="text-slate-700"><strong>NLP:</strong> Detects subtle emotional tones in your text.</span>
                </li>
                <li className="flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-teal-500 mt-0.5 shrink-0" />
                  <span className="text-slate-700"><strong>Multimodal Inputs:</strong> Combines text and context for accurate understanding.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Section 2 */}
        <div className="flex flex-col md:flex-row gap-10 items-start">
          <div className="bg-cyan-100 p-6 rounded-3xl shrink-0">
            <Sliders className="w-10 h-10 text-cyan-700" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Personalized Recommendations</h2>
            <p className="text-slate-600 mb-6 text-lg">
              Based on analysis, we recommend adaptive content tailored to you. Our AI learns from your interactions to refine these over time.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              {[
                "Guided Meditations: Relaxation & Sleep",
                "Mindfulness Exercises: Body Scans & Walking",
                "Emotional Regulation: Cognitive Restructuring",
                "Stress Management: Progressive Muscle Relaxation",
                "Gratitude Journals & Positive Psychology",
                "Breathing Techniques: Box & Diaphragmatic",
                "Sleep Hygiene Tips",
                "Physical Wellness Integration"
              ].map((item, i) => (
                <div key={i} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-cyan-500"></div>
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 3 */}
        <div className="flex flex-col md:flex-row gap-10 items-start">
          <div className="bg-purple-100 p-6 rounded-3xl shrink-0">
            <LineChart className="w-10 h-10 text-purple-700" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Mood Tracking and Insights</h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Track your mood over time to identify patterns and triggers. Our intuitive visuals help you foster greater self-awareness and manage emotional health proactively.
            </p>
          </div>
        </div>

        {/* Section 4 - Chatbot Deep Dive */}
        <div className="flex flex-col md:flex-row gap-10 items-start">
          <div className="bg-pink-100 p-6 rounded-3xl shrink-0">
            <MessageCircleHeart className="w-10 h-10 text-pink-700" />
          </div>
          <div className="w-full">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">4. AI-Powered Chatbot Support</h2>
            <p className="text-slate-600 mb-6 text-lg">
              Available 24/7 for empathetic conversations. The chatbot maintains context to provide relevant, supportive suggestions tailored to your ongoing journey.
            </p>
            
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200">
              <h3 className="text-xl font-bold text-slate-800 mb-4">Types of Responses You Can Expect</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-5 rounded-2xl shadow-sm">
                  <h4 className="font-bold text-pink-600 mb-2">Emotional Validation</h4>
                  <p className="text-sm text-slate-600 italic">"I'm sorry to hear that you're feeling anxious. It's completely normal... you're not alone."</p>
                </div>
                <div className="bg-white p-5 rounded-2xl shadow-sm">
                  <h4 className="font-bold text-pink-600 mb-2">Personalized Exercises</h4>
                  <p className="text-sm text-slate-600 italic">"I recommend trying a guided meditation focused on deep breathing. Would you like to start now?"</p>
                </div>
                <div className="bg-white p-5 rounded-2xl shadow-sm">
                  <h4 className="font-bold text-pink-600 mb-2">Motivational Support</h4>
                  <p className="text-sm text-slate-600 italic">"Every step you take toward mindfulness is a positive one. Progress is more important than perfection!"</p>
                </div>
                <div className="bg-white p-5 rounded-2xl shadow-sm">
                  <h4 className="font-bold text-pink-600 mb-2">Practical Tips</h4>
                  <p className="text-sm text-slate-600 italic">"Have you tried creating a calming bedtime routine? Avoiding screens before bed can help."</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 5 */}
        <div className="flex flex-col md:flex-row gap-10 items-start">
          <div className="bg-emerald-100 p-6 rounded-3xl shrink-0">
            <Users className="w-10 h-10 text-emerald-700" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Professional Services Integration</h2>
            <p className="text-slate-600 text-lg">
               Easily connect with licensed therapists through the app, with AI assistance for scheduling and preliminary assessments.
            </p>
          </div>
        </div>

        {/* Privacy Section */}
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white mt-12">
          <div className="flex flex-col md:flex-row gap-8 items-center">
             <div className="flex-1">
                <div className="flex items-center gap-4 mb-6">
                  <Lock className="w-8 h-8 text-teal-400" />
                  <h2 className="text-2xl font-bold">Privacy & Security: Our Commitment</h2>
                </div>
                <p className="text-slate-300 mb-6 leading-relaxed">
                  We understand trust is paramount. All data used for emotional analysis is anonymized. You have full control over your data—choose what you share, how it's used, and delete it anytime.
                </p>
             </div>
             <div>
                <button 
                  onClick={() => onNavigate(View.CHATBOT)}
                  className="w-full sm:w-auto bg-teal-500 hover:bg-teal-600 text-white font-bold py-4 px-8 rounded-full transition-colors shadow-lg shadow-teal-900/50"
                >
                  Experience SerenityAI
                </button>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};