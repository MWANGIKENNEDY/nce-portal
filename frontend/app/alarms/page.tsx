"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { BadgeAlert, CheckCircle, AlertTriangle, AlertOctagon } from 'lucide-react';

interface Alarm {
  neName: string;
  alarmName: string;
  severity: string;
  firstOccurTime: string;
  description: string;
}

export default function AlarmsPage() {
  const [alarms, setAlarms] = useState<Alarm[]>([]);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('demo-token');
    if (!token) {
      router.push('/login');
      return;
    }

    const fetchAlarms = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/alarms`);
        const data = await res.json();
        setAlarms(data);
      } catch (error) {
        console.error("Failed to fetch alarms", error);
      }
    };

    fetchAlarms();
  }, [router]);

  const getSeverityIcon = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'critical':
        return <AlertOctagon className="h-4 w-4 text-red-600" />;
      case 'major':
        return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      case 'minor':
        return <BadgeAlert className="h-4 w-4 text-yellow-500" />;
      default:
        return <CheckCircle className="h-4 w-4 text-green-500" />;
    }
  };

  const getSeverityClass = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'critical': return 'text-red-700 bg-red-50';
      case 'major': return 'text-orange-700 bg-orange-50';
      case 'minor': return 'text-yellow-700 bg-yellow-50';
      default: return 'text-gray-700 bg-gray-50';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">All Alarms</h1>
          <p className="text-gray-500.mt-1">Real-time network alarm monitoring</p>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Severity</TableHead>
                <TableHead>NE Name</TableHead>
                <TableHead>Alarm Name</TableHead>
                <TableHead>Occur Time</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alarms.map((alarm, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getSeverityIcon(alarm.severity)}
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium uppercase ${getSeverityClass(alarm.severity)}`}>
                        {alarm.severity}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{alarm.neName}</TableCell>
                  <TableCell>{alarm.alarmName}</TableCell>
                  <TableCell className="text-gray-500">{alarm.firstOccurTime}</TableCell>
                  <TableCell>{alarm.description}</TableCell>
                </TableRow>
              ))}
              {alarms.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                    No alarms found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
