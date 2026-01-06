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
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import {
  Bell,
  User,
  Shield,
  Palette,
  Globe,
  BellRing,
  Mail,
  Smartphone,
  Lock,
  Eye,
  EyeOff,
  Trash2,
  Download,
  Upload,
  Database,
  HardDrive,
  Users,
  Share2,
  HelpCircle,
  Info,
  Moon,
  Sun,
  LogOut,
  ChevronRight,
  Check,
  X,
  AlertTriangle,
  Key,
  Clock,
  Calendar,
  Ruler,
  Weight,
  Heart,
  Activity,
  Trophy,
  Target,
  Zap,
  Languages,
  Volume2,
  Vibrate,
  Apple,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('account');
  const [profileData, setProfileData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    bio: 'Fitness enthusiast and health tracker',
    location: 'New York, USA',
    birthday: '1990-05-15',
    gender: 'male',
    height: 175,
    weight: 72,
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    workoutReminders: true,
    mealReminders: false,
    sleepReminders: true,
    progressReports: true,
    promotionalEmails: false,
    weeklyDigest: true,
  });

  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'friends',
    showWeight: true,
    showAge: false,
    showActivity: true,
    showAchievements: true,
    allowFriendRequests: true,
    showOnLeaderboards: true,
    dataSharing: false,
  });

  const [appSettings, setAppSettings] = useState({
    theme: 'system',
    language: 'en',
    measurementUnits: 'metric',
    autoSync: true,
    dataBackup: true,
    vibration: true,
    sounds: true,
    hapticFeedback: true,
  });

  const [healthGoals, setHealthGoals] = useState({
    dailySteps: 10000,
    dailyCalories: 2000,
    sleepDuration: 8,
    workoutDays: 5,
    waterIntake: 2500,
    weightTarget: 68,
  });

  const [connectedDevices, setConnectedDevices] = useState([
    { id: 1, name: 'Apple Watch', type: 'watch', connected: true, lastSync: '2 hours ago' },
    { id: 2, name: 'Fitbit Charge 5', type: 'fitness-tracker', connected: true, lastSync: '1 day ago' },
    { id: 3, name: 'Withings Scale', type: 'scale', connected: false, lastSync: '1 week ago' },
    { id: 4, name: 'Google Fit', type: 'app', connected: true, lastSync: '5 minutes ago' },
  ]);

  const [accountUsage, setAccountUsage] = useState({
    storageUsed: 2.3,
    storageTotal: 10,
    dataPoints: 12500,
    lastBackup: '2024-01-20',
    accountCreated: '2023-06-15',
  });

  const handleProfileUpdate = (field: string, value: string | number) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleNotificationToggle = (field: string) => {
    setNotificationSettings(prev => ({ ...prev, [field]: !prev[field as keyof typeof prev] }));
  };

  const handlePrivacyToggle = (field: string) => {
    setPrivacySettings(prev => ({ ...prev, [field]: !prev[field as keyof typeof prev] }));
  };

  const handleAppSettingChange = (field: string, value: string | boolean) => {
    setAppSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleHealthGoalChange = (field: string, value: number) => {
    setHealthGoals(prev => ({ ...prev, [field]: value }));
  };

  const toggleDeviceConnection = (id: number) => {
    setConnectedDevices(prev =>
      prev.map(device =>
        device.id === id ? { ...device, connected: !device.connected } : device
      )
    );
  };

  const SettingSection = ({ title, description, children, icon: Icon }: any) => (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 text-primary rounded-lg">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      {children}
    </div>
  );

  const SettingItem = ({ title, description, children }: any) => (
    <div className="flex items-center justify-between py-4">
      <div className="space-y-0.5">
        <Label className="font-medium">{title}</Label>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {children}
    </div>
  );

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">
            Manage your account, preferences, and privacy
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Data
          </Button>
          <Button>
            <Check className="mr-2 h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid grid-cols-2 lg:grid-cols-5">
          <TabsTrigger value="account">
            <User className="mr-2 h-4 w-4" />
            Account
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="mr-2 h-4 w-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="privacy">
            <Shield className="mr-2 h-4 w-4" />
            Privacy
          </TabsTrigger>
          <TabsTrigger value="appearance">
            <Palette className="mr-2 h-4 w-4" />
            Appearance
          </TabsTrigger>
          <TabsTrigger value="health">
            <Heart className="mr-2 h-4 w-4" />
            Health Goals
          </TabsTrigger>
        </TabsList>

        {/* Account Tab */}
        <TabsContent value="account" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Profile Information */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>
                  Update your personal information and preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src="/avatar.jpg" alt="Profile" />
                    <AvatarFallback className="text-2xl">JD</AvatarFallback>
                  </Avatar>
                  <div className="space-y-2 flex-1">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={profileData.name}
                        onChange={(e) => handleProfileUpdate('name', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="bio">Bio</Label>
                      <Input
                        id="bio"
                        value={profileData.bio}
                        onChange={(e) => handleProfileUpdate('bio', e.target.value)}
                        placeholder="Tell us about yourself"
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profileData.email}
                      onChange={(e) => handleProfileUpdate('email', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={profileData.phone}
                      onChange={(e) => handleProfileUpdate('phone', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={profileData.location}
                      onChange={(e) => handleProfileUpdate('location', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="birthday">Birthday</Label>
                    <Input
                      id="birthday"
                      type="date"
                      value={profileData.birthday}
                      onChange={(e) => handleProfileUpdate('birthday', e.target.value)}
                    />
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium">Health Metrics</h4>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="height">Height</Label>
                        <span className="text-sm text-muted-foreground">
                          {profileData.height} cm
                        </span>
                      </div>
                      <Slider
                        id="height"
                        value={[profileData.height]}
                        min={100}
                        max={250}
                        step={1}
                        onValueChange={([value]) => handleProfileUpdate('height', value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="weight">Weight</Label>
                        <span className="text-sm text-muted-foreground">
                          {profileData.weight} kg
                        </span>
                      </div>
                      <Slider
                        id="weight"
                        value={[profileData.weight]}
                        min={30}
                        max={200}
                        step={0.5}
                        onValueChange={([value]) => handleProfileUpdate('weight', value)}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Account Status */}
            <Card>
              <CardHeader>
                <CardTitle>Account Status</CardTitle>
                <CardDescription>Your account details and usage</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Storage Usage</span>
                      <span>
                        {accountUsage.storageUsed}GB / {accountUsage.storageTotal}GB
                      </span>
                    </div>
                    <Progress
                      value={(accountUsage.storageUsed / accountUsage.storageTotal) * 100}
                    />
                  </div>

                  <div className="grid gap-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Data Points</span>
                      <span className="font-medium">
                        {accountUsage.dataPoints.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Last Backup</span>
                      <span className="font-medium">{accountUsage.lastBackup}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Account Created</span>
                      <span className="font-medium">{accountUsage.accountCreated}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Account Type</span>
                      <Badge variant="outline">Premium</Badge>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium">Connected Devices</h4>
                  <div className="space-y-3">
                    {connectedDevices.map((device) => (
                      <div
                        key={device.id}
                        className="flex items-center justify-between p-3 rounded-lg border"
                      >
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            "p-2 rounded-lg",
                            device.connected
                              ? "bg-green-100 text-green-600"
                              : "bg-gray-100 text-gray-400"
                          )}>
                            <Activity className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="font-medium">{device.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {device.connected ? 'Connected' : 'Disconnected'}
                            </div>
                          </div>
                        </div>
                        <Switch
                          checked={device.connected}
                          onCheckedChange={() => toggleDeviceConnection(device.id)}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="w-full">
                        <Key className="mr-2 h-4 w-4" />
                        Change Password
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Change Password</DialogTitle>
                        <DialogDescription>
                          Enter your current and new password
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="current-password">Current Password</Label>
                          <Input id="current-password" type="password" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="new-password">New Password</Label>
                          <Input id="new-password" type="password" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="confirm-password">Confirm New Password</Label>
                          <Input id="confirm-password" type="password" />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button>Update Password</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>

                  <Button variant="outline" className="w-full">
                    <Upload className="mr-2 h-4 w-4" />
                    Import Data
                  </Button>

                  <Button variant="destructive" className="w-full">
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign Out
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Advanced Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Advanced Settings</CardTitle>
              <CardDescription>Manage your data and account preferences</CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="data-management">
                  <AccordionTrigger>Data Management</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">Auto Backup</div>
                          <div className="text-sm text-muted-foreground">
                            Automatically backup your data daily
                          </div>
                        </div>
                        <Switch
                          checked={appSettings.dataBackup}
                          onCheckedChange={(checked) => handleAppSettingChange('dataBackup', checked)}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">Auto Sync</div>
                          <div className="text-sm text-muted-foreground">
                            Sync data automatically with connected devices
                          </div>
                        </div>
                        <Switch
                          checked={appSettings.autoSync}
                          onCheckedChange={(checked) => handleAppSettingChange('autoSync', checked)}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <Button variant="outline">
                          <Download className="mr-2 h-4 w-4" />
                          Export All Data
                        </Button>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="destructive">
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete Account
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-2">
                                <AlertTriangle className="h-5 w-5 text-red-500" />
                                Delete Account
                              </DialogTitle>
                              <DialogDescription>
                                This action cannot be undone. All your data will be permanently deleted.
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                                <div className="font-medium text-red-700">Warning</div>
                                <div className="text-sm text-red-600 mt-1">
                                  Deleting your account will remove all your health data, workout history, and progress. This action is irreversible.
                                </div>
                              </div>
                              <Input
                                placeholder="Type 'DELETE' to confirm"
                                className="mt-4"
                              />
                            </div>
                            <DialogFooter>
                              <Button variant="destructive">Delete Account</Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="subscription">
                  <AccordionTrigger>Subscription</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-lg border">
                        <div>
                          <div className="font-medium">Premium Plan</div>
                          <div className="text-sm text-muted-foreground">
                            Renews on Feb 28, 2024
                          </div>
                        </div>
                        <Badge variant="outline">Active</Badge>
                      </div>
                      <Button className="w-full">Manage Subscription</Button>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>
                Choose what notifications you want to receive
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <SettingSection
                title="General Notifications"
                description="Manage your general notification settings"
                icon={BellRing}
              >
                <div className="space-y-4">
                  <SettingItem
                    title="Email Notifications"
                    description="Receive notifications via email"
                  >
                    <Switch
                      checked={notificationSettings.emailNotifications}
                      onCheckedChange={() => handleNotificationToggle('emailNotifications')}
                    />
                  </SettingItem>
                  <SettingItem
                    title="Push Notifications"
                    description="Receive push notifications on your device"
                  >
                    <Switch
                      checked={notificationSettings.pushNotifications}
                      onCheckedChange={() => handleNotificationToggle('pushNotifications')}
                    />
                  </SettingItem>
                  <SettingItem
                    title="Weekly Digest"
                    description="Get a weekly summary of your progress"
                  >
                    <Switch
                      checked={notificationSettings.weeklyDigest}
                      onCheckedChange={() => handleNotificationToggle('weeklyDigest')}
                    />
                  </SettingItem>
                  <SettingItem
                    title="Promotional Emails"
                    description="Receive emails about new features and offers"
                  >
                    <Switch
                      checked={notificationSettings.promotionalEmails}
                      onCheckedChange={() => handleNotificationToggle('promotionalEmails')}
                    />
                  </SettingItem>
                </div>
              </SettingSection>

              <Separator />

              <SettingSection
                title="Health & Fitness Reminders"
                description="Set reminders for your health and fitness activities"
                icon={Activity}
              >
                <div className="space-y-4">
                  <SettingItem
                    title="Workout Reminders"
                    description="Remind me to workout"
                  >
                    <Switch
                      checked={notificationSettings.workoutReminders}
                      onCheckedChange={() => handleNotificationToggle('workoutReminders')}
                    />
                  </SettingItem>
                  <SettingItem
                    title="Meal Reminders"
                    description="Remind me to log meals"
                  >
                    <Switch
                      checked={notificationSettings.mealReminders}
                      onCheckedChange={() => handleNotificationToggle('mealReminders')}
                    />
                  </SettingItem>
                  <SettingItem
                    title="Sleep Reminders"
                    description="Remind me about bedtime"
                  >
                    <Switch
                      checked={notificationSettings.sleepReminders}
                      onCheckedChange={() => handleNotificationToggle('sleepReminders')}
                    />
                  </SettingItem>
                  <SettingItem
                    title="Progress Reports"
                    description="Send me progress updates"
                  >
                    <Switch
                      checked={notificationSettings.progressReports}
                      onCheckedChange={() => handleNotificationToggle('progressReports')}
                    />
                  </SettingItem>
                </div>
              </SettingSection>

              <Separator />

              <SettingSection
                title="Notification Sounds & Vibration"
                description="Customize how notifications alert you"
                icon={Volume2}
              >
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Notification Sound</Label>
                    <Select
                      value="default"
                      onValueChange={() => {}}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select sound" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="default">Default</SelectItem>
                        <SelectItem value="chime">Chime</SelectItem>
                        <SelectItem value="bell">Bell</SelectItem>
                        <SelectItem value="beep">Beep</SelectItem>
                        <SelectItem value="none">None</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <SettingItem
                    title="Vibration"
                    description="Vibrate on notifications"
                  >
                    <Switch
                      checked={appSettings.vibration}
                      onCheckedChange={(checked) => handleAppSettingChange('vibration', checked)}
                    />
                  </SettingItem>
                  <SettingItem
                    title="Sounds"
                    description="Play sounds for notifications"
                  >
                    <Switch
                      checked={appSettings.sounds}
                      onCheckedChange={(checked) => handleAppSettingChange('sounds', checked)}
                    />
                  </SettingItem>
                </div>
              </SettingSection>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Privacy Tab */}
        <TabsContent value="privacy" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Privacy Settings</CardTitle>
              <CardDescription>
                Control your privacy and data sharing preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <SettingSection
                title="Profile Privacy"
                description="Control who can see your profile information"
                icon={Users}
              >
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Profile Visibility</Label>
                    <Select
                      value={privacySettings.profileVisibility}
                      onValueChange={(value) => setPrivacySettings(prev => ({ ...prev, profileVisibility: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">Public</SelectItem>
                        <SelectItem value="friends">Friends Only</SelectItem>
                        <SelectItem value="private">Private</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-4">
                    <SettingItem
                      title="Show Weight"
                      description="Allow others to see your weight"
                    >
                      <Switch
                        checked={privacySettings.showWeight}
                        onCheckedChange={() => handlePrivacyToggle('showWeight')}
                      />
                    </SettingItem>
                    <SettingItem
                      title="Show Age"
                      description="Allow others to see your age"
                    >
                      <Switch
                        checked={privacySettings.showAge}
                        onCheckedChange={() => handlePrivacyToggle('showAge')}
                      />
                    </SettingItem>
                    <SettingItem
                      title="Show Activity"
                      description="Share your workout activity"
                    >
                      <Switch
                        checked={privacySettings.showActivity}
                        onCheckedChange={() => handlePrivacyToggle('showActivity')}
                      />
                    </SettingItem>
                    <SettingItem
                      title="Show Achievements"
                      description="Share your achievements"
                    >
                      <Switch
                        checked={privacySettings.showAchievements}
                        onCheckedChange={() => handlePrivacyToggle('showAchievements')}
                      />
                    </SettingItem>
                  </div>
                </div>
              </SettingSection>

              <Separator />

              <SettingSection
                title="Social Settings"
                description="Manage your social interactions"
                icon={Share2}
              >
                <div className="space-y-4">
                  <SettingItem
                    title="Allow Friend Requests"
                    description="Allow others to send you friend requests"
                  >
                    <Switch
                      checked={privacySettings.allowFriendRequests}
                      onCheckedChange={() => handlePrivacyToggle('allowFriendRequests')}
                    />
                  </SettingItem>
                  <SettingItem
                    title="Show on Leaderboards"
                    description="Include your stats on public leaderboards"
                  >
                    <Switch
                      checked={privacySettings.showOnLeaderboards}
                      onCheckedChange={() => handlePrivacyToggle('showOnLeaderboards')}
                    />
                  </SettingItem>
                </div>
              </SettingSection>

              <Separator />

              <SettingSection
                title="Data Sharing"
                description="Control how your data is shared for research and improvement"
                icon={Database}
              >
                <div className="space-y-4">
                  <SettingItem
                    title="Share Anonymous Data"
                    description="Share anonymous data to help improve health research"
                  >
                    <Switch
                      checked={privacySettings.dataSharing}
                      onCheckedChange={() => handlePrivacyToggle('dataSharing')}
                    />
                  </SettingItem>
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="flex items-start gap-3">
                      <Info className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div className="text-sm text-muted-foreground">
                        Anonymous data sharing helps researchers understand health trends and improve the app. Your personal information is never shared.
                      </div>
                    </div>
                  </div>
                </div>
              </SettingSection>

              <Separator />

              <SettingSection
                title="Data Export & Control"
                description="Manage your data export and control options"
                icon={Download}
              >
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      Export All Data
                    </Button>
                    <Button variant="outline">
                      <Eye className="mr-2 h-4 w-4" />
                      View Data
                    </Button>
                  </div>
                </div>
              </SettingSection>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Appearance Tab */}
        <TabsContent value="appearance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Appearance Settings</CardTitle>
              <CardDescription>
                Customize how the app looks and feels
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <SettingSection
                title="Theme"
                description="Choose your preferred theme"
                icon={Palette}
              >
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { value: 'light', label: 'Light', icon: Sun },
                    { value: 'dark', label: 'Dark', icon: Moon },
                    { value: 'system', label: 'System', icon: Smartphone },
                  ].map((theme) => (
                    <button
                      key={theme.value}
                      onClick={() => handleAppSettingChange('theme', theme.value)}
                      className={cn(
                        "flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all",
                        appSettings.theme === theme.value
                          ? "border-primary bg-primary/5"
                          : "border-muted hover:border-muted-foreground/50"
                      )}
                    >
                      <theme.icon className="h-6 w-6 mb-2" />
                      <span className="font-medium">{theme.label}</span>
                    </button>
                  ))}
                </div>
              </SettingSection>

              <Separator />

              <SettingSection
                title="Language & Region"
                description="Choose your language and regional settings"
                icon={Globe}
              >
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Language</Label>
                    <Select
                      value={appSettings.language}
                      onValueChange={(value) => handleAppSettingChange('language', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="es">Spanish</SelectItem>
                        <SelectItem value="fr">French</SelectItem>
                        <SelectItem value="de">German</SelectItem>
                        <SelectItem value="zh">Chinese</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Measurement Units</Label>
                    <Select
                      value={appSettings.measurementUnits}
                      onValueChange={(value) => handleAppSettingChange('measurementUnits', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="metric">Metric (kg, cm)</SelectItem>
                        <SelectItem value="imperial">Imperial (lbs, ft)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </SettingSection>

              <Separator />

              <SettingSection
                title="Haptic Feedback"
                description="Customize haptic feedback settings"
                icon={Vibrate}
              >
                <div className="space-y-4">
                  <SettingItem
                    title="Haptic Feedback"
                    description="Enable haptic feedback for interactions"
                  >
                    <Switch
                      checked={appSettings.hapticFeedback}
                      onCheckedChange={(checked) => handleAppSettingChange('hapticFeedback', checked)}
                    />
                  </SettingItem>
                  <div className="space-y-2">
                    <Label>Feedback Strength</Label>
                    <Slider
                      defaultValue={[50]}
                      max={100}
                      step={1}
                      className="mt-2"
                    />
                  </div>
                </div>
              </SettingSection>

              <Separator />

              <SettingSection
                title="Accessibility"
                description="Accessibility settings for better usability"
                icon={Eye}
              >
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Font Size</Label>
                    <Select defaultValue="medium">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="small">Small</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="large">Large</SelectItem>
                        <SelectItem value="xlarge">Extra Large</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <SettingItem
                    title="High Contrast Mode"
                    description="Increase contrast for better visibility"
                  >
                    <Switch />
                  </SettingItem>
                  <SettingItem
                    title="Reduce Motion"
                    description="Reduce animations and motion effects"
                  >
                    <Switch />
                  </SettingItem>
                </div>
              </SettingSection>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Health Goals Tab */}
        <TabsContent value="health" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Health Goals & Targets</CardTitle>
              <CardDescription>
                Set and customize your health and fitness goals
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <SettingSection
                title="Fitness Goals"
                description="Set your daily and weekly fitness targets"
                icon={Target}
              >
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Daily Steps</Label>
                      <span className="text-sm font-medium">
                        {healthGoals.dailySteps.toLocaleString()} steps
                      </span>
                    </div>
                    <Slider
                      value={[healthGoals.dailySteps]}
                      min={1000}
                      max={20000}
                      step={500}
                      onValueChange={([value]) => handleHealthGoalChange('dailySteps', value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Workout Days per Week</Label>
                      <span className="text-sm font-medium">
                        {healthGoals.workoutDays} days
                      </span>
                    </div>
                    <Slider
                      value={[healthGoals.workoutDays]}
                      min={1}
                      max={7}
                      step={1}
                      onValueChange={([value]) => handleHealthGoalChange('workoutDays', value)}
                    />
                  </div>
                </div>
              </SettingSection>

              <Separator />

              <SettingSection
                title="Nutrition Goals"
                description="Set your daily nutrition targets"
                icon={Apple}
              >
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Daily Calories</Label>
                      <span className="text-sm font-medium">
                        {healthGoals.dailyCalories} kcal
                      </span>
                    </div>
                    <Slider
                      value={[healthGoals.dailyCalories]}
                      min={1200}
                      max={4000}
                      step={50}
                      onValueChange={([value]) => handleHealthGoalChange('dailyCalories', value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Daily Water Intake</Label>
                      <span className="text-sm font-medium">
                        {healthGoals.waterIntake} ml
                      </span>
                    </div>
                    <Slider
                      value={[healthGoals.waterIntake]}
                      min={1000}
                      max={5000}
                      step={100}
                      onValueChange={([value]) => handleHealthGoalChange('waterIntake', value)}
                    />
                  </div>
                </div>
              </SettingSection>

              <Separator />

              <SettingSection
                title="Health Targets"
                description="Set your health improvement targets"
                icon={Heart}
              >
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Target Weight</Label>
                      <span className="text-sm font-medium">
                        {healthGoals.weightTarget} kg
                      </span>
                    </div>
                    <Slider
                      value={[healthGoals.weightTarget]}
                      min={40}
                      max={150}
                      step={0.5}
                      onValueChange={([value]) => handleHealthGoalChange('weightTarget', value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Sleep Duration</Label>
                      <span className="text-sm font-medium">
                        {healthGoals.sleepDuration} hours
                      </span>
                    </div>
                    <Slider
                      value={[healthGoals.sleepDuration]}
                      min={4}
                      max={12}
                      step={0.5}
                      onValueChange={([value]) => handleHealthGoalChange('sleepDuration', value)}
                    />
                  </div>
                </div>
              </SettingSection>

              <Separator />

              <SettingSection
                title="Goal Reminders"
                description="Set reminders for your goals"
                icon={Bell}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Goal Progress Reminders</div>
                      <div className="text-sm text-muted-foreground">
                        Get reminders about your goal progress
                      </div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="space-y-2">
                    <Label>Reminder Frequency</Label>
                    <Select defaultValue="weekly">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </SettingSection>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Quick Help */}
      <Card>
        <CardHeader>
          <CardTitle>Need Help?</CardTitle>
          <CardDescription>
            Get assistance with your settings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-auto py-6 flex flex-col gap-2">
              <HelpCircle className="h-6 w-6" />
              <span>Help Center</span>
            </Button>
            <Button variant="outline" className="h-auto py-6 flex flex-col gap-2">
              <Mail className="h-6 w-6" />
              <span>Contact Support</span>
            </Button>
            <Button variant="outline" className="h-auto py-6 flex flex-col gap-2">
              <Info className="h-6 w-6" />
              <span>About App</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}