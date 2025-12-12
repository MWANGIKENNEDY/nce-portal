"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Bell, Zap, FileText } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const token = localStorage.getItem('demo-token');
    if (!token) {
      router.push('/login');
    }
  }, [router]);

  if (!mounted) return null;

  const cards = [
    {
      title: "All Alarms",
      description: "View and manage all network alarms",
      icon: Bell,
      color: "bg-blue-500",
      href: "/alarms",
      stat: "4 Active"
    },
    {
      title: "Power Alarms",
      description: "Monitor critical power failures",
      icon: Zap,
      color: "bg-orange-500",
      href: "/power-alarms",
      stat: "2 Critical"
    },
    {
      title: "Reports",
      description: "Generate and view system reports",
      icon: FileText,
      color: "bg-safaricom",
      href: "/report",
      stat: "Available"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Overview of your network status</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card) => (
          <Link key={card.title} href={card.href}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {card.title}
                </CardTitle>
                <div className={`p-2 rounded-full ${card.color} bg-opacity-10`}>
                  <card.icon className={`h-4 w-4 ${card.color.replace('bg-', 'text-')}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{card.stat}</div>
                <p className="text-xs text-muted-foreground mt-1 text-gray-500">
                  {card.description}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
