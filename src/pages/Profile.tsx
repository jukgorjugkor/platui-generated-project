import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import NotificationIcon from "@/components/NotificationIcon";
import BottomNavigation from "@/components/BottomNavigation";
import { User, Mail, Phone, Calendar, Clock, LogOut, Edit, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import studentAvatar from "@/assets/student-avatar.png";
import { useEffect, useState } from "react";

interface StudentProfile {
  photo: string;
  fullName: string;
  email: string;
  phone: string;
  startDate: string;
  duration: string;
  studentCode: string;
}

interface Schedule {
  day: string;
  time: string;
  subject: string;
  instructor: string;
}

interface CourseProgress {
  completion: number;
  classesAttended: number;
  modulesCompleted: number;
  assignmentsDone: number;
}

interface ProfileData {
  studentProfile: {
    name: string;
    student_code: string;
    email: string;
    phone: string;
    profile_photo: string;
    start_date: string;
    duration: string;
  };
  mySchedule: Schedule[];
  courseProgress: CourseProgress;
}

const Profile = () => {
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const response = await fetch('http://localhost/api/profile.php?student_code=AVA-2024-001');
        const data = await response.json();
        setProfileData(data);
      } catch (error) {
        console.error("Failed to fetch profile data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfileData();
  }, []);

  const handleLogout = () => {
    navigate("/login");
  };

  if (loading || !profileData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const { studentProfile, mySchedule, courseProgress } = profileData;

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b border-border p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Profile</h1>
        <NotificationIcon />
      </div>

      <div className="p-4 space-y-6">
        {/* Profile Info */}
        <Card className="p-6">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="relative mb-4">
              <img 
                src={studentAvatar} // Using local asset
                alt="Profile" 
                className="w-24 h-24 rounded-full border-4 border-primary/20"
              />
              <Button 
                size="sm" 
                className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0 gradient-primary"
                onClick={() => navigate('/profile/edit')}
              >
                <Edit size={14} />
              </Button>
            </div>
            <h2 className="text-xl font-bold mb-1">{studentProfile.name}</h2>
            <p className="text-primary font-medium text-sm">ID: {studentProfile.student_code}</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
              <Mail size={18} className="text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="font-medium">{studentProfile.email}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
              <Phone size={18} className="text-secondary" />
              <div>
                <p className="text-xs text-muted-foreground">Phone</p>
                <p className="font-medium">{studentProfile.phone}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                <Calendar size={18} className="text-accent" />
                <div>
                  <p className="text-xs text-muted-foreground">Start Date</p>
                  <p className="font-medium text-sm">{studentProfile.start_date}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                <Clock size={18} className="text-warning" />
                <div>
                  <p className="text-xs text-muted-foreground">Duration</p>
                  <p className="font-medium text-sm">{studentProfile.duration}</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* My Schedule */}
        <Card className="p-4">
          <h3 className="font-semibold mb-4 flex items-center">
            <Calendar size={18} className="mr-2 text-primary" />
            My Schedule
          </h3>
          <div className="space-y-3">
            {mySchedule.map((schedule, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Clock size={16} className="text-secondary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium text-sm">{schedule.subject}</p>
                    <span className="text-xs text-muted-foreground font-medium">{schedule.day}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{schedule.instructor}</p>
                  <p className="text-xs font-medium text-primary">{schedule.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Course Progress */}
        <Card className="p-4">
          <h3 className="font-semibold mb-4">Course Progress</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm">Course Completion</span>
              <span className="font-bold text-primary">{courseProgress.completion}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div className="gradient-primary h-2 rounded-full" style={{ width: `${courseProgress.completion}%` }}></div>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center text-xs">
              <div>
                <p className="font-bold text-success">{courseProgress.classesAttended}</p>
                <p className="text-muted-foreground">Classes Attended</p>
              </div>
              <div>
                <p className="font-bold text-primary">{courseProgress.modulesCompleted}</p>
                <p className="text-muted-foreground">Modules Completed</p>
              </div>
              <div>
                <p className="font-bold text-accent">{courseProgress.assignmentsDone}</p>
                <p className="text-muted-foreground">Assignments Done</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Account Settings */}
        <Card className="p-4">
          <h3 className="font-semibold mb-4">Account Settings</h3>
          <div className="space-y-3">
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => navigate('/profile/edit')}
            >
              <Edit size={16} className="mr-3" />
              Edit Profile
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Calendar size={16} className="mr-3" />
              Change Schedule
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Mail size={16} className="mr-3" />
              Contact Support
            </Button>
          </div>
        </Card>

        {/* Logout */}
        <Button 
          onClick={handleLogout}
          variant="destructive" 
          className="w-full"
        >
          <LogOut size={16} className="mr-2" />
          Logout
        </Button>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default Profile;
