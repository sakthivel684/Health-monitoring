'use client';

import React, { useState, useEffect } from 'react';


// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

const calculateBMI = (weight: number, height: number): number => {
  const heightInMeters = height / 100;
  return Number((weight / (heightInMeters * heightInMeters)).toFixed(1));
};

const getBMICategory = (bmi: number): string => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

const calculateHealthPercentage = (bmi: number, age: number): number => {
  let baseScore = 100;

  // BMI impact
  if (bmi < 18.5) baseScore -= 20;
  else if (bmi >= 25 && bmi < 30) baseScore -= 15;
  else if (bmi >= 30) baseScore -= 30;

  // Age impact
  if (age > 60) baseScore -= 10;
  else if (age > 40) baseScore -= 5;

  return Math.max(0, Math.min(100, baseScore));
};

const calculateCalories = (
  weight: number,
  height: number,
  age: number,
  gender: 'male' | 'female',
  activityLevel: string
): number => {
  // Mifflin-St Jeor Equation
  let bmr: number;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  // Activity multipliers
  const multipliers: Record<string, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    veryActive: 1.9,
  };

  return Math.round(bmr * (multipliers[activityLevel] || 1.55));
};

// ============================================================================
// UI COMPONENTS
// ============================================================================

const Card: React.FC<{
  title?: string;
  subtitle?: string;
  className?: string;
  children: React.ReactNode;
}> = ({ title, subtitle, className = '', children }) => (
  <div className={`bg-white rounded-xl shadow-md p-6 ${className}`}>
    {title && (
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-800">{title}</h3>
        {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
      </div>
    )}
    {children}
  </div>
);

const Input: React.FC<{
  label: string;
  name: string;
  type: string;
  value: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  unit: string;
  min?: number;
  max?: number;
  step?: string;
}> = ({ label, name, type, value, onChange, unit, min, max, step }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
    <div className="relative">
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        min={min}
        max={max}
        step={step}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
        {unit}
      </span>
    </div>
  </div>
);

const Select: React.FC<{
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: Array<{ value: string; label: string }>;
}> = ({ label, name, value, onChange, options }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
    <select
      name={name}
      value={value}
      onChange={onChange}
      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
    >
      {options.map(option => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </div>
);

const BMIGraph: React.FC<{
  history: Array<{ date: string; value: number }>;
}> = ({ history }) => {
  if (history.length === 0) {
    return (
      <Card title="BMI Trend" subtitle="Track your BMI over time">
        <div className="h-64 flex items-center justify-center text-gray-400">
          Save your results to see BMI history
        </div>
      </Card>
    );
  }

  const maxValue = Math.max(...history.map(h => h.value), 40);
  const minValue = Math.min(...history.map(h => h.value), 15);
  const range = maxValue - minValue;

  return (
    <Card title="BMI Trend" subtitle="Track your BMI over time">
      <div className="relative h-64 p-4">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-4 bottom-12 flex flex-col justify-between text-xs text-gray-500 w-8">
          <span>{maxValue.toFixed(0)}</span>
          <span>{((maxValue + minValue) / 2).toFixed(0)}</span>
          <span>{minValue.toFixed(0)}</span>
        </div>

        {/* Graph area */}
        <div className="ml-12 h-full relative">
          {/* Grid lines */}
          <div className="absolute inset-0 flex flex-col justify-between pb-8">
            {[0, 1, 2, 3, 4].map(i => (
              <div key={i} className="border-t border-gray-200" />
            ))}
          </div>

          {/* Line graph */}
          <svg className="absolute inset-0 w-full" style={{ height: 'calc(100% - 2rem)' }}>
            {history.length > 0 && (
              <>
                {/* Area fill */}
                <defs>
                  <linearGradient id="bmi-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{ stopColor: 'rgb(59, 130, 246)', stopOpacity: 0.2 }} />
                    <stop offset="100%" style={{ stopColor: 'rgb(59, 130, 246)', stopOpacity: 0 }} />
                  </linearGradient>
                </defs>

                {history.length > 1 && (
                  <path
                    d={`
                      M ${history.slice(-7).map((item, i) => {
                      const x = (i / Math.max(history.slice(-7).length - 1, 1)) * 100;
                      const y = 100 - (((item.value - minValue) / range) * 100);
                      return `${x}% ${y}%`;
                    }).join(' L ')}
                      L 100% 100%
                      L 0% 100%
                      Z
                    `}
                    fill="url(#bmi-gradient)"
                  />
                )}

                {/* Line */}
                {history.length > 1 && (
                  <polyline
                    points={history.slice(-7).map((item, i) => {
                      const x = (i / Math.max(history.slice(-7).length - 1, 1)) * 100;
                      const y = 100 - (((item.value - minValue) / range) * 100);
                      return `${x}%,${y}%`;
                    }).join(' ')}
                    fill="none"
                    stroke="rgb(59, 130, 246)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}

                {/* Data points */}
                {history.slice(-7).map((item, i) => {
                  const x = (i / Math.max(history.slice(-7).length - 1, 1)) * 100;
                  const y = 100 - (((item.value - minValue) / range) * 100);
                  return (
                    <g key={i}>
                      <circle
                        cx={`${x}%`}
                        cy={`${y}%`}
                        r="5"
                        fill="white"
                        stroke="rgb(59, 130, 246)"
                        strokeWidth="2"
                      />
                      <circle
                        cx={`${x}%`}
                        cy={`${y}%`}
                        r="2.5"
                        fill="rgb(59, 130, 246)"
                      />
                    </g>
                  );
                })}
              </>
            )}
          </svg>

          {/* X-axis labels */}
          <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-500">
            {history.slice(-7).map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="font-semibold text-blue-600">
                  {item.value.toFixed(1)}
                </div>
                <div className="mt-1">{item.date}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};

const HealthPercentageGraph: React.FC<{
  history: Array<{ date: string; value: number }>;
}> = ({ history }) => {
  if (history.length === 0) {
    return (
      <Card title="Health Score Trend" subtitle="Monitor your health score progress">
        <div className="h-64 flex items-center justify-center text-gray-400">
          Save your results to see health score history
        </div>
      </Card>
    );
  }

  const maxValue = 100;
  const minValue = 0;
  const range = maxValue - minValue;

  return (
    <Card title="Health Score Trend" subtitle="Monitor your health score progress">
      <div className="relative h-64 p-4">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-4 bottom-12 flex flex-col justify-between text-xs text-gray-500 w-8">
          <span>100%</span>
          <span>50%</span>
          <span>0%</span>
        </div>

        {/* Graph area */}
        <div className="ml-12 h-full relative">
          {/* Grid lines */}
          <div className="absolute inset-0 flex flex-col justify-between pb-8">
            {[0, 1, 2, 3, 4].map(i => (
              <div key={i} className="border-t border-gray-200" />
            ))}
          </div>

          {/* Line graph */}
          <svg className="absolute inset-0 w-full" style={{ height: 'calc(100% - 2rem)' }}>
            {history.length > 0 && (
              <>
                {/* Area fill */}
                <defs>
                  <linearGradient id="health-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{ stopColor: 'rgb(16, 185, 129)', stopOpacity: 0.2 }} />
                    <stop offset="100%" style={{ stopColor: 'rgb(16, 185, 129)', stopOpacity: 0 }} />
                  </linearGradient>
                </defs>

                {history.length > 1 && (
                  <path
                    d={`
                      M ${history.slice(-7).map((item, i) => {
                      const x = (i / Math.max(history.slice(-7).length - 1, 1)) * 100;
                      const y = 100 - (((item.value - minValue) / range) * 100);
                      return `${x}% ${y}%`;
                    }).join(' L ')}
                      L 100% 100%
                      L 0% 100%
                      Z
                    `}
                    fill="url(#health-gradient)"
                  />
                )}

                {/* Line */}
                {history.length > 1 && (
                  <polyline
                    points={history.slice(-7).map((item, i) => {
                      const x = (i / Math.max(history.slice(-7).length - 1, 1)) * 100;
                      const y = 100 - (((item.value - minValue) / range) * 100);
                      return `${x}%,${y}%`;
                    }).join(' ')}
                    fill="none"
                    stroke="rgb(16, 185, 129)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}

                {/* Data points */}
                {history.slice(-7).map((item, i) => {
                  const x = (i / Math.max(history.slice(-7).length - 1, 1)) * 100;
                  const y = 100 - (((item.value - minValue) / range) * 100);
                  return (
                    <g key={i}>
                      <circle
                        cx={`${x}%`}
                        cy={`${y}%`}
                        r="5"
                        fill="white"
                        stroke="rgb(16, 185, 129)"
                        strokeWidth="2"
                      />
                      <circle
                        cx={`${x}%`}
                        cy={`${y}%`}
                        r="2.5"
                        fill="rgb(16, 185, 129)"
                      />
                    </g>
                  );
                })}
              </>
            )}
          </svg>

          {/* X-axis labels */}
          <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-500">
            {history.slice(-7).map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="font-semibold text-green-600">
                  {item.value}%
                </div>
                <div className="mt-1">{item.date}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const BMICalculator: React.FC = () => {
  // State management
  const [formData, setFormData] = useState({
    age: 30,
    height: 170,
    weight: 70,
    gender: 'male' as 'male' | 'female',
    activityLevel: 'moderate' as 'sedentary' | 'light' | 'moderate' | 'active' | 'veryActive',
  });

  const [results, setResults] = useState({
    bmi: 0,
    healthPercentage: 0,
    calories: 0,
  });

  const [history, setHistory] = useState<Array<{
    date: string;
    bmi: number;
    health: number;
  }>>([]);

  // Calculate results whenever form data changes
  useEffect(() => {
    const bmi = calculateBMI(formData.weight, formData.height);
    const health = calculateHealthPercentage(bmi, formData.age);
    const calories = calculateCalories(
      formData.weight,
      formData.height,
      formData.age,
      formData.gender,
      formData.activityLevel
    );

    setResults({ bmi, healthPercentage: health, calories });
  }, [formData]);

  // Handlers
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: ['age', 'height', 'weight'].includes(name) ? Number(value) : value,
    }));
  };

  const saveToHistory = () => {
    const newEntry = {
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      bmi: results.bmi,
      health: results.healthPercentage,
    };
    setHistory(prev => [newEntry, ...prev.slice(0, 6)]);
  };

  // Color helpers
  const getBMIColor = () => {
    if (results.bmi < 18.5) return 'text-yellow-600';
    if (results.bmi < 25) return 'text-green-600';
    if (results.bmi < 30) return 'text-orange-600';
    return 'text-red-600';
  };

  const getHealthColor = () => {
    if (results.healthPercentage >= 80) return 'text-green-600';
    if (results.healthPercentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getHealthLabel = () => {
    if (results.healthPercentage >= 80) return 'Excellent';
    if (results.healthPercentage >= 60) return 'Good';
    return 'Needs Improvement';
  };

  // ============================================================================
  // RENDER
  // ============================================================================

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Main Calculator Card */}
        <Card title="Health Calculator" subtitle="Calculate your BMI and health metrics">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* Input Section */}
            <div className="space-y-4 flex flex-col h-full">
              <div className="space-y-4 flex-1 overflow-y-auto">
                <Input
                  label="Age"
                  name="age"
                  type="number"
                  value={formData.age}
                  onChange={handleInputChange}
                  unit="years"
                  min={1}
                  max={120}
                />

                <Input
                  label="Height"
                  name="height"
                  type="number"
                  value={formData.height}
                  onChange={handleInputChange}
                  unit="cm"
                  min={50}
                  max={250}
                />

                <Input
                  label="Weight"
                  name="weight"
                  type="number"
                  value={formData.weight}
                  onChange={handleInputChange}
                  unit="kg"
                  min={20}
                  max={300}
                  step="0.1"
                />

                <Select
                  label="Gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  options={[
                    { value: 'male', label: 'Male' },
                    { value: 'female', label: 'Female' },
                  ]}
                />

                <Select
                  label="Activity Level"
                  name="activityLevel"
                  value={formData.activityLevel}
                  onChange={handleInputChange}
                  options={[
                    { value: 'sedentary', label: 'Sedentary (little or no exercise)' },
                    { value: 'light', label: 'Light (exercise 1-3 days/week)' },
                    { value: 'moderate', label: 'Moderate (exercise 3-5 days/week)' },
                    { value: 'active', label: 'Active (exercise 6-7 days/week)' },
                    { value: 'veryActive', label: 'Very Active (intense exercise daily)' },
                  ]}
                />
              </div>

              <button
                onClick={saveToHistory}
                className="mt-auto w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
              >
                💾 Save Results to History
              </button>
            </div>

            {/* Results Section */}
            <div className="space-y-4 flex flex-col h-full">
              <div className="grid grid-cols-2 gap-4">
                <Card className="text-center">
                  <div className="text-sm text-gray-500 mb-2">BMI</div>
                  <div className={`text-4xl font-bold ${getBMIColor()}`}>
                    {results.bmi}
                  </div>
                  <div className="text-sm text-gray-600 mt-2">
                    {getBMICategory(results.bmi)}
                  </div>
                </Card>

                <Card className="text-center">
                  <div className="text-sm text-gray-500 mb-2">Health Score</div>
                  <div className={`text-4xl font-bold ${getHealthColor()}`}>
                    {results.healthPercentage}%
                  </div>
                  <div className="text-sm text-gray-600 mt-2">
                    {getHealthLabel()}
                  </div>
                </Card>
              </div>

              <Card
                title={<div className="pr-20">Daily Calorie Needs</div>}
                className="flex-1 flex items-center justify-center"
              >
                <div className="text-center">
                  <div className="text-5xl font-bold text-blue-600">{results.calories}</div>
                  <div className="text-gray-500 mt-2 text-lg">calories per day</div>
                  <div className="text-xs text-gray-400 mt-2">Based on your activity level</div>
                </div>
              </Card>


              <Card title="BMI Categories Reference">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium text-yellow-600">Underweight</span>
                    <span className="text-gray-600">&lt; 18.5</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium text-green-600">Normal Weight</span>
                    <span className="text-gray-600">18.5 - 24.9</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium text-orange-600">Overweight</span>
                    <span className="text-gray-600">25.0 - 29.9</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium text-red-600">Obese</span>
                    <span className="text-gray-600">≥ 30.0</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </Card>

        {/* History Graphs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BMIGraph history={history.map(h => ({ date: h.date, value: h.bmi }))} />
          <HealthPercentageGraph history={history.map(h => ({ date: h.date, value: h.health }))} />
        </div>
      </div>
    </div>

  );
};

export default BMICalculator;