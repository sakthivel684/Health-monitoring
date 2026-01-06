export const calculateBMI = (weight: number, height: number): number => {
  const heightInMeters = height / 100;
  return Number((weight / (heightInMeters * heightInMeters)).toFixed(1));
};

export const getBMICategory = (bmi: number): string => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

export const calculateHealthPercentage = (bmi: number, age: number): number => {
  // Simple calculation based on BMI optimal range and age factor
  const optimalBMI = 22;
  const bmiScore = Math.max(0, 100 - Math.abs(bmi - optimalBMI) * 10);
  const ageFactor = Math.max(0, 1 - (age - 25) * 0.005); // Peak at 25
  return Math.min(100, Math.max(0, Math.round(bmiScore * ageFactor)));
};

export const calculateCalories = (
  weight: number,
  height: number,
  age: number,
  gender: 'male' | 'female',
  activityLevel: string
): number => {
  // BMR calculation using Mifflin-St Jeor Equation
  let bmr;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  const activityMultipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    veryActive: 1.9,
  };

  return Math.round(bmr * (activityMultipliers[activityLevel as keyof typeof activityMultipliers] || 1.2));
};