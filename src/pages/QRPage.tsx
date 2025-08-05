import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import NotificationIcon from "@/components/NotificationIcon";
import BottomNavigation from "@/components/BottomNavigation";
import { Calendar, Clock, FileText, Send, CheckCircle, XCircle, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";
import { QRCodeCanvas } from 'qrcode.react';

interface Schedule {
  day: string;
  time: string;
  subject: string;
  instructor: string;
}

interface LeaveHistory {
  id: number;
  date: string;
  reason: string;
  status: 'approved' | 'rejected' | 'pending';
  description: string;
}

interface QRPageData {
  studentCode: string;
  mySchedule: Schedule[];
  leaveHistory: LeaveHistory[];
}

const QRPage = () => {
  const { toast } = useToast();
  const [pageData, setPageData] = useState<QRPageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [leaveRequest, setLeaveRequest] = useState({
    date: "",
    reason: "",
    description: ""
  });

  const fetchQRPageData = async () => {
    try {
      const response = await fetch('http://localhost/api/qr_page.php?student_code=AVA-2024-001');
      const data = await response.json();
      setPageData(data);
    } catch (error) {
      console.error("Failed to fetch QR page data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQRPageData();
  }, []);

  const handleLeaveSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost/api/leave_request.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          student_code: 'AVA-2024-001',
          ...leaveRequest
        }),
      });
      const result = await response.json();
      if (result.success) {
        toast({
          title: "Success",
          description: "Leave request submitted successfully.",
        });
        setLeaveRequest({ date: "", reason: "", description: "" });
        // Refresh leave history
        fetchQRPageData();
      } else {
        throw new Error(result.message || "Failed to submit leave request.");
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: (error as Error).message,
      });
    }
  };

  if (loading || !pageData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const { studentCode, mySchedule, leaveHistory } = pageData;

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b border-border p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">QR & Schedule</h1>
        <NotificationIcon />
      </div>

      <div className="p-4 space-y-6">
        {/* QR Code Section */}
        <Card className="p-6 text-center">
          <div className="w-40 h-40 mx-auto bg-white rounded-lg flex items-center justify-center mb-4 p-4 shadow-md">
            <QRCodeCanvas
              value={studentCode}
              size={128}
              bgColor={"#ffffff"}
              fgColor={"#0f172a"}
              level={"L"}
              includeMargin={false}
              className="w-full h-full"
            />
          </div>
          <h3 className="font-semibold mb-2">Student QR Code</h3>
          <p className="text-sm text-muted-foreground mb-4">Scan untuk absensi dan akses kelas</p>
          <div className="bg-primary/10 px-4 py-2 rounded-lg inline-block">
            <span className="font-mono text-primary font-medium">{studentCode}</span>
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
                    <span className="text-xs text-muted-foreground">{schedule.day}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{schedule.instructor}</p>
                  <p className="text-xs font-medium text-primary">{schedule.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Form Pengajuan Izin */}
        <Card className="p-4">
          <h3 className="font-semibold mb-4 flex items-center">
            <FileText size={18} className="mr-2 text-accent" />
            Pengajuan Izin
          </h3>
          <form onSubmit={handleLeaveSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="date">Tanggal</Label>
              <Input
                id="date"
                type="date"
                value={leaveRequest.date}
                onChange={(e) => setLeaveRequest(prev => ({ ...prev, date: e.target.value }))}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="reason">Alasan</Label>
              <select 
                className="w-full p-2 border border-border rounded-md bg-background"
                value={leaveRequest.reason}
                onChange={(e) => setLeaveRequest(prev => ({ ...prev, reason: e.target.value }))}
                required
              >
                <option value="">Pilih alasan</option>
                <option value="Sakit">Sakit</option>
                <option value="Keperluan Keluarga">Keperluan Keluarga</option>
                <option value="Keperluan Sekolah">Keperluan Sekolah</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Keterangan</Label>
              <Textarea
                id="description"
                placeholder="Jelaskan detail keperluan izin..."
                value={leaveRequest.description}
                onChange={(e) => setLeaveRequest(prev => ({ ...prev, description: e.target.value }))}
                required
              />
            </div>

            <Button type="submit" className="w-full gradient-accent hover:opacity-90">
              <Send size={16} className="mr-2" />
              Ajukan Izin
            </Button>
          </form>
        </Card>

        {/* Riwayat Izin */}
        <Card className="p-4">
          <h3 className="font-semibold mb-4">Riwayat Izin</h3>
          <div className="space-y-3">
            {leaveHistory.map((leave) => (
              <div key={leave.id} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  leave.status === 'approved' ? 'bg-success/10' : leave.status === 'rejected' ? 'bg-destructive/10' : 'bg-yellow-500/10'
                }`}>
                  {leave.status === 'approved' ? (
                    <CheckCircle size={16} className="text-success" />
                  ) : leave.status === 'rejected' ? (
                    <XCircle size={16} className="text-destructive" />
                  ) : (
                    <Clock size={16} className="text-yellow-500" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium text-sm">{leave.reason}</p>
                    <span className="text-xs text-muted-foreground">{leave.date}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-1">{leave.description}</p>
                  <span className={`text-xs px-2 py-1 rounded-full capitalize ${
                    leave.status === 'approved' 
                      ? 'bg-success/10 text-success' 
                      : leave.status === 'rejected'
                      ? 'bg-destructive/10 text-destructive'
                      : 'bg-yellow-500/10 text-yellow-500'
                  }`}>
                    {leave.status}
                  </span>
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

export default QRPage;
