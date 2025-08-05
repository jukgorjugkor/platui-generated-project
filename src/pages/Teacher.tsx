import { useState, useEffect, useRef, useCallback } from 'react';
import jsQR from 'jsqr';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Camera, CheckCircle, Loader2, QrCode, XCircle, FileUp, Video } from 'lucide-react';

const TeacherPage = () => {
  const [scannedCode, setScannedCode] = useState<string | null>(null);
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [notes, setNotes] = useState('');
  const [subject, setSubject] = useState('Vocal Practice');
  const [isLoading, setIsLoading] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number>();

  const stopScan = useCallback(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    setIsScanning(false);
  }, []);

  const tick = useCallback(() => {
    if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      const ctx = canvas.getContext('2d');

      if (ctx) {
        canvas.height = video.videoHeight;
        canvas.width = video.videoWidth;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: 'dontInvert',
        });

        if (code) {
          toast.success(`QR Code terdeteksi: ${code.data}`);
          setScannedCode(code.data);
          stopScan();
          return;
        }
      }
    }
    animationFrameRef.current = requestAnimationFrame(tick);
  }, [stopScan]);

  const startScan = useCallback(async () => {
    setScannedCode(null);
    setScanError(null);
    setIsScanning(true);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.setAttribute("playsinline", "true");
        videoRef.current.play();
        animationFrameRef.current = requestAnimationFrame(tick);
      }
    } catch (err) {
      console.error("Camera Error:", err);
      setScanError("Tidak dapat mengakses kamera. Pastikan Anda telah memberikan izin.");
      setIsScanning(false);
    }
  }, [tick]);

  useEffect(() => {
    return () => stopScan();
  }, [stopScan]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setMediaFile(event.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!scannedCode || !mediaFile) {
      toast.error("Pastikan QR code sudah di-scan dan media sudah dipilih.");
      return;
    }
    setIsLoading(true);

    const formData = new FormData();
    formData.append('student_code', scannedCode);
    formData.append('media', mediaFile);
    formData.append('teacher_notes', notes);
    formData.append('subject', subject);
    formData.append('teacher_id', '2');

    try {
      const response = await fetch('/api/scan_attendance.php', {
        method: 'POST',
        body: formData,
      });
      const result = await response.json();

      if (result.success) {
        toast.success("Absensi berhasil direkam!");
        resetForm();
      } else {
        toast.error(result.message || "Gagal merekam absensi.");
      }
    } catch (error) {
      toast.error("Terjadi kesalahan koneksi.");
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setScannedCode(null);
    setMediaFile(null);
    setNotes('');
    setSubject('Vocal Practice');
    setScanError(null);
    setIsScanning(false);
  };

  return (
    <div className="min-h-screen bg-muted/40 p-4 sm:p-6 md:p-8">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground">Teacher Dashboard</h1>
          <p className="text-muted-foreground">Scan QR Siswa untuk Mencatat Kehadiran</p>
        </header>

        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <QrCode className="text-primary" />
              <span>Pemindai Absensi</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!scannedCode ? (
              isScanning ? (
                <div className="space-y-4">
                  <div className="relative w-full aspect-square bg-black rounded-lg overflow-hidden">
                    <video ref={videoRef} className="w-full h-full object-cover" />
                    <canvas ref={canvasRef} className="hidden" />
                    <div className="absolute inset-0 border-4 border-white/50 rounded-lg" style={{
                      clipPath: 'polygon(0% 0%, 0% 100%, 25% 100%, 25% 25%, 75% 25%, 75% 75%, 25% 75%, 25% 100%, 100% 100%, 100% 0%)',
                      opacity: 0.5
                    }}></div>
                  </div>
                  {scanError && <p className="text-destructive text-center">{scanError}</p>}
                  <Button variant="outline" onClick={stopScan} className="w-full">
                    <XCircle className="mr-2 h-4 w-4" />
                    Batalkan
                  </Button>
                </div>
              ) : (
                <div className="text-center space-y-4 py-8">
                  <QrCode className="mx-auto h-16 w-16 text-muted-foreground" />
                  <p>Arahkan kamera ke QR code siswa untuk memulai.</p>
                  <Button onClick={startScan}>
                    <Video className="mr-2 h-4 w-4" />
                    Mulai Scan
                  </Button>
                </div>
              )
            ) : (
              <div className="space-y-6 animate-fade-in">
                <div className="bg-success/10 border-l-4 border-success text-success p-4 rounded-md">
                  <div className="flex items-center gap-3">
                    <CheckCircle />
                    <div>
                      <h4 className="font-semibold">Siswa Terdeteksi</h4>
                      <p className="font-mono text-sm">{scannedCode}</p>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="subject">Materi Kelas</Label>
                    <Input id="subject" value={subject} onChange={(e) => setSubject(e.target.value)} required />
                  </div>
                  <div>
                    <Label htmlFor="media">Dokumentasi (Foto/Video)</Label>
                    <Input id="media" type="file" accept="image/*,video/*" capture="environment" onChange={handleFileChange} required className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20" />
                  </div>
                  <div>
                    <Label htmlFor="notes">Catatan Guru (Opsional)</Label>
                    <Textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g., Perlu latihan intonasi..." />
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button type="button" variant="outline" onClick={resetForm} disabled={isLoading}>
                      <XCircle className="mr-2 h-4 w-4" />
                      Batal & Scan Ulang
                    </Button>
                    <Button type="submit" className="flex-1" disabled={isLoading}>
                      {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileUp className="mr-2 h-4 w-4" />}
                      Simpan Absensi
                    </Button>
                  </div>
                </form>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TeacherPage;
