"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '../components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { AlertOctagon, Zap } from 'lucide-react';

interface Alarm {
  neName: string;
  alarmName: string;
  severity: string;
  firstOccurTime: string;
  description: string;
}

export default function PowerAlarmsPage() {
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
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/power-alarms`);
        const data = await res.json();
        setAlarms(data);
      } catch (error) {
        console.error("Failed to fetch power alarms", error);
      }
    };

    fetchAlarms();
  }, [router]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 flex items-center gap-3">
            <span className="p-2 bg-safaricom/10 rounded-full"><Zap className="text-safaricom h-6 w-6" /></span>
             Power Alarms
          </h1>
          <p className="text-gray-500 mt-1">Critial power infrastructure monitoring</p>
        </div>
      </div>

      <Card className="border-t-4 border-t-safaricom">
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
                      <AlertOctagon className="h-4 w-4 text-red-600" />
                      <span className="px-2 py-0.5 rounded-full text-xs font-medium uppercase text-red-700 bg-red-50">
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
                    No power alarms found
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
