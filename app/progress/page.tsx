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
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Cell,
  PieChart,
  Pie,
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  Target,
  Award,
  Trophy,
  CalendarIcon,
  Plus,
  LineChart as LineChartIcon,
  BarChart3,
  PieChart as PieChartIcon,
  TargetIcon,
  CheckCircle,
  XCircle,
  Clock,
  Zap,
  Flame,
  Heart,
  Brain,
  Dumbbell,
  Scale,
  Ruler,
  Droplets,
  Apple,
  Moon,
  Users,
  Star,
  Download,
  Share2,
  Filter,
  ChevronRight,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  BellRing,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { format, subDays, subMonths, subWeeks } from 'date-fns';

interface HealthMetric {
  id: number;
  name: string;
  category: 'fitness' | 'nutrition' | 'health' | 'sleep' | 'mental';
  currentValue: number;
  previousValue: number;
  unit: string;
  target: number;
  trend: 'up' | 'down' | 'stable';
  change: number;
  data: { date: string; value: number }[];
}

interface Goal {
  id: number;
  title: string;
  category: string;
  target: number;
  current: number;
  unit: string;
  deadline: Date;
  progress: number;
  status: 'on-track' | 'behind' | 'ahead' | 'completed';
}

interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  date: Date;
  unlocked: boolean;
}

export default function ProgressPage() {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'quarter' | 'year'>('month');
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [activeTab, setActiveTab] = useState('overview');

  // Health Metrics Data
  const [healthMetrics, setHealthMetrics] = useState<HealthMetric[]>([
    {
      id: 1,
      name: 'Weight',
      category: 'fitness',
      currentValue: 72,
      previousValue: 74,
      unit: 'kg',
      target: 68,
      trend: 'down',
      change: -2,
      data: Array.from({ length: 30 }).map((_, i) => ({
        date: format(subDays(new Date(), 30 - i), 'MMM d'),
        value: 74 - (i * 0.067),
      })),
    },
    {
      id: 2,
      name: 'BMI',
      category: 'health',
      currentValue: 23.5,
      previousValue: 24.1,
      unit: '',
      target: 22,
      trend: 'down',
      change: -0.6,
      data: Array.from({ length: 30 }).map((_, i) => ({
        date: format(subDays(new Date(), 30 - i), 'MMM d'),
        value: 24.1 - (i * 0.02),
      })),
    },
    {
      id: 3,
      name: 'Body Fat %',
      category: 'fitness',
      currentValue: 18.5,
      previousValue: 19.2,
      unit: '%',
      target: 15,
      trend: 'down',
      change: -0.7,
      data: Array.from({ length: 30 }).map((_, i) => ({
        date: format(subDays(new Date(), 30 - i), 'MMM d'),
        value: 19.2 - (i * 0.023),
      })),
    },
    {
      id: 4,
      name: 'Resting Heart Rate',
      category: 'health',
      currentValue: 62,
      previousValue: 65,
      unit: 'bpm',
      target: 60,
      trend: 'down',
      change: -3,
      data: Array.from({ length: 30 }).map((_, i) => ({
        date: format(subDays(new Date(), 30 - i), 'MMM d'),
        value: 65 - (i * 0.1),
      })),
    },
    {
      id: 5,
      name: 'Sleep Duration',
      category: 'sleep',
      currentValue: 7.6,
      previousValue: 7.2,
      unit: 'hours',
      target: 8,
      trend: 'up',
      change: 0.4,
      data: Array.from({ length: 30 }).map((_, i) => ({
        date: format(subDays(new Date(), 30 - i), 'MMM d'),
        value: 7.2 + (i * 0.013),
      })),
    },
    {
      id: 6,
      name: 'Daily Steps',
      category: 'fitness',
      currentValue: 8452,
      previousValue: 7890,
      unit: 'steps',
      target: 10000,
      trend: 'up',
      change: 562,
      data: Array.from({ length: 30 }).map((_, i) => ({
        date: format(subDays(new Date(), 30 - i), 'MMM d'),
        value: 7000 + Math.random() * 4000,
      })),
    },
  ]);

  // Goals Data
  const [goals, setGoals] = useState<Goal[]>([
    {
      id: 1,
      title: 'Lose 5kg Weight',
      category: 'Weight Loss',
      target: 5,
      current: 2,
      unit: 'kg',
      deadline: new Date('2024-03-15'),
      progress: 40,
      status: 'on-track',
    },
    {
      id: 2,
      title: 'Run 100km',
      category: 'Fitness',
      target: 100,
      current: 68,
      unit: 'km',
      deadline: new Date('2024-02-28'),
      progress: 68,
      status: 'ahead',
    },
    {
      id: 3,
      title: 'Sleep 8 Hours',
      category: 'Sleep',
      target: 30,
      current: 18,
      unit: 'days',
      deadline: new Date('2024-03-31'),
      progress: 60,
      status: 'on-track',
    },
    {
      id: 4,
      title: 'Complete Workout Plan',
      category: 'Fitness',
      target: 24,
      current: 12,
      unit: 'sessions',
      deadline: new Date('2024-03-10'),
      progress: 50,
      status: 'behind',
    },
    {
      id: 5,
      title: 'Drink 2L Water Daily',
      category: 'Hydration',
      target: 30,
      current: 25,
      unit: 'days',
      deadline: new Date('2024-02-29'),
      progress: 83,
      status: 'ahead',
    },
    {
      id: 6,
      title: 'Meditate Every Day',
      category: 'Mental',
      target: 30,
      current: 22,
      unit: 'days',
      deadline: new Date('2024-02-28'),
      progress: 73,
      status: 'on-track',
    },
  ]);

  // Achievements Data
  const [achievements, setAchievements] = useState<Achievement[]>([
    {
      id: 1,
      title: 'Consistency King',
      description: 'Workout for 30 days straight',
      icon: <Trophy className="h-6 w-6" />,
      date: new Date('2024-01-15'),
      unlocked: true,
    },
    {
      id: 2,
      title: 'Sleep Master',
      description: 'Average 8+ hours of sleep for a week',
      icon: <Moon className="h-6 w-6" />,
      date: new Date('2024-01-20'),
      unlocked: true,
    },
    {
      id: 3,
      title: 'Hydration Hero',
      description: 'Drink 2L water daily for 2 weeks',
      icon: <Droplets className="h-6 w-6" />,
      date: new Date('2024-01-25'),
      unlocked: true,
    },
    {
      id: 4,
      title: 'Weight Loss Warrior',
      description: 'Lose 3kg in a month',
      icon: <Scale className="h-6 w-6" />,
      date: new Date('2024-02-01'),
      unlocked: true,
    },
    {
      id: 5,
      title: 'Cardio Champion',
      description: 'Run 50km in a month',
      icon: <Zap className="h-6 w-6" />,
      date: new Date(),
      unlocked: false,
    },
    {
      id: 6,
      title: 'Nutrition Ninja',
      description: 'Hit all nutrition goals for 2 weeks',
      icon: <Apple className="h-6 w-6" />,
      date: new Date(),
      unlocked: false,
    },
  ]);

  // Overall Progress Data
  const [overallProgress, setOverallProgress] = useState({
    fitness: 78,
    nutrition: 65,
    sleep: 82,
    mental: 72,
    consistency: 85,
  });

  // Radar chart data for overall health
  const radarData = [
    { metric: 'Fitness', value: overallProgress.fitness, fullMark: 100 },
    { metric: 'Nutrition', value: overallProgress.nutrition, fullMark: 100 },
    { metric: 'Sleep', value: overallProgress.sleep, fullMark: 100 },
    { metric: 'Mental', value: overallProgress.mental, fullMark: 100 },
    { metric: 'Consistency', value: overallProgress.consistency, fullMark: 100 },
  ];

  // Progress over time data
  const progressOverTimeData = Array.from({ length: 12 }).map((_, i) => ({
    month: format(subMonths(new Date(), 12 - i - 1), 'MMM'),
    fitness: 60 + i * 2 + Math.random() * 10,
    nutrition: 50 + i * 3 + Math.random() * 8,
    sleep: 65 + i * 1.5 + Math.random() * 6,
    mental: 55 + i * 2.5 + Math.random() * 9,
  }));

  // Recent activities
  const [recentActivities, setRecentActivities] = useState([
    { id: 1, action: 'Weight Logged', value: '72kg', date: '2 hours ago', icon: <Scale className="h-4 w-4" /> },
    { id: 2, action: 'Workout Completed', value: 'Full Body Strength', date: '5 hours ago', icon: <Dumbbell className="h-4 w-4" /> },
    { id: 3, action: 'Sleep Recorded', value: '7.6 hours', date: 'Yesterday', icon: <Moon className="h-4 w-4" /> },
    { id: 4, action: 'Water Intake', value: '2.1L', date: 'Yesterday', icon: <Droplets className="h-4 w-4" /> },
    { id: 5, action: 'Goal Completed', value: '30-day streak', date: '2 days ago', icon: <Trophy className="h-4 w-4" /> },
  ]);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      default:
        return <TrendingUp className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on-track':
        return 'bg-blue-100 text-blue-800';
      case 'behind':
        return 'bg-red-100 text-red-800';
      case 'ahead':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'fitness':
        return 'bg-red-100 text-red-700';
      case 'nutrition':
        return 'bg-green-100 text-green-700';
      case 'health':
        return 'bg-blue-100 text-blue-700';
      case 'sleep':
        return 'bg-purple-100 text-purple-700';
      case 'mental':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const MetricCard = ({ metric }: { metric: HealthMetric }) => (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg">{metric.name}</CardTitle>
            <CardDescription>{metric.category}</CardDescription>
          </div>
          <Badge variant="outline" className={getCategoryColor(metric.category)}>
            {metric.category}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-3xl font-bold">
                {metric.currentValue}
                <span className="text-lg text-muted-foreground ml-1">
                  {metric.unit}
                </span>
              </div>
              <div className="flex items-center gap-1 mt-1">
                {getTrendIcon(metric.trend)}
                <span className={cn(
                  "text-sm font-medium",
                  metric.trend === 'up' ? "text-green-600" : "text-red-600"
                )}>
                  {metric.change > 0 ? '+' : ''}{metric.change}{metric.unit}
                </span>
                <span className="text-sm text-muted-foreground">
                  from last month
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">Target</div>
              <div className="text-lg font-semibold">{metric.target}{metric.unit}</div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>
                {Math.round((metric.currentValue / metric.target) * 100)}%
              </span>
            </div>
            <Progress
              value={(metric.currentValue / metric.target) * 100}
              className="h-2"
            />
          </div>

          <div className="h-20">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={metric.data.slice(-7)}>
                <defs>
                  <linearGradient id={`color${metric.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor={metric.trend === 'up' ? '#10b981' : '#ef4444'}
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor={metric.trend === 'up' ? '#10b981' : '#ef4444'}
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke={metric.trend === 'up' ? '#10b981' : '#ef4444'}
                  fill={`url(#color${metric.id})`}
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const GoalCard = ({ goal }: { goal: Goal }) => (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg">{goal.title}</CardTitle>
            <CardDescription>{goal.category}</CardDescription>
          </div>
          <Badge className={getStatusColor(goal.status)}>
            {goal.status.replace('-', ' ')}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold">
              {goal.current}
              <span className="text-lg text-muted-foreground ml-1">
                / {goal.target} {goal.unit}
              </span>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">Deadline</div>
              <div className="text-sm font-medium">
                {format(goal.deadline, 'MMM d')}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{goal.progress}%</span>
            </div>
            <Progress value={goal.progress} className="h-2" />
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <CalendarIcon className="h-4 w-4 text-muted-foreground" />
              <span>{Math.ceil((goal.deadline.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days left</span>
            </div>
            <Button variant="ghost" size="sm">
              Update
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Progress Dashboard</h1>
          <p className="text-muted-foreground">
            Track your health and fitness journey over time
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={(value: any) => setTimeRange(value)}>
            <SelectTrigger className="w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Last 7 days</SelectItem>
              <SelectItem value="month">Last 30 days</SelectItem>
              <SelectItem value="quarter">Last 90 days</SelectItem>
              <SelectItem value="year">Last year</SelectItem>
            </SelectContent>
          </Select>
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
        </div>
      </div>

      {/* Overall Progress Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {Object.entries(overallProgress).map(([key, value]) => (
          <Card key={key}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium capitalize">
                {key}
              </CardTitle>
              <div className="h-4 w-4 text-muted-foreground">
                {key === 'fitness' && <Dumbbell />}
                {key === 'nutrition' && <Apple />}
                {key === 'sleep' && <Moon />}
                {key === 'mental' && <Brain />}
                {key === 'consistency' && <TrendingUp />}
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{value}%</div>
              <Progress value={value} className="mt-2" />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="metrics">Health Metrics</TabsTrigger>
          <TabsTrigger value="goals">Goals</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Health Radar Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Health Balance</CardTitle>
              <CardDescription>
                Your overall health across different categories
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="metric" />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} />
                    <Radar
                      name="Your Progress"
                      dataKey="value"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.3}
                    />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Progress Over Time */}
            <Card>
              <CardHeader>
                <CardTitle>Progress Over Time</CardTitle>
                <CardDescription>
                  Your improvement across key areas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={progressOverTimeData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="month" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="fitness"
                        stroke="#ef4444"
                        strokeWidth={2}
                        dot={{ r: 2 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="nutrition"
                        stroke="#10b981"
                        strokeWidth={2}
                        dot={{ r: 2 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="sleep"
                        stroke="#8b5cf6"
                        strokeWidth={2}
                        dot={{ r: 2 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="mental"
                        stroke="#f59e0b"
                        strokeWidth={2}
                        dot={{ r: 2 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-6 mt-4">
                  {[
                    { color: '#ef4444', label: 'Fitness' },
                    { color: '#10b981', label: 'Nutrition' },
                    { color: '#8b5cf6', label: 'Sleep' },
                    { color: '#f59e0b', label: 'Mental' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm">{item.label}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activities */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activities</CardTitle>
                <CardDescription>
                  Your latest health and fitness updates
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                          {activity.icon}
                        </div>
                        <div>
                          <div className="font-medium">{activity.action}</div>
                          <div className="text-sm text-muted-foreground">
                            {activity.date}
                          </div>
                        </div>
                      </div>
                      <div className="font-semibold">{activity.value}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Top Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Key Metrics at a Glance</CardTitle>
              <CardDescription>
                Your most important health indicators
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {healthMetrics.slice(0, 6).map((metric) => (
                  <div
                    key={metric.id}
                    className="flex items-center justify-between p-4 rounded-lg border"
                  >
                    <div>
                      <div className="font-medium">{metric.name}</div>
                      <div className="text-2xl font-bold mt-1">
                        {metric.currentValue}
                        <span className="text-lg text-muted-foreground ml-1">
                          {metric.unit}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        {getTrendIcon(metric.trend)}
                        <span className={cn(
                          "text-sm",
                          metric.trend === 'up' ? "text-green-600" : "text-red-600"
                        )}>
                          {metric.change > 0 ? '+' : ''}{metric.change}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className={getCategoryColor(metric.category)}>
                        {metric.category}
                      </Badge>
                      <div className="text-sm text-muted-foreground mt-2">
                        Target: {metric.target}{metric.unit}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Health Metrics Tab */}
        <TabsContent value="metrics">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {healthMetrics.map((metric) => (
              <MetricCard key={metric.id} metric={metric} />
            ))}
          </div>

          {/* Add Metric Button */}
          <Dialog>
            <DialogTrigger asChild>
              <Button className="w-full" variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                Add New Metric
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Health Metric</DialogTitle>
                <DialogDescription>
                  Track a new health metric to monitor your progress
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="metric-name">Metric Name</Label>
                  <Input id="metric-name" placeholder="e.g., Blood Pressure" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fitness">Fitness</SelectItem>
                      <SelectItem value="nutrition">Nutrition</SelectItem>
                      <SelectItem value="health">Health</SelectItem>
                      <SelectItem value="sleep">Sleep</SelectItem>
                      <SelectItem value="mental">Mental</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="current">Current Value</Label>
                    <Input id="current" type="number" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="target">Target Value</Label>
                    <Input id="target" type="number" />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button>Add Metric</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </TabsContent>

        {/* Goals Tab */}
        <TabsContent value="goals">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {goals.map((goal) => (
              <GoalCard key={goal.id} goal={goal} />
            ))}
          </div>

          {/* Goals Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Goals Summary</CardTitle>
              <CardDescription>
                Overview of your goals progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { label: 'Total Goals', value: goals.length, icon: <Target className="h-5 w-5" /> },
                    { label: 'Completed', value: goals.filter(g => g.status === 'completed').length, icon: <CheckCircle className="h-5 w-5" /> },
                    { label: 'On Track', value: goals.filter(g => g.status === 'on-track').length, icon: <TrendingUp className="h-5 w-5" /> },
                    { label: 'Behind', value: goals.filter(g => g.status === 'behind').length, icon: <Clock className="h-5 w-5" /> },
                  ].map((stat) => (
                    <div key={stat.label} className="flex flex-col items-center p-4 rounded-lg border text-center">
                      <div className="p-2 bg-blue-100 text-blue-600 rounded-full mb-2">
                        {stat.icon}
                      </div>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>Overall Goals Progress</Label>
                    <span className="text-sm font-semibold">
                      {Math.round(goals.reduce((sum, g) => sum + g.progress, 0) / goals.length)}%
                    </span>
                  </div>
                  <Progress
                    value={goals.reduce((sum, g) => sum + g.progress, 0) / goals.length}
                    className="h-3"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Achievements Tab */}
        <TabsContent value="achievements">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {achievements.map((achievement) => (
              <Card key={achievement.id} className={cn(
                !achievement.unlocked && "opacity-60"
              )}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{achievement.title}</CardTitle>
                      <CardDescription>{achievement.description}</CardDescription>
                    </div>
                    <div className={cn(
                      "p-2 rounded-full",
                      achievement.unlocked ? "bg-yellow-100 text-yellow-600" : "bg-gray-100 text-gray-400"
                    )}>
                      {achievement.icon}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground">
                      {achievement.unlocked
                        ? `Unlocked ${format(achievement.date, 'MMM d, yyyy')}`
                        : 'Locked'}
                    </div>
                    <Badge variant={achievement.unlocked ? "default" : "outline"}>
                      {achievement.unlocked ? 'Unlocked' : 'Locked'}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Achievements Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Achievements Progress</CardTitle>
              <CardDescription>
                Your journey to unlocking all achievements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold">
                      {achievements.filter(a => a.unlocked).length}/{achievements.length}
                    </div>
                    <div className="text-muted-foreground">Achievements Unlocked</div>
                  </div>
                  <div className="w-32 h-32">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'Unlocked', value: achievements.filter(a => a.unlocked).length },
                            { name: 'Locked', value: achievements.filter(a => !a.unlocked).length },
                          ]}
                          cx="50%"
                          cy="50%"
                          innerRadius={40}
                          outerRadius={60}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          <Cell fill="#10b981" />
                          <Cell fill="#e5e7eb" />
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  {[
                    { label: 'Total Points', value: 450, icon: <Star className="h-5 w-5" /> },
                    { label: 'Current Streak', value: 24, icon: <Zap className="h-5 w-5" /> },
                    { label: 'Level', value: 12, icon: <Award className="h-5 w-5" /> },
                    { label: 'Rank', value: '#142', icon: <Users className="h-5 w-5" /> },
                  ].map((stat) => (
                    <div key={stat.label} className="flex flex-col items-center p-4 rounded-lg border text-center">
                      <div className="p-2 bg-purple-100 text-purple-600 rounded-full mb-2">
                        {stat.icon}
                      </div>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics">
          <div className="grid gap-6">
            {/* Comparison Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Progress Comparison</CardTitle>
                <CardDescription>
                  Compare your progress with previous periods
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={healthMetrics.slice(0, 5)}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar
                        dataKey="currentValue"
                        name="Current"
                        fill="#3b82f6"
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar
                        dataKey="previousValue"
                        name="Previous"
                        fill="#94a3b8"
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar
                        dataKey="target"
                        name="Target"
                        fill="#10b981"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Milestones */}
            <Card>
              <CardHeader>
                <CardTitle>Milestones</CardTitle>
                <CardDescription>
                  Important milestones in your journey
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { date: 'Jan 15', title: 'Started Health Journey', description: 'Began tracking all metrics' },
                    { date: 'Jan 28', title: 'First 5kg Lost', description: 'Reached first weight loss milestone' },
                    { date: 'Feb 10', title: '30-day Workout Streak', description: 'Completed 30 consecutive workouts' },
                    { date: 'Feb 25', title: 'Sleep Quality Improved', description: 'Average sleep score reached 85+' },
                  ].map((milestone, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
                          {index + 1}
                        </div>
                        {index < 3 && (
                          <div className="w-0.5 h-12 bg-blue-200 mt-2" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold">{milestone.title}</div>
                        <div className="text-sm text-muted-foreground">
                          {milestone.description}
                        </div>
                        <div className="text-sm text-blue-600 font-medium mt-1">
                          {milestone.date}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Quickly manage your progress tracking
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto py-6 flex flex-col gap-2">
              <Download className="h-6 w-6" />
              <span>Export Data</span>
            </Button>
            <Button variant="outline" className="h-auto py-6 flex flex-col gap-2">
              <Share2 className="h-6 w-6" />
              <span>Share Progress</span>
            </Button>
            <Button variant="outline" className="h-auto py-6 flex flex-col gap-2">
              <BellRing className="h-6 w-6" />
              <span>Set Reminders</span>
            </Button>
            <Button variant="outline" className="h-auto py-6 flex flex-col gap-2">
              <TargetIcon className="h-6 w-6" />
              <span>Set New Goal</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}