import React, { useState } from 'react';

interface LoginScreenProps {
  onLogin: (email: string, studentNumber: string) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [studentNumber, setStudentNumber] = useState('');

  const canSubmit = email.trim() !== '' && studentNumber.trim() !== '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (canSubmit) {
      onLogin(email, studentNumber);
    }
  };

  return (
    <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-lg border border-white/20 transition-all-ease">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center">IIMB PGPEM 2025 Quiz</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Email ID
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your.email@iimb.ac.in"
            className="mt-1 block w-full px-4 py-3 bg-white/50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:text-sm text-gray-900 dark:text-white transition-all-ease"
            required
          />
        </div>
        <div>
          <label htmlFor="studentNumber" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Student Number
          </label>
          <input
            type="text"
            id="studentNumber"
            value={studentNumber}
            onChange={(e) => setStudentNumber(e.target.value)}
            placeholder="Enter your student number"
            className="mt-1 block w-full px-4 py-3 bg-white/50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:text-sm text-gray-900 dark:text-white transition-all-ease"
            required
          />
        </div>
        <button
          type="submit"
          disabled={!canSubmit}
          className="w-full px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-indigo-600 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 transition-all-ease transform hover:-translate-y-1 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none dark:disabled:from-gray-600 dark:disabled:to-gray-700"
        >
          Start Quiz
        </button>
      </form>
    </div>
  );
};

export default LoginScreen;
