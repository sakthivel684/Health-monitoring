'use client';

import React, { useState, useEffect } from 'react';
import { calculateCalories } from '@/utils/healthCalculations';
import { FoodItem, Meal, DailyNutrition } from '@/types/health';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { CalendarIcon, Plus, GlassWater, Apple, Carrot, Beef, Bed, Droplets } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

export default function NutritionPage() {
  const [userData, setUserData] = useState({
    age: 30,
    height: 175,
    weight: 72,
    gender: 'male' as 'male' | 'female',
    activityLevel: 'moderate' as 'sedentary' | 'light' | 'moderate' | 'active' | 'veryActive',
  });

  const [dailyTarget, setDailyTarget] = useState({
    calories: 2250,
    protein: 112,
    carbs: 281,
    fats: 75,
    fiber: 30,
    water: 2500,
  });

  const [dailyIntake, setDailyIntake] = useState<DailyNutrition>({
    calories: 0,
    protein: 0,
    carbs: 0,
    fats: 0,
    fiber: 0,
    water: 0,
  });

  const [meals, setMeals] = useState<Meal[]>([
    {
      id: 1,
      name: 'Breakfast',
      time: '08:00 AM',
      calories: 420,
      foods: [
        { id: 1, name: 'Oatmeal', category: 'carbs', calories: 150, protein: 5, carbs: 27, fats: 3, serving: '1 cup', checked: true },
        { id: 2, name: 'Banana', category: 'fruits', calories: 105, protein: 1, carbs: 27, fats: 0, serving: '1 medium', checked: true },
        { id: 3, name: 'Almonds', category: 'fats', calories: 165, protein: 6, carbs: 6, fats: 14, serving: '1/4 cup', checked: true },
      ],
    },
    {
      id: 2,
      name: 'Lunch',
      time: '12:30 PM',
      calories: 680,
      foods: [
        { id: 4, name: 'Grilled Chicken', category: 'protein', calories: 230, protein: 43, carbs: 0, fats: 5, serving: '150g', checked: true },
        { id: 5, name: 'Brown Rice', category: 'carbs', calories: 215, protein: 5, carbs: 45, fats: 2, serving: '1 cup', checked: true },
        { id: 6, name: 'Broccoli', category: 'vegetables', calories: 55, protein: 4, carbs: 11, fats: 0, serving: '1 cup', checked: true },
        { id: 7, name: 'Avocado', category: 'fats', calories: 180, protein: 2, carbs: 9, fats: 17, serving: '1/2 medium', checked: true },
      ],
    },
    {
      id: 3,
      name: 'Dinner',
      time: '07:00 PM',
      calories: 520,
      foods: [
        { id: 8, name: 'Salmon', category: 'protein', calories: 280, protein: 34, carbs: 0, fats: 16, serving: '150g', checked: false },
        { id: 9, name: 'Sweet Potato', category: 'carbs', calories: 180, protein: 4, carbs: 41, fats: 0, serving: '1 medium', checked: false },
        { id: 10, name: 'Spinach Salad', category: 'vegetables', calories: 60, protein: 4, carbs: 9, fats: 0, serving: '2 cups', checked: false },
      ],
    },
  ]);

  const [foodLog, setFoodLog] = useState<FoodItem[]>([
    { id: 14, name: 'Protein Bar', category: 'protein', calories: 200, protein: 20, carbs: 22, fats: 6, serving: '1 bar', checked: false },
    { id: 15, name: 'Eggs', category: 'protein', calories: 140, protein: 12, carbs: 1, fats: 10, serving: '2 large', checked: false },
    { id: 16, name: 'Whole Wheat Bread', category: 'carbs', calories: 160, protein: 6, carbs: 30, fats: 2, serving: '2 slices', checked: false },
    { id: 17, name: 'Mixed Nuts', category: 'fats', calories: 170, protein: 5, carbs: 6, fats: 15, serving: '1/4 cup', checked: false },
    { id: 18, name: 'Carrots', category: 'vegetables', calories: 50, protein: 1, carbs: 12, fats: 0, serving: '1 cup', checked: false },
    { id: 19, name: 'Orange', category: 'fruits', calories: 62, protein: 1, carbs: 15, fats: 0, serving: '1 medium', checked: false },
  ]);

  const [waterIntake, setWaterIntake] = useState(1800);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [newFood, setNewFood] = useState({
    name: '',
    category: 'protein' as 'protein' | 'carbs' | 'fats' | 'vegetables' | 'fruits',
    calories: 0,
    protein: 0,
    carbs: 0,
    fats: 0,
    serving: '100g',
  });

  // Calculate daily intake from meals
  useEffect(() => {
    let total = {
      calories: 0,
      protein: 0,
      carbs: 0,
      fats: 0,
      fiber: 0,
      water: waterIntake,
    };

    meals.forEach(meal => {
      meal.foods.forEach(food => {
        if (food.checked) {
          total.calories += food.calories;
          total.protein += food.protein;
          total.carbs += food.carbs;
          total.fats += food.fats;
          if (food.category === 'vegetables' || food.category === 'fruits') {
            total.fiber += 2;
          }
        }
      });
    });

    setDailyIntake(total);
  }, [meals, waterIntake]);

  // Calculate daily targets based on user data
  useEffect(() => {
    const calculatedCalories = calculateCalories(
      userData.weight,
      userData.height,
      userData.age,
      userData.gender,
      userData.activityLevel
    );

    const proteinTarget = Math.round(userData.weight * 2);
    const carbsTarget = Math.round((calculatedCalories * 0.5) / 4);
    const fatsTarget = Math.round((calculatedCalories * 0.3) / 9);

    setDailyTarget({
      calories: calculatedCalories,
      protein: proteinTarget,
      carbs: carbsTarget,
      fats: fatsTarget,
      fiber: 30,
      water: Math.round(userData.weight * 35),
    });
  }, [userData]);

  const toggleFood = (mealId: number, foodId: number) => {
    setMeals(prev =>
      prev.map(meal =>
        meal.id === mealId
          ? {
              ...meal,
              foods: meal.foods.map(food =>
                food.id === foodId ? { ...food, checked: !food.checked } : food
              ),
            }
          : meal
      )
    );
  };

  const addFoodToMeal = (mealId: number, foodId: number) => {
    const food = foodLog.find(f => f.id === foodId);
    if (food) {
      setMeals(prev =>
        prev.map(meal =>
          meal.id === mealId
            ? {
                ...meal,
                foods: [...meal.foods, { ...food, id: Date.now(), checked: true }],
              }
            : meal
        )
      );
    }
  };

  const addWater = (amount: number) => {
    setWaterIntake(prev => Math.min(5000, prev + amount));
  };

  const handleAddFood = () => {
    if (newFood.name.trim()) {
      const foodItem: FoodItem = {
        id: Date.now(),
        ...newFood,
        checked: false,
      };
      setFoodLog(prev => [foodItem, ...prev]);
      setNewFood({
        name: '',
        category: 'protein',
        calories: 0,
        protein: 0,
        carbs: 0,
        fats: 0,
        serving: '100g',
      });
    }
  };

  const getProgressPercentage = (current: number, target: number) => {
    return Math.min(100, (current / target) * 100);
  };

  const getProgressColor = (percentage: number) => {
    if (percentage <= 70) return 'bg-red-500';
    if (percentage <= 90) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getMacroColor = (category: string) => {
    switch (category) {
      case 'protein': return 'bg-blue-500 text-blue-50';
      case 'carbs': return 'bg-green-500 text-green-50';
      case 'fats': return 'bg-yellow-500 text-yellow-50';
      case 'vegetables': return 'bg-purple-500 text-purple-50';
      case 'fruits': return 'bg-pink-500 text-pink-50';
      default: return 'bg-gray-500 text-gray-50';
    }
  };

  const getMacroIcon = (category: string) => {
    switch (category) {
      case 'protein': return <Beef className="h-4 w-4" />;
      case 'carbs': return <Bed className="h-4 w-4" />;
      case 'fats': return <Apple className="h-4 w-4" />;
      case 'vegetables': return <Carrot className="h-4 w-4" />;
      case 'fruits': return <Apple className="h-4 w-4" />;
      default: return <Apple className="h-4 w-4" />;
    }
  };

  const MacroProgress = ({ label, current, target, unit, color }: any) => {
    const percentage = getProgressPercentage(current, target);
    return (
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <Label className="font-medium">{label}</Label>
          <span className="text-sm font-semibold">
            {current} / {target} {unit}
            <span className="ml-2 text-muted-foreground">({percentage.toFixed(0)}%)</span>
          </span>
        </div>
        <Progress value={percentage} className={`h-2 ${color}`} />
      </div>
    );
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Nutrition Tracker</h1>
          <p className="text-muted-foreground">
            Track your daily nutrition intake and plan your meals
          </p>
        </div>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-[240px] justify-start text-left font-normal",
                !selectedDate && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {selectedDate ? format(selectedDate, "PPP") : <span>Pick a date</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="end">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => date && setSelectedDate(date)}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* Daily Overview Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Daily Progress Card */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Daily Nutrition Overview</CardTitle>
            <CardDescription>
              {format(selectedDate, "EEEE, MMMM d, yyyy")}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <MacroProgress
              label="Calories"
              current={dailyIntake.calories}
              target={dailyTarget.calories}
              unit="kcal"
              color="bg-gradient-to-r from-blue-500 to-purple-500"
            />
            <MacroProgress
              label="Protein"
              current={dailyIntake.protein}
              target={dailyTarget.protein}
              unit="g"
              color="bg-blue-500"
            />
            <MacroProgress
              label="Carbohydrates"
              current={dailyIntake.carbs}
              target={dailyTarget.carbs}
              unit="g"
              color="bg-green-500"
            />
            <MacroProgress
              label="Fats"
              current={dailyIntake.fats}
              target={dailyTarget.fats}
              unit="g"
              color="bg-yellow-500"
            />
            <MacroProgress
              label="Fiber"
              current={dailyIntake.fiber}
              target={dailyTarget.fiber}
              unit="g"
              color="bg-purple-500"
            />
          </CardContent>
        </Card>

        {/* Water Tracker Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GlassWater className="h-5 w-5" />
              Water Intake
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-blue-600">{waterIntake}ml</div>
              <div className="text-sm text-muted-foreground">
                {getProgressPercentage(waterIntake, dailyTarget.water).toFixed(0)}% of daily goal
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[250, 500, 1000].map((amount) => (
                <Button
                  key={amount}
                  variant="outline"
                  onClick={() => addWater(amount)}
                  className="flex flex-col gap-1 h-auto py-3"
                >
                  <Droplets className="h-4 w-4" />
                  <span>+{amount}ml</span>
                </Button>
              ))}
            </div>

            <div className="grid grid-cols-5 gap-2">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "h-12 rounded-lg transition-all",
                    i < Math.floor(waterIntake / 250)
                      ? "bg-blue-500"
                      : "bg-muted"
                  )}
                />
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setWaterIntake(0)}
            >
              Reset Water Intake
            </Button>
          </CardFooter>
        </Card>
      </div>

      {/* Meals Section */}
      <Tabs defaultValue="breakfast" className="space-y-4">
        <TabsList className="grid grid-cols-4 w-full">
          {meals.map((meal) => (
            <TabsTrigger key={meal.id} value={meal.name.toLowerCase()}>
              {meal.name}
            </TabsTrigger>
          ))}
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="h-10">
                <Plus className="h-4 w-4 mr-2" />
                Add Meal
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Meal</DialogTitle>
                <DialogDescription>
                  Create a new meal time and add foods to it.
                </DialogDescription>
              </DialogHeader>
              {/* Add meal form here */}
            </DialogContent>
          </Dialog>
        </TabsList>

        {meals.map((meal) => (
          <TabsContent key={meal.id} value={meal.name.toLowerCase()} className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>{meal.name}</CardTitle>
                    <CardDescription>{meal.time}</CardDescription>
                  </div>
                  <Badge variant="outline" className="text-lg">
                    {meal.foods.filter(f => f.checked).reduce((sum, food) => sum + food.calories, 0)} kcal
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {meal.foods.map((food) => (
                  <div
                    key={food.id}
                    className={cn(
                      "flex items-center justify-between p-4 rounded-lg border",
                      food.checked ? "bg-muted/50" : "opacity-60"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <Checkbox
                        checked={food.checked}
                        onCheckedChange={() => toggleFood(meal.id, food.id)}
                      />
                      <div>
                        <div className="font-medium">{food.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {food.serving} • {food.calories} kcal
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary" className={getMacroColor(food.category)}>
                        <span className="flex items-center gap-1">
                          {getMacroIcon(food.category)}
                          {food.category}
                        </span>
                      </Badge>
                      <div className="text-right text-sm">
                        <div>P: {food.protein}g</div>
                        <div>C: {food.carbs}g</div>
                        <div>F: {food.fats}g</div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
              <CardFooter className="flex gap-2">
                <Select onValueChange={(value) => addFoodToMeal(meal.id, parseInt(value))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Add food from log" />
                  </SelectTrigger>
                  <SelectContent>
                    {foodLog.map((food) => (
                      <SelectItem key={food.id} value={food.id.toString()}>
                        {food.name} ({food.calories} kcal)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Custom Food
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add Custom Food</DialogTitle>
                      <DialogDescription>
                        Add a new food item to your database.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="food-name">Food Name</Label>
                        <Input
                          id="food-name"
                          value={newFood.name}
                          onChange={(e) => setNewFood({ ...newFood, name: e.target.value })}
                          placeholder="e.g., Chicken Breast"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="calories">Calories</Label>
                          <Input
                            id="calories"
                            type="number"
                            value={newFood.calories}
                            onChange={(e) => setNewFood({ ...newFood, calories: parseInt(e.target.value) })}
                            placeholder="0"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="serving">Serving Size</Label>
                          <Input
                            id="serving"
                            value={newFood.serving}
                            onChange={(e) => setNewFood({ ...newFood, serving: e.target.value })}
                            placeholder="100g"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="protein">Protein (g)</Label>
                          <Input
                            id="protein"
                            type="number"
                            value={newFood.protein}
                            onChange={(e) => setNewFood({ ...newFood, protein: parseInt(e.target.value) })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="carbs">Carbs (g)</Label>
                          <Input
                            id="carbs"
                            type="number"
                            value={newFood.carbs}
                            onChange={(e) => setNewFood({ ...newFood, carbs: parseInt(e.target.value) })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="fats">Fats (g)</Label>
                          <Input
                            id="fats"
                            type="number"
                            value={newFood.fats}
                            onChange={(e) => setNewFood({ ...newFood, fats: parseInt(e.target.value) })}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="category">Category</Label>
                        <Select
                          value={newFood.category}
                          onValueChange={(value) => setNewFood({ ...newFood, category: value as any })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="protein">Protein</SelectItem>
                            <SelectItem value="carbs">Carbohydrates</SelectItem>
                            <SelectItem value="fats">Fats</SelectItem>
                            <SelectItem value="vegetables">Vegetables</SelectItem>
                            <SelectItem value="fruits">Fruits</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button onClick={handleAddFood}>Add Food</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardFooter>
            </Card>
          </TabsContent>
        ))}
      </Tabs>

      {/* Nutrition Tips and Calculator */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Nutrition Tips */}
        <Card>
          <CardHeader>
            <CardTitle>Nutrition Tips</CardTitle>
            <CardDescription>Evidence-based recommendations for better health</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              {
                icon: <Carrot className="h-5 w-5" />,
                title: "Eat More Vegetables",
                description: "Aim for 5 servings of vegetables daily for better digestion and nutrients",
                color: "bg-green-50 text-green-700 border-green-200",
              },
              {
                icon: <GlassWater className="h-5 w-5" />,
                title: "Stay Hydrated",
                description: "Drink water before meals to help control appetite and improve metabolism",
                color: "bg-blue-50 text-blue-700 border-blue-200",
              },
              {
                icon: <Apple className="h-5 w-5" />,
                title: "Consistent Timing",
                description: "Eat at regular intervals to maintain stable energy levels throughout the day",
                color: "bg-purple-50 text-purple-700 border-purple-200",
              },
            ].map((tip, index) => (
              <div
                key={index}
                className={`flex items-start gap-3 p-4 rounded-lg border ${tip.color}`}
              >
                <div className="mt-0.5">{tip.icon}</div>
                <div>
                  <h4 className="font-semibold">{tip.title}</h4>
                  <p className="text-sm mt-1">{tip.description}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Target Calculator */}
        <Card>
          <CardHeader>
            <CardTitle>Daily Target Calculator</CardTitle>
            <CardDescription>Adjust your daily nutrition targets</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  value={userData.weight}
                  onChange={(e) => setUserData({ ...userData, weight: parseInt(e.target.value) })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Input
                  id="height"
                  type="number"
                  value={userData.height}
                  onChange={(e) => setUserData({ ...userData, height: parseInt(e.target.value) })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  type="number"
                  value={userData.age}
                  onChange={(e) => setUserData({ ...userData, age: parseInt(e.target.value) })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="activity">Activity Level</Label>
                <Select
                  value={userData.activityLevel}
                  onValueChange={(value) => setUserData({ ...userData, activityLevel: value as any })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sedentary">Sedentary</SelectItem>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="moderate">Moderate</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="veryActive">Very Active</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="rounded-lg bg-muted p-4">
              <div className="text-sm font-medium mb-2">Daily Targets</div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>Calories: <span className="font-semibold">{dailyTarget.calories} kcal</span></div>
                <div>Protein: <span className="font-semibold">{dailyTarget.protein}g</span></div>
                <div>Carbs: <span className="font-semibold">{dailyTarget.carbs}g</span></div>
                <div>Fats: <span className="font-semibold">{dailyTarget.fats}g</span></div>
                <div>Fiber: <span className="font-semibold">{dailyTarget.fiber}g</span></div>
                <div>Water: <span className="font-semibold">{dailyTarget.water}ml</span></div>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">
              Save Targets
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}