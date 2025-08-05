import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import logo from "/lovable-uploads/a40eff92-1192-418f-a7a1-69e8421d82ef.png";
import { Loader2, User, KeyRound } from "lucide-react";

const TeacherLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/teacher_login.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Login Guru Berhasil!");
        // Navigate to teacher's main page after login
        navigate("/teacher");
      } else {
        toast.error(data.message || "Login gagal. Periksa kembali email dan password Anda.");
      }
    } catch (error) {
      console.error("Teacher login error:", error);
      toast.error("Terjadi kesalahan saat mencoba masuk.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-background flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-accent/20 to-primary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8 animate-fade-in">
          <img 
            src={logo} 
            alt="Anastasya Vocal Arts" 
            className="h-24 w-24 mx-auto mb-6 drop-shadow-lg hover:scale-105 transition-transform duration-300" 
          />
          <h1 className="text-3xl font-bold text-primary-foreground mb-2">
            Teacher Portal
          </h1>
          <p className="text-muted-foreground text-lg">Masuk untuk mengelola kelas</p>
        </div>

        <Card className="p-8 backdrop-blur-sm bg-card/80 shadow-2xl border border-white/20 hover:shadow-primary/20 transition-all duration-500 animate-scale-in">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="teacher@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
                className="h-12 pl-10 bg-background/50 border-border/50 focus:border-primary/50 focus:bg-background transition-all duration-300 hover:border-primary/30"
              />
            </div>
            
            <div className="relative">
              <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
                className="h-12 pl-10 bg-background/50 border-border/50 focus:border-primary/50 focus:bg-background transition-all duration-300 hover:border-primary/30"
              />
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 gradient-primary hover:opacity-90 text-primary-foreground font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
              disabled={isLoading}
            >
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Masuk"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Belum punya akun guru?{" "}
              <button
                onClick={() => navigate("/teacher/signup")}
                className="text-primary hover:text-primary-light font-semibold hover:underline transition-colors duration-200"
              >
                Daftar
              </button>
            </p>
             <p className="text-sm text-muted-foreground mt-2">
              atau{" "}
              <button
                onClick={() => navigate("/login")}
                className="text-accent hover:underline font-medium"
              >
                Masuk sebagai Siswa
              </button>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default TeacherLogin;
