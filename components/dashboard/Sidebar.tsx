'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Calculator,
  Apple,
  Dumbbell,
  Moon,
  TrendingUp,
  Settings,
  Home,
  ChevronLeft,
  ChevronRight,
  Target,
  Trophy,
  Heart,
  Zap,
  Crown,
  Sparkles,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [activeHover, setActiveHover] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const menuItems = [
    { name: 'Dashboard', href: '/', icon: Home, badge: null },
    { name: 'Health Calculator', href: '/calculator', icon: Calculator, badge: 'New' },
    { name: 'Nutrition', href: '/nutrition', icon: Apple, badge: null },
    { name: 'Workout', href: '/workout', icon: Dumbbell, badge: '3' },
    { name: 'Sleep', href: '/sleep', icon: Moon, badge: null },
    { name: 'Progress', href: '/progress', icon: TrendingUp, badge: 'Trending' },
    { name: 'Settings', href: '/settings', icon: Settings, badge: null },
  ];

  const quickStats = [
    { label: 'Health Score', value: 86, icon: Heart, color: 'text-red-500' },
    { label: 'Current Streak', value: 14, icon: Zap, color: 'text-yellow-500' },
    { label: 'Goals Complete', value: 8, icon: Target, color: 'text-green-500' },
  ];

  const achievements = [
    { title: 'Consistency King', icon: Crown },
    { title: 'Sleep Master', icon: Moon },
    { title: 'Nutrition Pro', icon: Apple },
  ];

  // Mobile Sidebar Sheet
  const MobileSidebar = () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 p-0">
        <SheetHeader className="p-6 pb-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 w-10 h-10 flex items-center justify-center">
              <Heart className="h-5 w-5 text-white" />
            </div>
            <div>
              <SheetTitle className="text-lg">HealthTrack Pro</SheetTitle>
              <p className="text-sm text-muted-foreground">Premium</p>
            </div>
          </div>
        </SheetHeader>
        
        <div className="px-3 space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-3 rounded-lg transition-colors",
                  isActive
                    ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white"
                    : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                )}
              >
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.name}</span>
                {item.badge && (
                  <Badge variant={isActive ? "secondary" : "outline"} className="ml-auto">
                    {item.badge}
                  </Badge>
                )}
              </Link>
            );
          })}
        </div>

        <Separator className="my-4" />

        <div className="px-6 space-y-4">
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-500">Quick Stats</h3>
            {quickStats.map((stat, index) => (
              <div key={index} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <stat.icon className={cn("h-3.5 w-3.5", stat.color)} />
                    <span className="text-sm">{stat.label}</span>
                  </div>
                  <span className="text-sm font-bold">{stat.value}</span>
                </div>
                <Progress value={(stat.value / 100) * 100} className="h-1.5" />
              </div>
            ))}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );

  // Desktop Sidebar
  const DesktopSidebar = () => (
    <aside
      className={cn(
        "fixed lg:sticky top-0 left-0 h-screen flex flex-col bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 ease-in-out z-40",
        "lg:translate-x-0", // Always visible on desktop
        collapsed ? "w-20" : "w-64",
        isScrolled && "shadow-lg"
      )}
    >
      {/* Sidebar Header */}
      <div className="p-6">
        <div className={cn(
          "flex items-center gap-3 transition-all duration-300",
          collapsed && "justify-center"
        )}>
          <div className={cn(
            "rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center",
            collapsed ? "w-10 h-10" : "w-10 h-10"
          )}>
            <Heart className="h-5 w-5 text-white" />
          </div>
          
          {!collapsed && (
            <div className="overflow-hidden transition-all duration-300">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                HealthTrack
              </h2>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  Premium
                </Badge>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Collapse Button */}
      <div className="px-4 pb-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="ml-auto flex h-8 w-8 transition-all duration-300"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          const isHovered = activeHover === item.name;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              onMouseEnter={() => setActiveHover(item.name)}
              onMouseLeave={() => setActiveHover(null)}
              className={cn(
                "flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200",
                isActive
                  ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800",
                collapsed && "justify-center"
              )}
            >
              <item.icon className="h-5 w-5" />
              
              {!collapsed && (
                <div className="flex-1 flex items-center justify-between overflow-hidden">
                  <span className="font-medium text-sm">
                    {item.name}
                  </span>
                  
                  {item.badge && (
                    <Badge 
                      variant={isActive ? "secondary" : "outline"}
                      className="ml-2 text-xs"
                    >
                      {item.badge}
                    </Badge>
                  )}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      {!collapsed && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9">
              <AvatarImage src="/avatar.jpg" alt="User" />
              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                JD
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-hidden">
              <div className="font-semibold text-sm text-gray-900 dark:text-white">
                John Doe
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Premium Member
              </div>
            </div>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </aside>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden">
        <MobileSidebar />
      </div>
      
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <DesktopSidebar />
      </div>
    </>
  );
};

export default Sidebar;