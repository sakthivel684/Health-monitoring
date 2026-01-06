import React from 'react';
import BMICalculator from '@/components/calculator/BMICalculator';

const CalculatorPage: React.FC = () => {
  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Health Calculator
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Calculate your BMI, health score, and daily calorie needs
          </p>
        </div>
        <BMICalculator />
      </div>
    </div>
  );
};

export default CalculatorPage;