import React, { useState } from 'react';
import { View } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Explainer } from './pages/Explainer';
import { FAQ } from './pages/FAQ';
import { Chatbot } from './pages/Chatbot';
import { Dashboard } from './pages/Dashboard';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.HOME);

  const renderView = () => {
    switch (currentView) {
      case View.HOME:
        return <Home onNavigate={setCurrentView} />;
      case View.EXPLAINER:
        return <Explainer onNavigate={setCurrentView} />;
      case View.FAQ:
        return <FAQ />;
      case View.CHATBOT:
        return <Chatbot />;
      case View.DASHBOARD:
        return <Dashboard />;
      default:
        return <Home onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      <Navbar currentView={currentView} onNavigate={setCurrentView} />
      <main className="flex-grow">
        {renderView()}
      </main>
      {/* Hide footer on Chatbot view for immersive experience, show on others */}
      {currentView !== View.CHATBOT && <Footer onNavigate={setCurrentView} />}
    </div>
  );
};

export default App;