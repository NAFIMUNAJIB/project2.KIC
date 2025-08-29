"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Simulasi loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleGetStarted = () => {
    router.push("/login");
  };

  const handleViewDemo = () => {
    router.push("/dashboard");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-500 to-teal-700">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-500 to-teal-700">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="text-white mb-8">
          <h1 className="text-6xl font-bold mb-4">💰</h1>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Personal Finance Tracker</h2>
          <p className="text-xl md:text-2xl mb-8 opacity-90">Take control of your finances with our modern, intuitive tracking app</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-xl p-6">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold text-white mb-2">Smart Analytics</h3>
            <p className="text-white opacity-80">Visualize your spending patterns with interactive charts and insights</p>
          </div>

          <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-xl p-6">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-semibold text-white mb-2">Secure & Private</h3>
            <p className="text-white opacity-80">Your financial data is protected with Firebase authentication</p>
          </div>

          <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-xl p-6">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-semibold text-white mb-2">Mobile Friendly</h3>
            <p className="text-white opacity-80">Access your finances anywhere with our responsive design</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={handleGetStarted} className="bg-white text-teal-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg text-lg transition-colors duration-200">
            Get Started
          </button>
          <button onClick={handleViewDemo} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-teal-600 font-semibold py-4 px-8 rounded-lg text-lg transition-colors duration-200">
            View Demo
          </button>
        </div>

        <div className="mt-8 text-white opacity-75">
          <p className="text-sm">🚀 Start managing your finances today • 100% Free • No Credit Card Required</p>
        </div>
      </div>
    </div>
  );
}
