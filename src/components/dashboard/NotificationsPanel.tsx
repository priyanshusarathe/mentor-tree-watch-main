import React from "react";
import * as XLSX from "xlsx";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, Download, AlertTriangle, TrendingDown, Calendar } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface Notification {
  id: string;
  type: "alert" | "warning" | "info";
  title: string;
  description: string;
  timestamp: string;
  priority: "high" | "medium" | "low";
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "alert",
    title: "High Risk Alert",
    description: "2 students moved to High Risk category this week",
    timestamp: "2 hours ago",
    priority: "high"
  },
  {
    id: "2",
    type: "warning", 
    title: "Attendance Drop",
    description: "5 students showing declining attendance patterns",
    timestamp: "4 hours ago",
    priority: "medium"
  },
  {
    id: "3",
    type: "info",
    title: "Weekly Report Ready",
    description: "Student performance report for Week 12 is available",
    timestamp: "1 day ago",
    priority: "low"
  },
  {
    id: "4",
    type: "warning",
    title: "Test Score Alert",
    description: "3 students scored below 50% in recent assessments",
    timestamp: "2 days ago",
    priority: "medium"
  }
];

interface NotificationsPanelProps {
  students: Array<{
    id: string;
    rollNo: string;
    name: string;
    attendance: number;
    avgTestScore: number;
    attempts: number;
    riskLevel: string;
    trend: string;
    class: string;
    department: string;
  }>;
}

export function NotificationsPanel({ students }: NotificationsPanelProps) {
  const handleExportReport = (format: "excel" | "pdf") => {
    toast({
      title: `Exporting ${format.toUpperCase()} Report`,
      description: `Student risk assessment report will be downloaded shortly.`,
    });
    // Mock export functionality
    setTimeout(() => {
      toast({
        title: "Export Complete",
        description: `Report downloaded successfully as ${format.toUpperCase()}.`,
      });
    }, 2000);
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "alert":
        return <AlertTriangle className="h-4 w-4 text-risk-critical" />;
      case "warning":
        return <TrendingDown className="h-4 w-4 text-risk-warning" />;
      default:
        return <Calendar className="h-4 w-4 text-primary" />;
    }
  };

  const getNotificationBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge className="bg-risk-critical text-risk-critical-foreground">High</Badge>;
      case "medium":
        return <Badge className="bg-risk-warning text-risk-warning-foreground">Medium</Badge>;
      default:
        return <Badge variant="outline">Low</Badge>;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Notifications List */}
      <div className="lg:col-span-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-primary" />
                <CardTitle>Notifications</CardTitle>
              </div>
              <CardDescription>Recent student risk alerts and updates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {mockNotifications.map((notification) => (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-start gap-3 p-3 rounded-md bg-muted"
                  >
                    <div className="pt-1">{getNotificationIcon(notification.type)}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">{notification.title}</span>
                        {getNotificationBadge(notification.priority)}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {notification.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {notification.timestamp}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Export Panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card className="shadow-soft">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Download className="h-5 w-5 text-primary" />
              <CardTitle>Export Reports</CardTitle>
            </div>
            <CardDescription>
              Generate and download student risk assessment reports
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <Button
                onClick={() => {
                  toast({
                    title: `Exporting EXCEL Report`,
                    description: `Student risk assessment report will be downloaded shortly.`,
                  });
                  setTimeout(() => {
                    toast({
                      title: "Export Complete",
                      description: `Report downloaded successfully as EXCEL.`,
                    });
                  }, 2000);
                }}
                className="w-full bg-green-600 hover:bg-green-700 text-white transition-opacity"
                variant="default"
              >
                <Download className="h-4 w-4 mr-2" />
                Export Excel Report
              </Button>
              <Button
                onClick={() => handleExportReport("pdf")}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white transition-opacity"
                variant="default"
              >
                <Download className="h-4 w-4 mr-2" />
                Export PDF Report
              </Button>
            </div>

            <div className="pt-4 border-t border-border">
              <h4 className="text-sm font-medium mb-2">Report Includes:</h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>• Student risk assessments</li>
                <li>• Attendance trends</li>
                <li>• Test performance data</li>
                <li>• Risk level changes</li>
              </ul>
            </div>

            {/* Custom Excel Export Button below Export Reports */}
            <div className="mt-6 flex flex-col items-center">
              <div className="mb-2 text-center text-muted-foreground text-sm">
                Want to download your data as an Excel file? Click below to export the latest table or API data instantly:
              </div>
              <Button
                onClick={() => {
                  const dataToExport = students.map(s => ({
                    'Roll No': s.rollNo,
                    'Name': s.name,
                    'Class': s.class,
                    'Department': s.department,
                    'Attendance %': s.attendance,
                    'Avg Score': s.avgTestScore,
                    'Attempts': s.attempts,
                    'Trend': s.trend,
                    'Risk Level': s.riskLevel,
                  }));
                  const ws = XLSX.utils.json_to_sheet(dataToExport);
                  const wb = XLSX.utils.book_new();
                  XLSX.utils.book_append_sheet(wb, ws, "Students");
                  XLSX.writeFile(wb, "student_data_export.xlsx");
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Download Data as Excel
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}