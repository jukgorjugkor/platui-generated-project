import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import BottomNavigation from "@/components/BottomNavigation";
import { ArrowLeft, Calendar, CheckCircle, XCircle, Clock, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

interface AttendanceData {
  totalClasses: number;
  present: number;
  absent: number;
  percentage: number;
  lastUpdated: string;
}

interface MonthlyData {
  month: string;
  present: number;
  absent: number;
  percentage: number;
}

interface RecentAttendance {
  date: string;
  subject: string;
  status: 'present' | 'absent';
  time: string;
}

interface OverviewData {
  attendanceData: AttendanceData;
  monthlyData: MonthlyData[];
  recentAttendance: RecentAttendance[];
}

const AttendanceOverview = () => {
  const navigate = useNavigate();
  const [overviewData, setOverviewData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOverviewData = async () => {
      try {
        // Replace with your actual API endpoint
        const response = await fetch('http://localhost/api/attendance_overview.php?student_code=AVA-2024-001');
        const data = await response.json();
        setOverviewData(data);
      } catch (error) {
        console.error("Failed to fetch attendance overview data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOverviewData();
  }, []);

  if (loading || !overviewData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const { attendanceData, monthlyData, recentAttendance } = overviewData;

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="gradient-hero p-6 text-white">
        <div className="flex items-center mb-6">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => navigate('/')}
            className="mr-3 text-white hover:bg-white/20"
          >
            <ArrowLeft size={20} />
          </Button>
          <h1 className="text-xl font-bold">Attendance Overview</h1>
        </div>

        {/* Summary Card */}
        <Card className="p-4 bg-white/10 backdrop-blur border-white/20">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-white">{attendanceData.totalClasses}</p>
              <p className="text-xs text-white/80">Total Classes</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-success">{attendanceData.present}</p>
              <p className="text-xs text-white/80">Present</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-destructive">{attendanceData.absent}</p>
              <p className="text-xs text-white/80">Absent</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="p-4 space-y-4">
        {/* Current Month Progress */}
        <Card className="p-4">
          <h3 className="font-semibold mb-3 flex items-center">
            <CheckCircle size={18} className="mr-2 text-success" />
            Overall Progress
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Attendance Rate</span>
              <span className="font-medium">{attendanceData.percentage}%</span>
            </div>
            <Progress value={attendanceData.percentage} className="h-3" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{attendanceData.present} Present</span>
              <span>{attendanceData.absent} Absent</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Last updated: {attendanceData.lastUpdated}
            </p>
          </div>
        </Card>

        {/* Monthly Breakdown */}
        <Card className="p-4">
          <h3 className="font-semibold mb-3 flex items-center">
            <Calendar size={18} className="mr-2 text-primary" />
            Monthly Breakdown
          </h3>
          <div className="space-y-3">
            {monthlyData.map((month, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-medium text-sm">{month.month}</p>
                  <p className="text-xs text-muted-foreground">
                    {month.present} present, {month.absent} absent
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-sm">{month.percentage}%</p>
                  <Progress value={month.percentage} className="h-1 w-16" />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Attendance */}
        <Card className="p-4">
          <h3 className="font-semibold mb-3 flex items-center">
            <Clock size={18} className="mr-2 text-primary" />
            Recent Attendance
          </h3>
          <div className="space-y-3">
            {recentAttendance.map((record, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    record.status === 'present' ? 'bg-success/10' : 'bg-destructive/10'
                  }`}>
                    {record.status === 'present' ? (
                      <CheckCircle size={16} className="text-success" />
                    ) : (
                      <XCircle size={16} className="text-destructive" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{record.subject}</p>
                    <p className="text-xs text-muted-foreground">{record.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant={record.status === 'present' ? 'default' : 'destructive'}>
                    {record.status === 'present' ? 'Present' : 'Absent'}
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-1">{record.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default AttendanceOverview;
