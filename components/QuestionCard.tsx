import React from 'react';
import { Question } from '../types';
import Timer from './Timer';

interface QuestionCardProps {
  questionData: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (selectedOption: string) => void;
  timeLeft: number;
  totalTime: number;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ 
  questionData, 
  questionNumber, 
  totalQuestions, 
  onAnswer, 
  timeLeft, 
  totalTime 
}) => {
  return (
    <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-lg p-6 md:p-8 rounded-2xl shadow-2xl w-full max-w-2xl border border-white/20 transition-all-ease">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">Question {questionNumber} of {totalQuestions}</h2>
        </div>
        <p className="text-xl md:text-2xl font-semibold text-gray-800 dark:text-white leading-snug">
          {questionData.question}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {questionData.options.map((option, index) => (
          <button 
            key={index} 
            onClick={() => onAnswer(option)}
            className="group relative w-full p-4 text-left bg-gray-100/80 dark:bg-gray-700/80 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all-ease transform hover:-translate-y-1 shadow-md hover:shadow-xl"
            aria-label={`Answer: ${option}`}
          >
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-15 transition-opacity duration-300"></div>
            <span className="relative z-10">{option}</span>
          </button>
        ))}
      </div>
      <Timer timeLeft={timeLeft} totalTime={totalTime} />
    </div>
  );
};

export default QuestionCard;
