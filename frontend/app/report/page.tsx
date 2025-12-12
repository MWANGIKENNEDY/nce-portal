"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { FileText, Download } from 'lucide-react';
import { Button } from '../components/ui/Button';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export default function ReportPage() {
  const [report, setReport] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('demo-token');
    if (!token) {
      router.push('/login');
      return;
    }

    const fetchReport = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/report`);
        const data = await res.text();
        setReport(data);
      } catch (error) {
        console.error("Failed to fetch report", error);
      }
    };

    fetchReport();
  }, [router]);

  const handleDownloadPDF = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/power-alarms`);
      const alarms = await res.json();

      const doc = new jsPDF();

      // Header
      doc.setFontSize(18);
      doc.setTextColor(67, 176, 42); // Safaricom Green (#43B02A)
      doc.text("NCE Power Alarm Report", 14, 22);
      
      doc.setFontSize(11);
      doc.setTextColor(100);
      doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 30);

      // Table Data
      const tableData = alarms.map((alarm: any) => [
          alarm.severity.toUpperCase(),
          alarm.neName,
          alarm.alarmName,
          alarm.firstOccurTime,
          alarm.description
      ]);

      autoTable(doc, {
          startY: 40,
          head: [['Severity', 'NE Name', 'Alarm Name', 'Occur Time', 'Description']],
          body: tableData,
          headStyles: { fillColor: [67, 176, 42] }, // Safaricom Green
          alternateRowStyles: { fillColor: [245, 255, 245] },
          styles: { fontSize: 10 },
          didParseCell: (data) => {
            if (data.section === 'body' && data.column.index === 0) {
                const severity = data.cell.raw as string;
                if (severity === 'CRITICAL') {
                    data.cell.styles.textColor = [220, 38, 38]; // Red
                } else if (severity === 'MAJOR') {
                    data.cell.styles.textColor = [234, 88, 12]; // Orange
                }
            }
          }
      });

      doc.save("NCE_Power_Alarm_Report.pdf");
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Generated Report</h1>
          <p className="text-gray-500 mt-1">System generated alarm report</p>
        </div>
        <Button onClick={handleDownloadPDF} variant="outline" disabled={loading}>
          <Download className="mr-2 h-4 w-4" />
          {loading ? "Generating..." : "Download PDF Report"}
        </Button>
      </div>

      <Card>
        <CardHeader className="bg-gray-50 border-b border-gray-100">
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-safaricom" />
            Report Preview
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 overflow-auto max-h-[70vh]">
          <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed p-4 bg-gray-50 rounded-md border border-gray-200">
            {report || "Loading report..."}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
}
