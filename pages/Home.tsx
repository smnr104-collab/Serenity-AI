import React from 'react';
import { View } from '../types';
import { ShieldCheck, Sparkles, Activity, UserPlus, ArrowRight, Lock, Heart } from 'lucide-react';

interface HomeProps {
  onNavigate: (view: View) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-teal-50 to-white pt-20 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6 leading-tight">
                Welcome to <span className="text-teal-600">SerenityAI</span><br/>
                <span className="text-2xl md:text-3xl font-medium text-slate-600 mt-2 block">Your Personalized Mental Wellness Companion</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Discover a new path to well-being with AI-driven support. SerenityAI adapts to your emotional needs, providing the support you deserve—anytime, anywhere.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => onNavigate(View.CHATBOT)}
                  className="bg-teal-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:bg-teal-700 hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  Get Started for Free <ArrowRight className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => onNavigate(View.EXPLAINER)}
                  className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-full font-semibold text-lg shadow-sm hover:bg-slate-50 transition-all"
                >
                  Learn More
                </button>
              </div>
            </div>
            <div className="flex-1 relative">
              {/* Wellness Theme Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                  alt="Peaceful wellness scene with nature" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-900/30 to-transparent"></div>
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3 animate-bounce-slow hidden md:flex">
                <div className="bg-teal-100 p-2 rounded-full">
                  <Heart className="w-6 h-6 text-teal-600" fill="currentColor" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Status</p>
                  <p className="font-bold text-slate-800">Here for you 24/7</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-0 opacity-40 pointer-events-none">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-teal-100/50 rounded-full blur-3xl mix-blend-multiply -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-100/50 rounded-full blur-3xl mix-blend-multiply translate-y-1/2 -translate-x-1/2"></div>
        </div>
      </section>

      {/* Why SerenityAI? */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Why SerenityAI?</h2>
            <p className="mt-4 text-xl text-slate-500">Advanced technology meets compassionate care.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: <Sparkles className="w-8 h-8 text-teal-600" />,
                title: "Personalized Experience",
                desc: "AI analyzes your emotional state to offer customized mindfulness, meditation, and stress management techniques tailored just for you."
              },
              {
                icon: <Activity className="w-8 h-8 text-cyan-600" />,
                title: "Continuous Support",
                desc: "Access our AI-powered chatbot 24/7 for empathetic conversations and motivational messages whenever you need them."
              },
              {
                icon: <Activity className="w-8 h-8 text-purple-600" />, // Using Activity again for analytics context
                title: "Insightful Analytics",
                desc: "Gain valuable insights into mood patterns and emotional triggers with our intuitive mood tracking feature."
              },
              {
                icon: <UserPlus className="w-8 h-8 text-emerald-600" />,
                title: "Professional Guidance",
                desc: "Connect seamlessly with licensed therapists, with AI assistance for scheduling and preliminary assessments."
              }
            ].map((feature, idx) => (
              <div key={idx} className="flex gap-6 p-6 rounded-2xl border border-slate-100 hover:border-teal-100 hover:shadow-lg transition-all bg-slate-50/50">
                <div className="shrink-0 bg-white p-4 rounded-xl shadow-sm h-fit">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <ShieldCheck className="w-10 h-10 text-teal-400" />
              <h2 className="text-3xl font-bold">Your Privacy and Security Are Our Top Priorities</h2>
            </div>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              We understand that sharing personal emotional data requires trust. At SerenityAI, we are committed to protecting your privacy and ensuring the security of your data.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div className="bg-slate-800 p-5 rounded-xl border border-slate-700">
                <h4 className="font-bold text-teal-400 mb-2">Data Anonymization</h4>
                <p className="text-sm text-slate-300">All data used for emotional analysis is anonymized and aggregated.</p>
              </div>
              <div className="bg-slate-800 p-5 rounded-xl border border-slate-700">
                <h4 className="font-bold text-teal-400 mb-2">Secure Data Handling</h4>
                <p className="text-sm text-slate-300">We adhere to stringent security protocols with high-standard encryption.</p>
              </div>
              <div className="bg-slate-800 p-5 rounded-xl border border-slate-700">
                <h4 className="font-bold text-teal-400 mb-2">User Control</h4>
                <p className="text-sm text-slate-300">You choose what to share and can delete your data at any time.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-teal-900/20 to-transparent pointer-events-none"></div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-teal-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Join Thousands on Their Journey to Better Mental Health
          </h2>
          <p className="text-xl text-slate-600 mb-10">
            Start your personalized mental wellness journey today. Sign up for free and explore how SerenityAI can transform your emotional well-being.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <button 
              onClick={() => onNavigate(View.CHATBOT)}
              className="bg-slate-900 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-slate-800 transition-colors shadow-lg"
            >
              Get Started for Free
            </button>
             <button 
              onClick={() => onNavigate(View.EXPLAINER)}
              className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-full font-semibold text-lg hover:bg-slate-100 transition-colors shadow-sm"
            >
              Learn More
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};