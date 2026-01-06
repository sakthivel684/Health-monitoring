export interface HealthData {
  age: number;
  height: number;
  weight: number;
  bmi: number;
  healthPercentage: number;
  gender?: 'male' | 'female';
  activityLevel?: 'sedentary' | 'light' | 'moderate' | 'active' | 'veryActive';
  timestamp: Date;
}

export interface GraphData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    borderColor: string;
    backgroundColor: string;
    tension: number;
  }[];
}

export interface FoodItem {
  id: number;
  name: string;
  category: 'protein' | 'carbs' | 'fats' | 'vegetables' | 'fruits';
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  serving: string;
  checked: boolean;
}

export interface Meal {
  id: number;
  name: string;
  time: string;
  calories: number;
  foods: FoodItem[];
}

export interface DailyNutrition {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  fiber: number;
  water: number;
}