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
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  Moon,
  Sun,
  Bed,
  Clock,
  TrendingUp,
  TrendingDown,
  CalendarIcon,
  Plus,
  Target,
  Zap,
  Wind,
  Thermometer,
  Volume2,
  Coffee,
  Smartphone,
  Book,
  Heart,
  Brain,
  Activity,
  Battery,
  CheckCircle,
  Bell,
  Settings,
  Cloud,
  Star,
  MoreVertical,
  Edit,
  Trash2,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { format, subDays, addDays } from 'date-fns';

interface SleepSession {
  id: number;
  date: Date;
  sleepTime: string;
  wakeTime: string;
  duration: number;
  quality: 'poor' | 'fair' | 'good' | 'excellent';
  deepSleep: number;
  lightSleep: number;
  remSleep: number;
  awakeTime: number;
  sleepScore: number;
  notes?: string;
}

interface SleepGoal {
  targetDuration: number;
  targetBedtime: string;
  targetWakeTime: string;
  consistencyGoal: number;
}

interface SleepTip {
  id: number;
  title: string;
  description: string;
  category: 'routine' | 'environment' | 'lifestyle' | 'nutrition';
  icon: React.ReactNode;
}

export default function SleepPage() {
  const [sleepData, setSleepData] = useState<SleepSession[]>([
    {
      id: 1,
      date: new Date('2024-01-15'),
      sleepTime: '22:30',
      wakeTime: '06:30',
      duration: 8,
      quality: 'excellent',
      deepSleep: 2.5,
      lightSleep: 4,
      remSleep: 1.5,
      awakeTime: 0.2,
      sleepScore: 92,
      notes: 'Great sleep, felt refreshed',
    },
    {
      id: 2,
      date: new Date('2024-01-14'),
      sleepTime: '23:45',
      wakeTime: '07:00',
      duration: 7.25,
      quality: 'good',
      deepSleep: 2,
      lightSleep: 4,
      remSleep: 1.25,
      awakeTime: 0.3,
      sleepScore: 85,
    },
    {
      id: 3,
      date: new Date('2024-01-13'),
      sleepTime: '01:15',
      wakeTime: '08:30',
      duration: 7.25,
      quality: 'fair',
      deepSleep: 1.5,
      lightSleep: 4.5,
      remSleep: 1.25,
      awakeTime: 0.8,
      sleepScore: 72,
      notes: 'Went to bed too late',
    },
    {
      id: 4,
      date: new Date('2024-01-12'),
      sleepTime: '22:45',
      wakeTime: '06:45',
      duration: 8,
      quality: 'excellent',
      deepSleep: 2.8,
      lightSleep: 3.8,
      remSleep: 1.4,
      awakeTime: 0.1,
      sleepScore: 94,
    },
    {
      id: 5,
      date: new Date('2024-01-11'),
      sleepTime: '23:30',
      wakeTime: '07:15',
      duration: 7.75,
      quality: 'good',
      deepSleep: 2.2,
      lightSleep: 4.2,
      remSleep: 1.35,
      awakeTime: 0.3,
      sleepScore: 88,
    },
  ]);

  const [sleepGoal, setSleepGoal] = useState<SleepGoal>({
    targetDuration: 8,
    targetBedtime: '23:00',
    targetWakeTime: '07:00',
    consistencyGoal: 85,
  });

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [newSleepSession, setNewSleepSession] = useState({
    sleepTime: '23:00',
    wakeTime: '07:00',
    quality: 'good' as 'poor' | 'fair' | 'good' | 'excellent',
    notes: '',
  });

  const [isSleepTracking, setIsSleepTracking] = useState(false);
  const [trackingStartTime, setTrackingStartTime] = useState<Date | null>(null);
  const [trackingDuration, setTrackingDuration] = useState(0);

  // Statistics
  const [stats, setStats] = useState({
    avgDuration: 7.65,
    avgScore: 86.2,
    consistency: 78,
    streak: 4,
    bestScore: 94,
    sleepDebt: -0.35,
  });

  // Sleep tips
  const [sleepTips, setSleepTips] = useState<SleepTip[]>([
    {
      id: 1,
      title: 'Consistent Sleep Schedule',
      description: 'Go to bed and wake up at the same time every day',
      category: 'routine',
      icon: <Clock className="h-5 w-5" />,
    },
    {
      id: 2,
      title: 'Reduce Blue Light',
      description: 'Avoid screens 1 hour before bedtime',
      category: 'environment',
      icon: <Smartphone className="h-5 w-5" />,
    },
    {
      id: 3,
      title: 'Cool Room Temperature',
      description: 'Keep bedroom temperature between 60-67°F (15-19°C)',
      category: 'environment',
      icon: <Thermometer className="h-5 w-5" />,
    },
    {
      id: 4,
      title: 'Limit Caffeine',
      description: 'Avoid caffeine after 2 PM',
      category: 'nutrition',
      icon: <Coffee className="h-5 w-5" />,
    },
    {
      id: 5,
      title: 'Relaxing Bedtime Routine',
      description: 'Read a book or meditate before bed',
      category: 'routine',
      icon: <Book className="h-5 w-5" />,
    },
  ]);

  // Sleep stages data for pie chart
  const sleepStagesData = [
    { name: 'Deep Sleep', value: 2.5, color: '#3b82f6' },
    { name: 'Light Sleep', value: 4, color: '#60a5fa' },
    { name: 'REM Sleep', value: 1.5, color: '#9333ea' },
    { name: 'Awake', value: 0.2, color: '#f59e0b' },
  ];

  // Weekly sleep data for charts
  const weeklySleepData = [
    { day: 'Mon', duration: 7.5, score: 85 },
    { day: 'Tue', duration: 8, score: 92 },
    { day: 'Wed', duration: 6.5, score: 68 },
    { day: 'Thu', duration: 7.75, score: 88 },
    { day: 'Fri', duration: 7, score: 78 },
    { day: 'Sat', duration: 8.5, score: 94 },
    { day: 'Sun', duration: 7.25, score: 82 },
  ];

  // Sleep quality distribution
  const qualityData = [
    { quality: 'Excellent', days: 12, color: '#10b981' },
    { quality: 'Good', days: 8, color: '#60a5fa' },
    { quality: 'Fair', days: 6, color: '#f59e0b' },
    { quality: 'Poor', days: 4, color: '#ef4444' },
  ];

  // Timer for sleep tracking
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSleepTracking && trackingStartTime) {
      interval = setInterval(() => {
        const now = new Date();
        const diff = (now.getTime() - trackingStartTime.getTime()) / 1000 / 60; // minutes
        setTrackingDuration(diff);
      }, 60000); // Update every minute
    }
    return () => clearInterval(interval);
  }, [isSleepTracking, trackingStartTime]);

  const startSleepTracking = () => {
    setIsSleepTracking(true);
    setTrackingStartTime(new Date());
    setTrackingDuration(0);
  };

  const stopSleepTracking = () => {
    setIsSleepTracking(false);
    const newSession: SleepSession = {
      id: Date.now(),
      date: new Date(),
      sleepTime: trackingStartTime ? format(trackingStartTime, 'HH:mm') : '23:00',
      wakeTime: format(new Date(), 'HH:mm'),
      duration: Math.round(trackingDuration * 10) / 10,
      quality: calculateQuality(trackingDuration),
      deepSleep: Math.round(trackingDuration * 0.3 * 10) / 10,
      lightSleep: Math.round(trackingDuration * 0.5 * 10) / 10,
      remSleep: Math.round(trackingDuration * 0.2 * 10) / 10,
      awakeTime: 0.2,
      sleepScore: calculateSleepScore(trackingDuration),
    };

    setSleepData(prev => [newSession, ...prev]);
    updateStats();
    setTrackingStartTime(null);
    setTrackingDuration(0);
  };

  const calculateQuality = (duration: number): 'poor' | 'fair' | 'good' | 'excellent' => {
    if (duration >= 7.5) return 'excellent';
    if (duration >= 7) return 'good';
    if (duration >= 6) return 'fair';
    return 'poor';
  };

  const calculateSleepScore = (duration: number): number => {
    const baseScore = Math.min(100, (duration / 8) * 100);
    const consistencyBonus = Math.random() * 15;
    return Math.round(baseScore + consistencyBonus);
  };

  const updateStats = () => {
    const durations = sleepData.map(s => s.duration);
    const avgDuration = durations.reduce((a, b) => a + b, 0) / durations.length;
    const scores = sleepData.map(s => s.sleepScore);
    const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;

    setStats(prev => ({
      ...prev,
      avgDuration: Math.round(avgDuration * 100) / 100,
      avgScore: Math.round(avgScore * 10) / 10,
      streak: prev.streak + 1,
    }));
  };

  const handleAddSleepSession = () => {
    const duration = calculateDuration(newSleepSession.sleepTime, newSleepSession.wakeTime);
    const newSession: SleepSession = {
      id: Date.now(),
      date: new Date(),
      sleepTime: newSleepSession.sleepTime,
      wakeTime: newSleepSession.wakeTime,
      duration,
      quality: newSleepSession.quality,
      deepSleep: Math.round(duration * 0.3 * 10) / 10,
      lightSleep: Math.round(duration * 0.5 * 10) / 10,
      remSleep: Math.round(duration * 0.2 * 10) / 10,
      awakeTime: 0.2,
      sleepScore: calculateSleepScore(duration),
      notes: newSleepSession.notes,
    };

    setSleepData(prev => [newSession, ...prev]);
    updateStats();
    setNewSleepSession({
      sleepTime: '23:00',
      wakeTime: '07:00',
      quality: 'good',
      notes: '',
    });
  };

  const calculateDuration = (sleepTime: string, wakeTime: string): number => {
    const [sleepHour, sleepMinute] = sleepTime.split(':').map(Number);
    const [wakeHour, wakeMinute] = wakeTime.split(':').map(Number);
    
    let sleepDate = new Date();
    sleepDate.setHours(sleepHour, sleepMinute, 0);
    
    let wakeDate = new Date();
    wakeDate.setHours(wakeHour, wakeMinute, 0);
    
    // If wake time is earlier than sleep time, add a day
    if (wakeDate < sleepDate) {
      wakeDate.setDate(wakeDate.getDate() + 1);
    }
    
    const diffMs = wakeDate.getTime() - sleepDate.getTime();
    const diffHours = diffMs / (1000 * 60 * 60);
    return Math.round(diffHours * 10) / 10;
  };

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'excellent': return 'bg-green-500 text-green-50';
      case 'good': return 'bg-blue-500 text-blue-50';
      case 'fair': return 'bg-yellow-500 text-yellow-50';
      case 'poor': return 'bg-red-500 text-red-50';
      default: return 'bg-gray-500 text-gray-50';
    }
  };

  const formatDuration = (hours: number) => {
    const wholeHours = Math.floor(hours);
    const minutes = Math.round((hours - wholeHours) * 60);
    return `${wholeHours}h ${minutes}m`;
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Sleep Tracker</h1>
          <p className="text-muted-foreground">
            Monitor your sleep patterns and improve sleep quality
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
          <Button
            onClick={isSleepTracking ? stopSleepTracking : startSleepTracking}
            variant={isSleepTracking ? "destructive" : "default"}
          >
            {isSleepTracking ? (
              <>
                <Sun className="mr-2 h-4 w-4" />
                Stop Tracking
              </>
            ) : (
              <>
                <Moon className="mr-2 h-4 w-4" />
                Start Sleep Tracking
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Sleep Duration</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.avgDuration}h</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {stats.sleepDebt > 0 ? (
                <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
              ) : (
                <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
              )}
              {Math.abs(stats.sleepDebt)}h {stats.sleepDebt > 0 ? 'deficit' : 'surplus'}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Sleep Score</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.avgScore}/100</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <Star className="mr-1 h-3 w-3 fill-yellow-400 text-yellow-400" />
              Best: {stats.bestScore}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Consistency</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.consistency}%</div>
            <Progress value={stats.consistency} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.streak} days</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <Zap className="mr-1 h-3 w-3 text-yellow-500" />
              Keep going! 🔥
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sleep Tracking Card */}
      {isSleepTracking && (
        <Card className="border-2 border-primary">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Moon className="h-5 w-5 text-primary" />
                  Sleep Tracking Active
                </CardTitle>
                <CardDescription>
                  Started at {trackingStartTime ? format(trackingStartTime, 'HH:mm') : '--:--'}
                </CardDescription>
              </div>
              <div className="text-3xl font-bold font-mono">
                {Math.floor(trackingDuration / 60)}h {(trackingDuration % 60).toFixed(0)}m
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-1 space-y-2">
                  <Label>Sleep Stages Estimate</Label>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="p-3 bg-blue-50 rounded-lg text-center">
                      <div className="text-sm text-blue-600">Deep Sleep</div>
                      <div className="text-lg font-bold">
                        {Math.round(trackingDuration * 0.3 * 10) / 10}h
                      </div>
                    </div>
                    <div className="p-3 bg-blue-100 rounded-lg text-center">
                      <div className="text-sm text-blue-700">Light Sleep</div>
                      <div className="text-lg font-bold">
                        {Math.round(trackingDuration * 0.5 * 10) / 10}h
                      </div>
                    </div>
                    <div className="p-3 bg-purple-50 rounded-lg text-center">
                      <div className="text-sm text-purple-600">REM Sleep</div>
                      <div className="text-lg font-bold">
                        {Math.round(trackingDuration * 0.2 * 10) / 10}h
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Estimated Sleep Score</span>
                  <span className="font-semibold">
                    {calculateSleepScore(trackingDuration)}/100
                  </span>
                </div>
                <Progress value={calculateSleepScore(trackingDuration)} />
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={stopSleepTracking} variant="destructive" className="w-full">
              <Sun className="mr-2 h-4 w-4" />
              Stop Tracking & Save Session
            </Button>
          </CardFooter>
        </Card>
      )}

      {/* Main Content */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analysis">Sleep Analysis</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
          <TabsTrigger value="goals">Goals & Tips</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Sleep Duration Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Sleep Duration This Week</CardTitle>
                <CardDescription>
                  Hours of sleep per night
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={weeklySleepData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="duration"
                        stroke="#3b82f6"
                        fill="#3b82f6"
                        fillOpacity={0.2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Sleep Score Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Sleep Quality Score</CardTitle>
                <CardDescription>
                  Daily sleep score out of 100
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={weeklySleepData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="day" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="score"
                        stroke="#10b981"
                        strokeWidth={2}
                        dot={{ r: 4 }}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Sleep Stages */}
            <Card>
              <CardHeader>
                <CardTitle>Sleep Stages</CardTitle>
                <CardDescription>
                  Last night's sleep composition
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={sleepStagesData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {sleepStagesData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {sleepStagesData.map((stage) => (
                    <div key={stage.name} className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: stage.color }}
                      />
                      <span className="text-sm">{stage.name}</span>
                      <span className="text-sm font-semibold ml-auto">
                        {stage.value}h
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Add Sleep */}
            <Card>
              <CardHeader>
                <CardTitle>Log Sleep Manually</CardTitle>
                <CardDescription>
                  Add a sleep session manually
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="sleep-time">Sleep Time</Label>
                    <Input
                      id="sleep-time"
                      type="time"
                      value={newSleepSession.sleepTime}
                      onChange={(e) => setNewSleepSession({ ...newSleepSession, sleepTime: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="wake-time">Wake Time</Label>
                    <Input
                      id="wake-time"
                      type="time"
                      value={newSleepSession.wakeTime}
                      onChange={(e) => setNewSleepSession({ ...newSleepSession, wakeTime: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Sleep Quality</Label>
                  <Select
                    value={newSleepSession.quality}
                    onValueChange={(value) => setNewSleepSession({ ...newSleepSession, quality: value as any })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="excellent">Excellent</SelectItem>
                      <SelectItem value="good">Good</SelectItem>
                      <SelectItem value="fair">Fair</SelectItem>
                      <SelectItem value="poor">Poor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Notes (Optional)</Label>
                  <Input
                    id="notes"
                    placeholder="How did you feel?"
                    value={newSleepSession.notes}
                    onChange={(e) => setNewSleepSession({ ...newSleepSession, notes: e.target.value })}
                  />
                </div>

                <div className="p-3 bg-muted rounded-lg">
                  <div className="text-sm font-medium mb-1">Estimated Sleep</div>
                  <div className="text-2xl font-bold">
                    {calculateDuration(newSleepSession.sleepTime, newSleepSession.wakeTime)} hours
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button onClick={handleAddSleepSession} className="w-full">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Sleep Session
                </Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>

        {/* Analysis Tab */}
        <TabsContent value="analysis">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Sleep Quality Distribution</CardTitle>
                <CardDescription>
                  Distribution of sleep quality over last 30 days
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={qualityData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="quality" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="days" radius={[4, 4, 0, 0]}>
                        {qualityData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Sleep Patterns</CardTitle>
                <CardDescription>
                  Your typical sleep and wake times
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Average Bedtime</span>
                      <span className="font-semibold">23:15</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 w-3/4" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Average Wake Time</span>
                      <span className="font-semibold">07:10</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 w-4/5" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Sleep Consistency</span>
                      <span className="font-semibold">{stats.consistency}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500" style={{ width: `${stats.consistency}%` }} />
                    </div>
                  </div>

                  <Separator className="my-4" />

                  <div className="space-y-3">
                    <h4 className="font-medium">Key Insights</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>You sleep best when going to bed before 11 PM</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Weekend sleep duration is 1.2 hours longer than weekdays</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-yellow-500" />
                        <span>Try to reduce screen time 30 minutes before bed</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Sleep Impact Factors</CardTitle>
                <CardDescription>
                  Factors affecting your sleep quality
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { factor: 'Caffeine Intake', impact: -15, icon: <Coffee className="h-5 w-5" /> },
                    { factor: 'Evening Exercise', impact: 12, icon: <Activity className="h-5 w-5" /> },
                    { factor: 'Screen Time', impact: -25, icon: <Smartphone className="h-5 w-5" /> },
                    { factor: 'Room Temperature', impact: 8, icon: <Thermometer className="h-5 w-5" /> },
                    { factor: 'Stress Level', impact: -20, icon: <Brain className="h-5 w-5" /> },
                    { factor: 'Consistent Schedule', impact: 30, icon: <Clock className="h-5 w-5" /> },
                    { factor: 'Evening Meal', impact: -10, icon: <Bed className="h-5 w-5" /> },
                    { factor: 'Relaxation', impact: 18, icon: <Wind className="h-5 w-5" /> },
                  ].map((item) => (
                    <div
                      key={item.factor}
                      className="flex flex-col items-center p-4 rounded-lg border text-center"
                    >
                      <div className={cn(
                        "p-2 rounded-full mb-2",
                        item.impact > 0 ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                      )}>
                        {item.icon}
                      </div>
                      <div className="text-sm font-medium mb-1">{item.factor}</div>
                      <div className={cn(
                        "text-lg font-bold",
                        item.impact > 0 ? "text-green-600" : "text-red-600"
                      )}>
                        {item.impact > 0 ? '+' : ''}{item.impact}%
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Sleep History</CardTitle>
              <CardDescription>
                Your recorded sleep sessions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Sleep Time</TableHead>
                    <TableHead>Wake Time</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Quality</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sleepData.map((session) => (
                    <TableRow key={session.id}>
                      <TableCell className="font-medium">
                        {format(session.date, 'MMM d, yyyy')}
                      </TableCell>
                      <TableCell>{session.sleepTime}</TableCell>
                      <TableCell>{session.wakeTime}</TableCell>
                      <TableCell>{session.duration}h</TableCell>
                      <TableCell>
                        <Badge className={getQualityColor(session.quality)}>
                          {session.quality}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-green-500"
                              style={{ width: `${session.sleepScore}%` }}
                            />
                          </div>
                          <span className="font-medium">{session.sleepScore}</span>
                        </div>
                      </TableCell>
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

        {/* Goals & Tips Tab */}
        <TabsContent value="goals">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Sleep Goals</CardTitle>
                <CardDescription>
                  Set and track your sleep improvement goals
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <Label>Target Sleep Duration</Label>
                      <span className="text-sm font-semibold">{sleepGoal.targetDuration}h</span>
                    </div>
                    <Slider
                      value={[sleepGoal.targetDuration]}
                      min={6}
                      max={10}
                      step={0.5}
                      onValueChange={([value]) => setSleepGoal({ ...sleepGoal, targetDuration: value })}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Target Bedtime</Label>
                      <Input
                        type="time"
                        value={sleepGoal.targetBedtime}
                        onChange={(e) => setSleepGoal({ ...sleepGoal, targetBedtime: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Target Wake Time</Label>
                      <Input
                        type="time"
                        value={sleepGoal.targetWakeTime}
                        onChange={(e) => setSleepGoal({ ...sleepGoal, targetWakeTime: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <Label>Consistency Goal</Label>
                      <span className="text-sm font-semibold">{sleepGoal.consistencyGoal}%</span>
                    </div>
                    <Slider
                      value={[sleepGoal.consistencyGoal]}
                      min={50}
                      max={100}
                      step={5}
                      onValueChange={([value]) => setSleepGoal({ ...sleepGoal, consistencyGoal: value })}
                    />
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <h4 className="font-medium">Goal Progress</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Duration Goal</span>
                        <span>{stats.avgDuration}/{sleepGoal.targetDuration}h</span>
                      </div>
                      <Progress value={(stats.avgDuration / sleepGoal.targetDuration) * 100} />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Consistency Goal</span>
                        <span>{stats.consistency}/{sleepGoal.consistencyGoal}%</span>
                      </div>
                      <Progress value={stats.consistency} />
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">
                  <Target className="mr-2 h-4 w-4" />
                  Save Goals
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Sleep Improvement Tips</CardTitle>
                <CardDescription>
                  Science-backed tips for better sleep
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {sleepTips.map((tip) => (
                  <div
                    key={tip.id}
                    className="flex items-start gap-3 p-4 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer"
                  >
                    <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                      {tip.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium mb-1">{tip.title}</div>
                      <div className="text-sm text-muted-foreground">
                        {tip.description}
                      </div>
                      <Badge variant="outline" className="mt-2">
                        {tip.category}
                      </Badge>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Sleep Benefits</CardTitle>
                <CardDescription>
                  How good sleep improves your health
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    {
                      icon: <Brain className="h-6 w-6" />,
                      title: 'Brain Function',
                      description: 'Improves memory and cognitive performance',
                      color: 'bg-purple-100 text-purple-600',
                    },
                    {
                      icon: <Heart className="h-6 w-6" />,
                      title: 'Heart Health',
                      description: 'Reduces risk of heart disease',
                      color: 'bg-red-100 text-red-600',
                    },
                    {
                      icon: <Battery className="h-6 w-6" />,
                      title: 'Energy Levels',
                      description: 'Boosts daytime energy and focus',
                      color: 'bg-green-100 text-green-600',
                    },
                    {
                      icon: <Activity className="h-6 w-6" />,
                      title: 'Immune System',
                      description: 'Strengthens immune response',
                      color: 'bg-blue-100 text-blue-600',
                    },
                  ].map((benefit, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center p-4 rounded-lg border text-center"
                    >
                      <div className={`p-3 rounded-full ${benefit.color} mb-3`}>
                        {benefit.icon}
                      </div>
                      <div className="font-medium mb-1">{benefit.title}</div>
                      <div className="text-sm text-muted-foreground">
                        {benefit.description}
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
          <CardTitle>Sleep Tools</CardTitle>
          <CardDescription>
            Tools to help improve your sleep
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto py-6 flex flex-col gap-2">
              <Bell className="h-6 w-6" />
              <span>Bedtime Reminder</span>
            </Button>
            <Button variant="outline" className="h-auto py-6 flex flex-col gap-2">
              <Wind className="h-6 w-6" />
              <span>White Noise</span>
            </Button>
            <Button variant="outline" className="h-auto py-6 flex flex-col gap-2">
              <Book className="h-6 w-6" />
              <span>Sleep Stories</span>
            </Button>
            <Button variant="outline" className="h-auto py-6 flex flex-col gap-2">
              <Settings className="h-6 w-6" />
              <span>Sleep Settings</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}