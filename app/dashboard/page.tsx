'use client';

import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  Target,
  Trophy,
  Clock,
  Flame,
  Heart,
  Activity,
  Moon,
  Droplets,
  Apple,
  Dumbbell,
  Zap,
  CalendarIcon,
  Bell,
  ChevronRight,
  MoreVertical,
  Plus,
  Eye,
  Download,
  Share2,
  Settings,
  User,
  Coffee,
  Brain,
  Battery,
  Users,
  Star,
  Award,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { format, subDays } from 'date-fns';
import Link from 'next/link';

// Mock data
const healthMetrics = {
  weight: 72,
  targetWeight: 68,
  bmi: 23.5,
  bmiCategory: 'Normal',
  healthScore: 86,
  restingHeartRate: 62,
  sleepDuration: 7.6,
  waterIntake: 2100,
  caloriesBurned: 420,
  steps: 8452,
  streak: 14,
};

const weeklyData = [
  { day: 'Mon', steps: 7800, calories: 380, sleep: 7.2 },
  { day: 'Tue', steps: 9200, calories: 450, sleep: 7.8 },
  { day: 'Wed', steps: 6500, calories: 320, sleep: 6.5 },
  { day: 'Thu', steps: 11000, calories: 520, sleep: 8.1 },
  { day: 'Fri', steps: 8900, calories: 430, sleep: 7.5 },
  { day: 'Sat', steps: 12500, calories: 580, sleep: 8.5 },
  { day: 'Sun', steps: 7200, calories: 350, sleep: 7.0 },
];

const sleepData = [
  { stage: 'Deep', hours: 2.5, color: '#3b82f6' },
  { stage: 'Light', hours: 4, color: '#60a5fa' },
  { stage: 'REM', hours: 1.5, color: '#8b5cf6' },
  { stage: 'Awake', hours: 0.2, color: '#f59e0b' },
];

const nutritionData = [
  { macro: 'Protein', value: 112, target: 140, unit: 'g', color: '#3b82f6' },
  { macro: 'Carbs', value: 220, target: 280, unit: 'g', color: '#10b981' },
  { macro: 'Fats', value: 68, target: 75, unit: 'g', color: '#f59e0b' },
  { macro: 'Fiber', value: 28, target: 30, unit: 'g', color: '#8b5cf6' },
];

const recentActivities = [
  { id: 1, type: 'workout', title: 'Full Body Strength', time: '2 hours ago', duration: '60 min', icon: <Dumbbell className="h-4 w-4" /> },
  { id: 2, type: 'meal', title: 'Chicken & Veggies', time: '3 hours ago', calories: '420 kcal', icon: <Apple className="h-4 w-4" /> },
  { id: 3, type: 'sleep', title: 'Sleep Session', time: '8 hours ago', duration: '7h 36m', icon: <Moon className="h-4 w-4" /> },
  { id: 4, type: 'water', title: 'Water Intake', time: '1 hour ago', amount: '500ml', icon: <Droplets className="h-4 w-4" /> },
  { id: 5, type: 'walk', title: 'Morning Walk', time: '5 hours ago', steps: '3,200 steps', icon: <Activity className="h-4 w-4" /> },
];

const goals = [
  { id: 1, title: 'Lose 2kg', progress: 60, category: 'weight', deadline: '2 weeks' },
  { id: 2, title: 'Run 50km', progress: 80, category: 'fitness', deadline: '1 month' },
  { id: 3, title: 'Sleep 8h daily', progress: 75, category: 'sleep', deadline: 'Ongoing' },
  { id: 4, title: 'Drink 2L water', progress: 90, category: 'hydration', deadline: 'Daily' },
];

const quickActions = [
  { title: 'Log Weight', icon: <Activity className="h-5 w-5" />, color: 'bg-blue-500', link: '/progress' },
  { title: 'Add Meal', icon: <Apple className="h-5 w-5" />, color: 'bg-green-500', link: '/nutrition' },
  { title: 'Start Workout', icon: <Dumbbell className="h-5 w-5" />, color: 'bg-red-500', link: '/workout' },
  { title: 'Track Sleep', icon: <Moon className="h-5 w-5" />, color: 'bg-purple-500', link: '/sleep' },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [greeting, setGreeting] = useState('');
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    // Set greeting based on time of day
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 18) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');

    // Update current time
    setCurrentTime(format(new Date(), 'h:mm a'));
    
    const interval = setInterval(() => {
      setCurrentTime(format(new Date(), 'h:mm a'));
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const getHealthStatus = (score: number) => {
    if (score >= 90) return { text: 'Excellent', color: 'text-green-600', bg: 'bg-green-100' };
    if (score >= 80) return { text: 'Good', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (score >= 70) return { text: 'Fair', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { text: 'Needs Improvement', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const healthStatus = getHealthStatus(healthMetrics.healthScore);

  const StatsCard = ({ title, value, change, unit, icon: Icon, trend }: any) => (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <div className="flex items-end gap-1 mt-2">
              <h3 className="text-2xl font-bold">{value}</h3>
              {unit && <span className="text-sm text-muted-foreground mb-1">{unit}</span>}
            </div>
            {change && (
              <div className="flex items-center gap-1 mt-1">
                {trend === 'up' ? (
                  <TrendingUp className="h-3 w-3 text-green-500" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-500" />
                )}
                <span className={cn(
                  "text-xs font-medium",
                  trend === 'up' ? "text-green-600" : "text-red-600"
                )}>
                  {change}%
                </span>
                <span className="text-xs text-muted-foreground">from last week</span>
              </div>
            )}
          </div>
          <div className="p-3 rounded-full bg-primary/10">
            <Icon className="h-5 w-5 text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const GoalCard = ({ goal }: any) => (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium">{goal.title}</CardTitle>
        <CardDescription className="text-xs">{goal.deadline}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress</span>
            <span className="font-medium">{goal.progress}%</span>
          </div>
          <Progress value={goal.progress} className="h-2" />
        </div>
      </CardContent>
      <CardFooter className="pt-0">
        <Badge variant="outline" className="capitalize">
          {goal.category}
        </Badge>
      </CardFooter>
    </Card>
  );

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {greeting}, <span className="text-primary">John</span>
          </h1>
          <div className="flex items-center gap-2 mt-1">
            <div className="text-muted-foreground">Here's your health overview</div>
            <Badge variant="outline" className="ml-2">
              <Clock className="h-3 w-3 mr-1" />
              {currentTime}
            </Badge>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Bell className="h-4 w-4 mr-2" />
            Notifications
          </Button>
          <Button asChild>
            <Link href="/calculator">
              <Activity className="h-4 w-4 mr-2" />
              Health Check
            </Link>
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Health Score"
          value={healthMetrics.healthScore}
          unit="/100"
          change={4.2}
          trend="up"
          icon={Heart}
        />
        <StatsCard
          title="Daily Steps"
          value={healthMetrics.steps.toLocaleString()}
          change={12.5}
          trend="up"
          icon={Activity}
        />
        <StatsCard
          title="Sleep Duration"
          value={healthMetrics.sleepDuration}
          unit="h"
          change={-2.1}
          trend="down"
          icon={Moon}
        />
        <StatsCard
          title="Current Streak"
          value={healthMetrics.streak}
          unit="days"
          icon={Zap}
        />
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Activity Chart */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Weekly Activity</CardTitle>
                  <CardDescription>Your activity over the past 7 days</CardDescription>
                </div>
                <Tabs defaultValue="steps" className="w-auto">
                  <TabsList className="grid grid-cols-3 w-full">
                    <TabsTrigger value="steps">Steps</TabsTrigger>
                    <TabsTrigger value="calories">Calories</TabsTrigger>
                    <TabsTrigger value="sleep">Sleep</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="steps"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Goals & Quick Actions */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* Goals */}
            <Card>
              <CardHeader>
                <CardTitle>Active Goals</CardTitle>
                <CardDescription>Track your progress towards goals</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {goals.map((goal) => (
                  <GoalCard key={goal.id} goal={goal} />
                ))}
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/progress">
                    View All Goals
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Quickly log your activities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  {quickActions.map((action, index) => (
                    <Button
                      key={index}
                      asChild
                      className={cn(
                        "h-24 flex flex-col gap-2 p-4",
                        action.color
                      )}
                    >
                      <Link href={action.link}>
                        <div className={cn(
                          "p-2 rounded-full text-white",
                          action.color
                        )}>
                          {action.icon}
                        </div>
                        <span className="text-sm font-medium">{action.title}</span>
                      </Link>
                    </Button>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="border-t pt-6">
                <div className="w-full space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Today's Completion</span>
                    <span className="font-medium">65%</span>
                  </div>
                  <Progress value={65} />
                </div>
              </CardFooter>
            </Card>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Health Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Health Overview</CardTitle>
              <CardDescription>Your current health metrics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Weight</span>
                  </div>
                  <div className="font-medium">
                    {healthMetrics.weight}kg
                    <span className="text-sm text-muted-foreground ml-2">
                      → {healthMetrics.targetWeight}kg
                    </span>
                  </div>
                </div>
                <Progress value={((healthMetrics.weight - 75) / (healthMetrics.targetWeight - 75)) * 100} />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Heart className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">BMI</span>
                  </div>
                  <div className="font-medium">
                    {healthMetrics.bmi}
                    <Badge variant="outline" className="ml-2">
                      {healthMetrics.bmiCategory}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Droplets className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Water Intake</span>
                  </div>
                  <div className="font-medium">
                    {healthMetrics.waterIntake}ml
                    <span className="text-sm text-muted-foreground ml-2">/ 2500ml</span>
                  </div>
                </div>
                <Progress value={(healthMetrics.waterIntake / 2500) * 100} />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Flame className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Resting Heart Rate</span>
                  </div>
                  <div className="font-medium">
                    {healthMetrics.restingHeartRate} bpm
                    <Badge variant="outline" className="ml-2">
                      Excellent
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" asChild>
                <Link href="/calculator">
                  <Target className="h-4 w-4 mr-2" />
                  Calculate Health Metrics
                </Link>
              </Button>
            </CardFooter>
          </Card>

          {/* Sleep Stages */}
          <Card>
            <CardHeader>
              <CardTitle>Sleep Stages</CardTitle>
              <CardDescription>Last night's sleep composition</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sleepData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={60}
                      paddingAngle={2}
                      dataKey="hours"
                    >
                      {sleepData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {sleepData.map((stage) => (
                  <div key={stage.stage} className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: stage.color }}
                    />
                    <span className="text-sm">{stage.stage}</span>
                    <span className="text-sm font-medium ml-auto">
                      {stage.hours}h
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recent Activity & Nutrition */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest health activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      {activity.icon}
                    </div>
                    <div>
                      <div className="font-medium">{activity.title}</div>
                      <div className="text-sm text-muted-foreground">
                        {activity.time}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">
                      {activity.duration || activity.calories || activity.amount}
                    </div>
                    <Badge variant="outline" className="mt-1 capitalize">
                      {activity.type}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/progress">
                View Activity History
                <ChevronRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </CardFooter>
        </Card>

        {/* Nutrition Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Nutrition Today</CardTitle>
            <CardDescription>Your daily macro intake</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {nutritionData.map((macro) => {
                const percentage = (macro.value / macro.target) * 100;
                return (
                  <div key={macro.macro} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{macro.macro}</span>
                      <span>
                        {macro.value} / {macro.target} {macro.unit}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${Math.min(100, percentage)}%`,
                            backgroundColor: macro.color,
                          }}
                        />
                      </div>
                      <span className="text-sm font-medium min-w-10">
                        {percentage.toFixed(0)}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
          <CardFooter className="border-t pt-6">
            <div className="w-full space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium">Total Calories</div>
                <div className="font-bold">1,850 / 2,200 kcal</div>
              </div>
              <Progress value={(1850 / 2200) * 100} />
              <Button className="w-full mt-2" asChild>
                <Link href="/nutrition">
                  <Apple className="h-4 w-4 mr-2" />
                  Log Today's Meals
                </Link>
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>

      {/* Insights & Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>Health Insights</CardTitle>
          <CardDescription>Personalized recommendations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-3 p-4 rounded-lg border">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-medium">Consistency Improving</div>
                  <div className="text-sm text-muted-foreground">
                    Your workout consistency increased by 15% this week
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 p-4 rounded-lg border">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                  <Moon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-medium">Sleep Quality</div>
                  <div className="text-sm text-muted-foreground">
                    Try to sleep 30 minutes earlier for better recovery
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 p-4 rounded-lg border">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-medium">Achievement Unlocked</div>
                  <div className="text-sm text-muted-foreground">
                    30-day streak! Keep up the great work
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Footer Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold">#42</div>
              <div className="text-sm text-muted-foreground">Global Rank</div>
              <Badge variant="outline" className="mt-2">
                Top 10%
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold">78%</div>
              <div className="text-sm text-muted-foreground">Goal Completion</div>
              <Progress value={78} className="mt-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold">24</div>
              <div className="text-sm text-muted-foreground">Achievements</div>
              <Badge variant="outline" className="mt-2">
                5 New
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold">98%</div>
              <div className="text-sm text-muted-foreground">Health Score Trend</div>
              <div className="flex justify-center mt-2">
                <TrendingUp className="h-4 w-4 text-green-500" />
                <span className="text-sm text-green-600 ml-1">+2.1%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}