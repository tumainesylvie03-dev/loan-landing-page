import React, { useState, useEffect } from 'react';

const SplashScreen = ({ onLoadingComplete }) => {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Simulate loading progress
    const timer = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setShowContent(true);
            setTimeout(onLoadingComplete, 1000); // Show splash for 1 second after loading
          }, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [onLoadingComplete]);

  return (
    <div className={`fixed inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center z-50 transition-all duration-1000 ${showContent ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className="text-center text-white">
        {/* Logo/Title */}
        <div className="mb-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="block">Fullstack</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400">
              Loan Management
            </span>
            <span className="block text-xl text-gray-300 mt-2">System</span>
          </h1>
        </div>

        {/* Loading Bar */}
        <div className="w-80 max-w-full mx-auto mb-6">
          <div className="flex justify-between text-sm text-gray-300 mb-2">
            <span>Loading System</span>
            <span>{loadingProgress}%</span>
          </div>
          <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-green-400 to-blue-400 rounded-full transition-all duration-300"
              style={{ width: `${loadingProgress}%` }}
            ></div>
          </div>
        </div>

        {/* Loading Message */}
        <div className="text-gray-400 text-sm">
          {loadingProgress < 30 && "Initializing modules..."}
          {loadingProgress >= 30 && loadingProgress < 60 && "Loading financial data..."}
          {loadingProgress >= 60 && loadingProgress < 90 && "Securing connection..."}
          {loadingProgress >= 90 && "Ready to launch!"}
        </div>

        {/* Animated Elements */}
        <div className="mt-8 flex justify-center space-x-2">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="w-2 h-2 bg-green-400 rounded-full animate-pulse"
              style={{ animationDelay: `${item * 0.2}s` }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;