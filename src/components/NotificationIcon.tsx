import { Bell } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const NotificationIcon = () => {
  const [hasNotification, setHasNotification] = useState(true);
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/notifications")}
      className="relative p-2 rounded-full hover:bg-muted transition-colors"
    >
      <Bell size={20} className="text-foreground" />
      {hasNotification && (
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-pulse" />
      )}
    </button>
  );
};

export default NotificationIcon;
