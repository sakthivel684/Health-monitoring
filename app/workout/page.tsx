'use client';

import React, { useState } from 'react';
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
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Play,
  Pause,
  StopCircle,
  Timer,
  Flame,
  Target,
  TrendingUp,
  CalendarIcon,
  Plus,
  Dumbbell,
  Heart,
  Zap,
  Award,
  Clock,
  Repeat,
  CheckCircle,
  Edit,
  Trash2,
  ChevronRight,
  Users,
  BarChart3,
  Trophy,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface Exercise {
  id: number;
  name: string;
  category: 'strength' | 'cardio' | 'flexibility' | 'hiit';
  sets: number;
  reps: number;
  weight?: number;
  duration?: number;
  completed: boolean;
  calories: number;
}

interface WorkoutPlan {
  id: number;
  name: string;
  description: string;
  duration: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  exercises: Exercise[];
  completed: boolean;
}

interface WorkoutSession {
  id: number;
  date: Date;
  planName: string;
  duration: number;
  caloriesBurned: number;
  exercisesCompleted: number;
}

export default function WorkoutPage() {
  const [activeWorkout, setActiveWorkout] = useState<WorkoutPlan | null>(null);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [workoutHistory, setWorkoutHistory] = useState<WorkoutSession[]>([
    {
      id: 1,
      date: new Date('2024-01-15'),
      planName: 'Full Body Strength',
      duration: 60,
      caloriesBurned: 420,
      exercisesCompleted: 8,
    },
    {
      id: 2,
      date: new Date('2024-01-14'),
      planName: 'Cardio Blast',
      duration: 45,
      caloriesBurned: 380,
      exercisesCompleted: 6,
    },
    {
      id: 3,
      date: new Date('2024-01-12'),
      planName: 'Upper Body Focus',
      duration: 50,
      caloriesBurned: 320,
      exercisesCompleted: 7,
    },
  ]);

  const [workoutPlans, setWorkoutPlans] = useState<WorkoutPlan[]>([
    {
      id: 1,
      name: 'Full Body Strength',
      description: 'Complete full body workout targeting all major muscle groups',
      duration: 60,
      difficulty: 'intermediate',
      completed: true,
      exercises: [
        { id: 1, name: 'Squats', category: 'strength', sets: 3, reps: 12, weight: 60, calories: 80, completed: true },
        { id: 2, name: 'Bench Press', category: 'strength', sets: 3, reps: 10, weight: 70, calories: 70, completed: true },
        { id: 3, name: 'Bent Over Rows', category: 'strength', sets: 3, reps: 12, weight: 50, calories: 60, completed: true },
        { id: 4, name: 'Shoulder Press', category: 'strength', sets: 3, reps: 10, weight: 30, calories: 50, completed: true },
        { id: 5, name: 'Plank', category: 'strength', sets: 3, reps: 1, duration: 60, calories: 40, completed: true },
      ],
    },
    {
      id: 2,
      name: 'Cardio Blast',
      description: 'High-intensity cardio workout for fat burning',
      duration: 45,
      difficulty: 'beginner',
      completed: false,
      exercises: [
        { id: 6, name: 'Treadmill Run', category: 'cardio', sets: 1, reps: 1, duration: 20, calories: 200, completed: false },
        { id: 7, name: 'Jumping Jacks', category: 'cardio', sets: 3, reps: 30, calories: 60, completed: false },
        { id: 8, name: 'Burpees', category: 'hiit', sets: 4, reps: 10, calories: 100, completed: false },
        { id: 9, name: 'Mountain Climbers', category: 'hiit', sets: 3, reps: 20, calories: 75, completed: false },
      ],
    },
    {
      id: 3,
      name: 'Upper Body Focus',
      description: 'Target chest, back, shoulders, and arms',
      duration: 50,
      difficulty: 'advanced',
      completed: false,
      exercises: [
        { id: 10, name: 'Pull-ups', category: 'strength', sets: 4, reps: 8, calories: 90, completed: false },
        { id: 11, name: 'Dips', category: 'strength', sets: 4, reps: 10, calories: 80, completed: false },
        { id: 12, name: 'Bicep Curls', category: 'strength', sets: 3, reps: 12, weight: 20, calories: 40, completed: false },
        { id: 13, name: 'Tricep Extensions', category: 'strength', sets: 3, reps: 12, weight: 25, calories: 45, completed: false },
      ],
    },
  ]);

  const [newWorkout, setNewWorkout] = useState({
    name: '',
    description: '',
    duration: 30,
    difficulty: 'beginner' as 'beginner' | 'intermediate' | 'advanced',
  });

  const [stats, setStats] = useState({
    weeklyWorkouts: 3,
    totalCalories: 1120,
    streak: 5,
    totalTime: 155,
    favoriteWorkout: 'Full Body Strength',
  });

  // Timer functionality
  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimerSeconds(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const toggleExercise = (workoutId: number, exerciseId: number) => {
    setWorkoutPlans(prev =>
      prev.map(workout =>
        workout.id === workoutId
          ? {
              ...workout,
              exercises: workout.exercises.map(exercise =>
                exercise.id === exerciseId
                  ? { ...exercise, completed: !exercise.completed }
                  : exercise
              ),
            }
          : workout
      )
    );
  };

  const startWorkout = (workout: WorkoutPlan) => {
    setActiveWorkout(workout);
    setIsTimerRunning(true);
  };

  const stopWorkout = () => {
    setIsTimerRunning(false);
    if (activeWorkout) {
      const completedExercises = activeWorkout.exercises.filter(e => e.completed).length;
      const totalCalories = activeWorkout.exercises.reduce((sum, ex) => ex.completed ? sum + ex.calories : sum, 0);
      
      const newSession: WorkoutSession = {
        id: Date.now(),
        date: new Date(),
        planName: activeWorkout.name,
        duration: Math.floor(timerSeconds / 60),
        caloriesBurned: totalCalories,
        exercisesCompleted: completedExercises,
      };

      setWorkoutHistory(prev => [newSession, ...prev]);
      setStats(prev => ({
        ...prev,
        weeklyWorkouts: prev.weeklyWorkouts + 1,
        totalCalories: prev.totalCalories + totalCalories,
        streak: prev.streak + 1,
        totalTime: prev.totalTime + Math.floor(timerSeconds / 60),
      }));

      setTimerSeconds(0);
      setActiveWorkout(null);
    }
  };

  const pauseWorkout = () => {
    setIsTimerRunning(!isTimerRunning);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-500 text-green-50';
      case 'intermediate': return 'bg-yellow-500 text-yellow-50';
      case 'advanced': return 'bg-red-500 text-red-50';
      default: return 'bg-gray-500 text-gray-50';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'strength': return <Dumbbell className="h-4 w-4" />;
      case 'cardio': return <Heart className="h-4 w-4" />;
      case 'flexibility': return <Zap className="h-4 w-4" />;
      case 'hiit': return <Flame className="h-4 w-4" />;
      default: return <Dumbbell className="h-4 w-4" />;
    }
  };

  const handleAddWorkout = () => {
    if (newWorkout.name.trim()) {
      const newPlan: WorkoutPlan = {
        id: Date.now(),
        ...newWorkout,
        completed: false,
        exercises: [],
      };
      setWorkoutPlans(prev => [...prev, newPlan]);
      setNewWorkout({
        name: '',
        description: '',
        duration: 30,
        difficulty: 'beginner',
      });
    }
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Workout Tracker</h1>
          <p className="text-muted-foreground">
            Track your workouts, set goals, and monitor progress
          </p>
        </div>
        <div className="flex gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {format(selectedDate, 'PPP')}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => date && setSelectedDate(date)}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Workout
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Workout Plan</DialogTitle>
                <DialogDescription>
                  Create a custom workout plan tailored to your goals.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="workout-name">Workout Name</Label>
                  <Input
                    id="workout-name"
                    value={newWorkout.name}
                    onChange={(e) => setNewWorkout({ ...newWorkout, name: e.target.value })}
                    placeholder="e.g., Leg Day Special"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={newWorkout.description}
                    onChange={(e) => setNewWorkout({ ...newWorkout, description: e.target.value })}
                    placeholder="Brief description of the workout"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration (minutes)</Label>
                    <Input
                      id="duration"
                      type="number"
                      value={newWorkout.duration}
                      onChange={(e) => setNewWorkout({ ...newWorkout, duration: parseInt(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="difficulty">Difficulty</Label>
                    <Select
                      value={newWorkout.difficulty}
                      onValueChange={(value) => setNewWorkout({ ...newWorkout, difficulty: value as any })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleAddWorkout}>Create Workout</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly Workouts</CardTitle>
            <Dumbbell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.weeklyWorkouts}</div>
            <p className="text-xs text-muted-foreground">
              +1 from last week
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Calories Burned</CardTitle>
            <Flame className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCalories}</div>
            <p className="text-xs text-muted-foreground">
              This week
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.streak} days</div>
            <p className="text-xs text-muted-foreground">
              Keep it up! 🔥
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalTime} min</div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Active Workout Section */}
      {activeWorkout && (
        <Card className="border-2 border-primary">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  Active Workout: {activeWorkout.name}
                </CardTitle>
                <CardDescription>
                  {activeWorkout.description}
                </CardDescription>
              </div>
              <div className="text-3xl font-bold font-mono">
                {formatTime(timerSeconds)}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-4">
                <Button
                  onClick={pauseWorkout}
                  variant={isTimerRunning ? "secondary" : "default"}
                  className="flex-1"
                >
                  {isTimerRunning ? (
                    <>
                      <Pause className="mr-2 h-4 w-4" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="mr-2 h-4 w-4" />
                      Resume
                    </>
                  )}
                </Button>
                <Button
                  onClick={stopWorkout}
                  variant="destructive"
                  className="flex-1"
                >
                  <StopCircle className="mr-2 h-4 w-4" />
                  Finish Workout
                </Button>
              </div>

              <div className="grid gap-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span>
                    {activeWorkout.exercises.filter(e => e.completed).length} / {activeWorkout.exercises.length} exercises
                  </span>
                </div>
                <Progress
                  value={
                    (activeWorkout.exercises.filter(e => e.completed).length / activeWorkout.exercises.length) * 100
                  }
                />
              </div>

              <div className="space-y-2">
                <h4 className="font-medium">Exercises</h4>
                <div className="space-y-2">
                  {activeWorkout.exercises.map((exercise) => (
                    <div
                      key={exercise.id}
                      className={cn(
                        "flex items-center justify-between p-3 rounded-lg border",
                        exercise.completed ? "bg-green-50 border-green-200" : "bg-muted"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <Switch
                          checked={exercise.completed}
                          onCheckedChange={() => toggleExercise(activeWorkout.id, exercise.id)}
                        />
                        <div>
                          <div className="font-medium">{exercise.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {exercise.sets} sets × {exercise.reps} reps
                            {exercise.weight && ` × ${exercise.weight}kg`}
                            {exercise.duration && ` × ${exercise.duration}s`}
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline" className="flex items-center gap-1">
                        {getCategoryIcon(exercise.category)}
                        <span>{exercise.category}</span>
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Main Content */}
      <Tabs defaultValue="plans" className="space-y-4">
        <TabsList>
          <TabsTrigger value="plans">Workout Plans</TabsTrigger>
          <TabsTrigger value="history">Workout History</TabsTrigger>
          <TabsTrigger value="exercises">Exercise Library</TabsTrigger>
          <TabsTrigger value="progress">Progress</TabsTrigger>
        </TabsList>

        {/* Workout Plans Tab */}
        <TabsContent value="plans" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {workoutPlans.map((plan) => (
              <Card key={plan.id} className={cn(
                "hover:shadow-lg transition-shadow",
                plan.completed && "border-green-200"
              )}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {plan.completed && <CheckCircle className="h-5 w-5 text-green-500" />}
                        {plan.name}
                      </CardTitle>
                      <CardDescription>{plan.description}</CardDescription>
                    </div>
                    <Badge className={getDifficultyColor(plan.difficulty)}>
                      {plan.difficulty}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{plan.duration} min</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Dumbbell className="h-4 w-4" />
                      <span>{plan.exercises.length} exercises</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>
                        {plan.exercises.filter(e => e.completed).length} / {plan.exercises.length}
                      </span>
                    </div>
                    <Progress
                      value={
                        (plan.exercises.filter(e => e.completed).length / plan.exercises.length) * 100
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Exercises</h4>
                    <div className="space-y-1">
                      {plan.exercises.slice(0, 3).map((exercise) => (
                        <div key={exercise.id} className="flex items-center justify-between text-sm">
                          <span className={cn(
                            "flex items-center gap-2",
                            exercise.completed && "text-green-600"
                          )}>
                            {exercise.completed ? (
                              <CheckCircle className="h-3 w-3" />
                            ) : (
                              <div className="h-2 w-2 rounded-full bg-muted" />
                            )}
                            {exercise.name}
                          </span>
                          <Badge variant="outline" size="sm">
                            {exercise.sets}×{exercise.reps}
                          </Badge>
                        </div>
                      ))}
                      {plan.exercises.length > 3 && (
                        <div className="text-sm text-muted-foreground">
                          +{plan.exercises.length - 3} more exercises
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button
                    onClick={() => startWorkout(plan)}
                    className="flex-1"
                    disabled={!!activeWorkout}
                  >
                    {plan.id === activeWorkout?.id ? 'In Progress' : 'Start Workout'}
                  </Button>
                  <Button variant="outline" size="icon">
                    <Edit className="h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Workout History Tab */}
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Workout History</CardTitle>
              <CardDescription>
                Track your past workout sessions and progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Workout</TableHead>
                    <TableHead className="text-right">Duration</TableHead>
                    <TableHead className="text-right">Calories</TableHead>
                    <TableHead className="text-right">Exercises</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {workoutHistory.map((session) => (
                    <TableRow key={session.id}>
                      <TableCell className="font-medium">
                        {format(session.date, 'MMM d, yyyy')}
                      </TableCell>
                      <TableCell>{session.planName}</TableCell>
                      <TableCell className="text-right">{session.duration} min</TableCell>
                      <TableCell className="text-right">{session.caloriesBurned}</TableCell>
                      <TableCell className="text-right">{session.exercisesCompleted}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Exercise Library Tab */}
        <TabsContent value="exercises">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Exercise Categories</CardTitle>
                <CardDescription>
                  Browse exercises by category
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    category: 'Strength',
                    icon: <Dumbbell className="h-5 w-5" />,
                    count: 24,
                    color: 'bg-blue-100 text-blue-800',
                  },
                  {
                    category: 'Cardio',
                    icon: <Heart className="h-5 w-5" />,
                    count: 12,
                    color: 'bg-red-100 text-red-800',
                  },
                  {
                    category: 'Flexibility',
                    icon: <Zap className="h-5 w-5" />,
                    count: 8,
                    color: 'bg-green-100 text-green-800',
                  },
                  {
                    category: 'HIIT',
                    icon: <Flame className="h-5 w-5" />,
                    count: 15,
                    color: 'bg-orange-100 text-orange-800',
                  },
                ].map((cat) => (
                  <div
                    key={cat.category}
                    className="flex items-center justify-between p-4 rounded-lg border cursor-pointer hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-full ${cat.color}`}>
                        {cat.icon}
                      </div>
                      <div>
                        <div className="font-medium">{cat.category}</div>
                        <div className="text-sm text-muted-foreground">
                          {cat.count} exercises
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Popular Exercises</CardTitle>
                <CardDescription>
                  Most commonly used exercises
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { name: 'Squats', category: 'Strength', difficulty: 'Intermediate' },
                  { name: 'Push-ups', category: 'Strength', difficulty: 'Beginner' },
                  { name: 'Running', category: 'Cardio', difficulty: 'All Levels' },
                  { name: 'Plank', category: 'Strength', difficulty: 'Beginner' },
                  { name: 'Burpees', category: 'HIIT', difficulty: 'Advanced' },
                ].map((exercise) => (
                  <div
                    key={exercise.name}
                    className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="font-medium">{exercise.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {exercise.category} • {exercise.difficulty}
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Progress Tab */}
        <TabsContent value="progress">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Weekly Progress</CardTitle>
                <CardDescription>
                  Your workout frequency this week
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { day: 'Mon', workouts: 2, hours: 1.5 },
                    { day: 'Tue', workouts: 1, hours: 1 },
                    { day: 'Wed', workouts: 2, hours: 2 },
                    { day: 'Thu', workouts: 0, hours: 0 },
                    { day: 'Fri', workouts: 1, hours: 0.75 },
                    { day: 'Sat', workouts: 2, hours: 1.5 },
                    { day: 'Sun', workouts: 1, hours: 1 },
                  ].map((day) => (
                    <div key={day.day} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{day.day}</span>
                        <span>{day.workouts} workouts • {day.hours}h</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary"
                          style={{ width: `${(day.hours / 2) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Calories Burned</CardTitle>
                <CardDescription>
                  Daily calorie burn for the past week
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { day: 'M', calories: 420 },
                    { day: 'T', calories: 380 },
                    { day: 'W', calories: 520 },
                    { day: 'T', calories: 0 },
                    { day: 'F', calories: 310 },
                    { day: 'S', calories: 480 },
                    { day: 'S', calories: 350 },
                  ].map((item) => (
                    <div key={item.day} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{item.day}</span>
                        <span>{item.calories} kcal</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-red-500"
                          style={{ width: `${(item.calories / 600) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Goal Tracking</CardTitle>
                <CardDescription>
                  Set and track your fitness goals
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <Label>Weekly Workout Goal</Label>
                      <span className="text-sm font-medium">4/5 workouts</span>
                    </div>
                    <Progress value={80} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <Label>Monthly Strength Goal</Label>
                      <span className="text-sm font-medium">12/15 sessions</span>
                    </div>
                    <Progress value={80} className="bg-blue-100" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <Label>Weight Loss Goal</Label>
                      <span className="text-sm font-medium">3/5 kg</span>
                    </div>
                    <Progress value={60} className="bg-green-100" />
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  <Target className="mr-2 h-4 w-4" />
                  Set New Goals
                </Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Quick access to common workout actions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto py-6 flex flex-col gap-2">
              <Timer className="h-6 w-6" />
              <span>Quick Timer</span>
            </Button>
            <Button variant="outline" className="h-auto py-6 flex flex-col gap-2">
              <Plus className="h-6 w-6" />
              <span>Add Exercise</span>
            </Button>
            <Button variant="outline" className="h-auto py-6 flex flex-col gap-2">
              <Target className="h-6 w-6" />
              <span>Set Goal</span>
            </Button>
            <Button variant="outline" className="h-auto py-6 flex flex-col gap-2">
              <BarChart3 className="h-6 w-6" />
              <span>View Stats</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}