import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import logo from "/lovable-uploads/a40eff92-1192-418f-a7a1-69e8421d82ef.png";
import { Loader2 } from "lucide-react";

const TeacherSignup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error("Password dan konfirmasi password tidak cocok.");
      return;
    }
    setIsLoading(true);

    try {
      const response = await fetch("/api/teacher_signup.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Pendaftaran guru berhasil! Silakan masuk.");
        navigate("/teacher/login");
      } else {
        toast.error(data.message || "Pendaftaran gagal. Silakan coba lagi.");
      }
    } catch (error) {
      console.error("Teacher signup error:", error);
      toast.error("Terjadi kesalahan saat mendaftar.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-background flex items-center justify-center p-4 relative overflow-hidden">
       <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-gradient-to-tr from-accent/20 to-primary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8 animate-fade-in">
          <img src={logo} alt="Anastasya Vocal Arts" className="h-20 w-20 mx-auto mb-4 drop-shadow-lg" />
          <h1 className="text-3xl font-bold text-primary-foreground mb-2">Registrasi Guru Baru</h1>
          <p className="text-muted-foreground text-lg">Bergabung dengan Tim Anastasya Vocal Arts</p>
        </div>

        <Card className="p-8 backdrop-blur-sm bg-card/80 shadow-2xl border border-white/20 hover:shadow-primary/20 transition-all duration-500 animate-scale-in">
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-primary-foreground">Nama Lengkap</Label>
              <Input
                id="name"
                placeholder="Nama lengkap Anda"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-primary-foreground">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="email@example.com"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password" className="text-primary-foreground">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-primary-foreground">Konfirmasi Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            <Button type="submit" className="w-full gradient-primary hover:opacity-90" disabled={isLoading}>
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Daftar Sekarang"}
            </Button>
          </form>

          <div className="mt-4 text-center">
            <p className="text-sm text-muted-foreground">
              Sudah punya akun?{" "}
              <button
                onClick={() => navigate("/teacher/login")}
                className="text-primary hover:underline font-medium"
              >
                Masuk di sini
              </button>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default TeacherSignup;
