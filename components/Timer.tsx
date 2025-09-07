import React from 'react';

interface TimerProps {
  timeLeft: number;
  totalTime: number;
}

const Timer: React.FC<TimerProps> = ({ timeLeft, totalTime }) => {
  const progressPercentage = (timeLeft / totalTime) * 100;

  const getGradientColor = () => {
    if (progressPercentage > 50) {
      const greenAmount = 255;
      const redAmount = Math.round(510 - 5.1 * progressPercentage);
      return `rgb(${redAmount}, ${greenAmount}, 0)`;
    } else {
      const redAmount = 255;
      const greenAmount = Math.round(5.1 * progressPercentage);
      return `rgb(${redAmount}, ${greenAmount}, 0)`;
    }
  };

  const gradientStyle = {
    width: `${progressPercentage}%`,
    backgroundColor: getGradientColor(),
  };

  return (
    <div className="w-full mt-8">
      <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 overflow-hidden">
        <div 
          className="h-2.5 rounded-full transition-all duration-300 ease-linear" 
          style={gradientStyle}
        ></div>
      </div>
      <p className="text-center text-sm mt-2 text-gray-500 dark:text-gray-400">
        Time left: <span className="font-bold text-base text-gray-700 dark:text-gray-200">{timeLeft}s</span>
      </p>
    </div>
  );
};

export default Timer;
