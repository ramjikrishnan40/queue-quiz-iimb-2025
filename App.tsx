import React, { useState, useEffect, useCallback } from 'react';
import { QUESTION_BANK, QUIZ_DURATION_SECONDS, NUMBER_OF_QUESTIONS_TO_SELECT } from './constants';
import QuestionCard from './components/QuestionCard';
import ScoreScreen from './components/ScoreScreen';
import LoginScreen from './components/LoginScreen';
import { Question } from './types';
import DarkModeToggle from './components/DarkModeToggle';

// IMPORTANT: Replace this with your actual Google Apps Script Web App URL
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyYa6VTML7YAk8z1r9KbnJTmgnIE2ys63qhRgH2muOKlGSPPJSAkYEfixgVe4kP-8Aw/exec';

// Helper function to shuffle an array
const shuffleArray = (array: any[]) => {
  return [...array].sort(() => Math.random() - 0.5);
};

interface UserAnswer {
  question: Question;
  selectedAnswer: string;
}

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [studentNumber, setStudentNumber] = useState('');
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [timer, setTimer] = useState(QUIZ_DURATION_SECONDS);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);

  const saveResultToSheet = useCallback(async (finalScore: number) => {
    if (SCRIPT_URL === 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE' || SCRIPT_URL === '') {
      console.warn("Google Apps Script URL is not set. Results will not be saved.");
      return;
    }
    
    const formData = new FormData();
    formData.append('timestamp', new Date().toISOString());
    formData.append('email', email);
    formData.append('studentNumber', studentNumber);
    formData.append('score', finalScore.toString());
    formData.append('totalQuestions', quizQuestions.length.toString());
    
    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        body: formData,
      });
    } catch (error) {
      console.error('Error saving quiz result:', error);
    }
  }, [email, studentNumber, quizQuestions.length]);

  const handleQuizEnd = useCallback((finalScore: number) => {
    setShowScore(true);
    saveResultToSheet(finalScore);
  }, [saveResultToSheet]);
  
  const handleNextQuestion = useCallback(() => {
    if (quizQuestions[currentQuestionIndex]) {
      setUserAnswers(prev => [...prev, {
        question: quizQuestions[currentQuestionIndex],
        selectedAnswer: 'No Answer'
      }]);
    }

    const nextQuestion = currentQuestionIndex + 1;
    if (nextQuestion < quizQuestions.length) {
      setCurrentQuestionIndex(nextQuestion);
      setTimer(QUIZ_DURATION_SECONDS);
    } else {
      handleQuizEnd(score);
    }
  }, [currentQuestionIndex, quizQuestions, score, handleQuizEnd]);

  useEffect(() => {
    if (showScore || !isAuthenticated || quizQuestions.length === 0) return;

    const interval = setInterval(() => {
      setTimer((prevTimer) => {
        if (prevTimer === 1) {
          handleNextQuestion();
          return QUIZ_DURATION_SECONDS;
        }
        return prevTimer - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [showScore, handleNextQuestion, isAuthenticated, quizQuestions.length]);

  const handleAnswerOptionClick = (selectedOption: string) => {
    setUserAnswers(prev => [...prev, {
      question: quizQuestions[currentQuestionIndex],
      selectedAnswer: selectedOption,
    }]);

    let newScore = score;
    if (selectedOption === quizQuestions[currentQuestionIndex].answer) {
      newScore = score + 1;
      setScore(newScore);
    }
    
    const nextQuestion = currentQuestionIndex + 1;
    if (nextQuestion < quizQuestions.length) {
      setCurrentQuestionIndex(nextQuestion);
      setTimer(QUIZ_DURATION_SECONDS);
    } else {
      handleQuizEnd(newScore);
    }
  };
  
  const startNewQuiz = () => {
    const selectedQuestions = shuffleArray(QUESTION_BANK).slice(0, NUMBER_OF_QUESTIONS_TO_SELECT);
    setQuizQuestions(selectedQuestions);
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowScore(false);
    setTimer(QUIZ_DURATION_SECONDS);
    setUserAnswers([]);
  };

  const handleLogin = (userEmail: string, userStudentNumber: string) => {
    setEmail(userEmail);
    setStudentNumber(userStudentNumber);
    setIsAuthenticated(true);
    startNewQuiz();
  };
  
  const restartQuiz = () => {
    startNewQuiz();
  };

  const renderContent = () => {
    if (!isAuthenticated) {
      return <LoginScreen onLogin={handleLogin} />;
    }
    if (showScore) {
      return (
        <ScoreScreen 
          score={score}
          totalQuestions={quizQuestions.length}
          onRestart={restartQuiz}
          userAnswers={userAnswers}
        />
      );
    }
    if(quizQuestions.length > 0){
      return (
        <QuestionCard 
          questionData={quizQuestions[currentQuestionIndex]}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={quizQuestions.length}
          onAnswer={handleAnswerOptionClick}
          timeLeft={timer}
          totalTime={QUIZ_DURATION_SECONDS}
        />
      );
    }
    return null;
  };

  return (
    <main className="bg-gray-50 dark:bg-gray-900 min-h-screen flex flex-col items-center justify-center p-4 font-sans transition-colors duration-500">
      <div className="absolute top-4 right-4 z-10">
        <DarkModeToggle />
      </div>
      <div className="w-full max-w-2xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 dark:text-white tracking-tight">
            <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
              Queueing Theory Quiz
            </span>
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 mt-2">
            {isAuthenticated ? "Test your knowledge against the clock!" : "Please enter your details to begin."}
          </p>
        </header>
        <div className="relative">
            {renderContent()}
        </div>
      </div>
    </main>
  );
};

export default App;
