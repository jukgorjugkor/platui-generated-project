import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import NotificationIcon from "@/components/NotificationIcon";
import BottomNavigation from "@/components/BottomNavigation";
import { Calendar, Clock, DollarSign, BookOpen, AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import studentAvatar from "@/assets/student-avatar.png";
import { useEffect, useState } from "react";

interface StudentData {
  name: string;
  studentCode: string;
  profilePhoto: string;
  attendance: number;
  present: number;
  absent: number;
  unpaidBills: number;
  courseEndDate: string;
  newEbooks: number;
  todaysSchedule: { time: string; subject: string; instructor: string }[];
}

const Home = () => {
  const navigate = useNavigate();
  const [studentData, setStudentData] = useState<StudentData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        // Replace with your actual API endpoint
        const response = await fetch('http://localhost/api/home.php?student_code=AVA-2024-001');
        const data = await response.json();
        setStudentData(data);
      } catch (error) {
        console.error("Failed to fetch home data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  if (loading || !studentData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="gradient-hero p-6 text-white">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center space-x-3">
            <img 
              src={studentAvatar} // Using local asset for profile photo
              alt="Profile" 
              className="w-12 h-12 rounded-full border-2 border-white"
            />
            <div>
              <h1 className="text-lg font-bold">{studentData.name}</h1>
              <p className="text-white/80 text-sm">ID: {studentData.studentCode}</p>
            </div>
          </div>
          <NotificationIcon />
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-3 bg-white/10 backdrop-blur border-white/20">
            <div className="flex items-center space-x-2">
              <CheckCircle size={16} className="text-success" />
              <div>
                <p className="text-xs text-white/80">Attendance</p>
                <p className="font-bold text-white">{studentData.attendance}%</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-3 bg-white/10 backdrop-blur border-white/20">
            <div className="flex items-center space-x-2">
              <AlertCircle size={16} className="text-warning" />
              <div>
                <p className="text-xs text-white/80">Unpaid Bills</p>
                <p className="font-bold text-white">{studentData.unpaidBills}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Highlights Row */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4 border-accent/20">
            <div className="flex items-center space-x-2 mb-2">
              <Calendar size={16} className="text-accent" />
              <span className="text-xs font-medium text-accent">Course End</span>
            </div>
            <p className="font-bold text-sm">{studentData.courseEndDate}</p>
          </Card>

          <Card 
            className="p-4 border-secondary/20 cursor-pointer hover:bg-secondary/5 transition-colors"
            onClick={() => navigate('/ebook')}
          >
            <div className="flex items-center space-x-2 mb-2">
              <BookOpen size={16} className="text-secondary" />
              <span className="text-xs font-medium text-secondary">New Ebooks</span>
            </div>
            <p className="font-bold text-sm">{studentData.newEbooks} this month</p>
          </Card>
        </div>

        {/* Attendance Overview */}
        <Card className="p-4 cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => navigate('/attendance')}>
          <h3 className="font-semibold mb-3 flex items-center">
            <CheckCircle size={18} className="mr-2 text-success" />
            Attendance Overview (This Month)
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Present</span>
              <span className="font-medium">{studentData.attendance}%</span>
            </div>
            <Progress value={studentData.attendance} className="h-2" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{studentData.present} Present</span>
              <span>{studentData.absent} Absent</span>
            </div>
          </div>
        </Card>

        {/* Today's Schedule */}
        <Card className="p-4">
          <h3 className="font-semibold mb-3 flex items-center">
            <Clock size={18} className="mr-2 text-primary" />
            Today's Schedule
          </h3>
          <div className="space-y-3">
            {studentData.todaysSchedule.length > 0 ? studentData.todaysSchedule.map((schedule, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Clock size={16} className="text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{schedule.subject}</p>
                  <p className="text-xs text-muted-foreground">{schedule.instructor}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-sm">{schedule.time}</p>
                </div>
              </div>
            )) : (
              <p className="text-sm text-muted-foreground text-center py-4">No classes scheduled for today.</p>
            )}
          </div>
        </Card>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default Home;
