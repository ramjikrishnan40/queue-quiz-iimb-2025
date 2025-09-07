import React from 'react';
import { Question } from '../types';

interface ScoreScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
  userAnswers: { question: Question, selectedAnswer: string }[];
}

const ScoreScreen: React.FC<ScoreScreenProps> = ({ score, totalQuestions, onRestart, userAnswers }) => {
  const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

  const getFeedback = () => {
    if (percentage === 100) return "Perfect Score! You're a Queuing Theory master!";
    if (percentage >= 80) return "Excellent! You have a strong command of the concepts.";
    if (percentage >= 50) return "Good job! A solid understanding.";
    return "Keep reviewing! Every attempt is a learning opportunity.";
  };

  return (
    <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-2xl border border-white/20 transition-all-ease">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">Quiz Completed!</h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          You scored <span className="font-extrabold bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent text-3xl">{score}</span> out of <span className="font-extrabold bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent text-3xl">{totalQuestions}</span>
        </p>
        <div className="w-full bg-gray-200 rounded-full h-4 mb-6 dark:bg-gray-700">
          <div 
            className="bg-gradient-to-r from-blue-500 to-indigo-500 h-4 rounded-full text-xs font-medium text-blue-100 text-center p-0.5 leading-none transition-all-ease" 
            style={{ width: `${percentage}%` }}
          >
            {percentage > 10 ? `${percentage}%` : ''}
          </div>
        </div>
        <p className="text-xl italic text-gray-700 dark:text-gray-200 mb-8">{getFeedback()}</p>
        <button 
          onClick={onRestart}
          className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-indigo-600 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 transition-all-ease transform hover:-translate-y-1"
        >
          Restart Quiz
        </button>
      </div>

      <div className="mt-10 text-left w-full">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 border-t pt-6 border-gray-300 dark:border-gray-600">Review Your Answers</h3>
        <div className="space-y-6 max-h-[40vh] overflow-y-auto pr-4 -mr-4 custom-scrollbar">
          {userAnswers.map(({ question, selectedAnswer }, index) => {
            const isCorrect = selectedAnswer === question.answer;
            const borderColor = isCorrect ? 'border-green-500' : 'border-red-500';
            return (
              <div key={index} className={`p-4 rounded-lg bg-gray-50 dark:bg-gray-900/50 border-l-4 ${borderColor}`}>
                <p className="font-semibold text-gray-800 dark:text-gray-100">{index + 1}. {question.question}</p>
                <p className={`mt-2 text-sm ${isCorrect ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  Your answer: <span className="font-bold">{selectedAnswer || 'No Answer'}</span>
                  {isCorrect && ' ✔️'}
                </p>
                {!isCorrect && (
                  <p className="mt-1 text-sm text-green-600 dark:text-green-400">
                    Correct answer: <span className="font-bold">{question.answer}</span>
                  </p>
                )}
                <div className="mt-3 text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800/60 p-3 rounded-md">
                  <p className="font-bold text-gray-700 dark:text-gray-300">Explanation:</p> 
                  <p>{question.explanation}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ScoreScreen;
