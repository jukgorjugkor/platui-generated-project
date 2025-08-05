import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import BottomNavigation from "@/components/BottomNavigation";
import { ArrowLeft, Bell, Calendar, DollarSign, BookOpen, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

interface NotificationItem {
  id: number;
  title: string;
  message: string;
  type: string;
  is_read: string; // '0' or '1'
  created_at: string;
}

const Notifications = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const response = await fetch('http://localhost/api/notifications.php?student_code=AVA-2024-001');
        const data = await response.json();
        setNotifications(data);
      } catch (error) {
        console.error("Failed to fetch notifications:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNotifications();
  }, []);

  const getIconForType = (type: string) => {
    switch (type) {
      case 'schedule':
        return <Calendar className="text-blue-500" />;
      case 'payment':
        return <DollarSign className="text-green-500" />;
      case 'ebook':
        return <BookOpen className="text-purple-500" />;
      default:
        return <Bell className="text-gray-500" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b border-border p-4 flex items-center sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="mr-4">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-bold">Notifications</h1>
      </div>

      <div className="p-4 space-y-3">
        {notifications.length > 0 ? notifications.map((notif) => (
          <Card 
            key={notif.id} 
            className={`p-4 flex items-start gap-4 ${notif.is_read === '0' ? 'bg-primary/5' : 'bg-card'}`}
          >
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
              {getIconForType(notif.type)}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">{notif.title}</h3>
                {notif.is_read === '0' && <Badge>New</Badge>}
              </div>
              <p className="text-sm text-muted-foreground mt-1">{notif.message}</p>
              <p className="text-xs text-muted-foreground mt-2">{notif.created_at}</p>
            </div>
          </Card>
        )) : (
          <div className="text-center py-20">
            <Bell size={48} className="mx-auto text-muted-foreground" />
            <p className="mt-4 text-muted-foreground">No new notifications.</p>
          </div>
        )}
      </div>

      <BottomNavigation />
    </div>
  );
};

export default Notifications;
