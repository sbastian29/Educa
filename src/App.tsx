import React, { useState } from 'react';
import Header from './components/Header';
import EducationLevels from './components/EducationLevels';
import ChatInterface from './components/ChatInterface';
import './App.css';

type EducationLevel = 'eso' | 'high-school' | 'vocational' | 'university' | 'masters' | null;

function App() {
  const [selectedLevel, setSelectedLevel] = useState<EducationLevel>(null);
  const [showChat, setShowChat] = useState(false);

  const handleLevelSelect = (level: EducationLevel) => {
    setSelectedLevel(level);
    setShowChat(true);
  };

  const handleBackToLevels = () => {
    setShowChat(false);
    setSelectedLevel(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {!showChat ? (
          <div className="space-y-8">
            {/* Hero Section */}
            <div className="text-center space-y-6 max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Your Personal
                <span className="text-blue-600 block mt-2">Educational Assistant</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Get personalized help across all educational levels with our AI-powered assistant.
                From secondary education to master's degrees, we're here to support your learning journey.
              </p>
            </div>

            {/* Education Levels */}
            <EducationLevels onLevelSelect={handleLevelSelect} />
          </div>
        ) : (
          <ChatInterface
            selectedLevel={selectedLevel}
            onBack={handleBackToLevels}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-gray-300">
              © 2025 Educational Agent. Empowering learning through AI assistance.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
