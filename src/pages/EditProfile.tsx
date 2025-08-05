import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import BottomNavigation from "@/components/BottomNavigation";
import { ArrowLeft, Camera, Save, User, Mail, Phone, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import studentAvatar from "@/assets/student-avatar.png";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  address: string;
  emergencyContact: string;
  emergencyContactName: string;
}

const EditProfile = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    address: "",
    emergencyContact: "",
    emergencyContactName: ""
  });

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const response = await fetch('http://localhost/api/edit_profile.php?student_code=AVA-2024-001');
        const data = await response.json();
        setFormData({
          fullName: data.name,
          email: data.email,
          phone: data.phone,
          dateOfBirth: data.date_of_birth,
          address: data.address,
          emergencyContact: data.emergency_contact_phone,
          emergencyContactName: data.emergency_contact_name
        });
      } catch (error) {
        console.error("Failed to fetch profile data:", error);
        toast({ variant: "destructive", title: "Error", description: "Could not load profile data." });
      } finally {
        setLoading(false);
      }
    };
    fetchProfileData();
  }, [toast]);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = async () => {
    try {
      const response = await fetch('http://localhost/api/edit_profile.php?student_code=AVA-2024-001', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const result = await response.json();
      if (result.success) {
        toast({
          title: "Profile Updated",
          description: "Your profile has been successfully updated.",
        });
        navigate('/profile');
      } else {
        throw new Error(result.message || "Update failed");
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not update profile. Please try again.",
      });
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
      <div className="gradient-hero p-6 text-white">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/profile')}
              className="text-white hover:bg-white/20"
            >
              <ArrowLeft size={20} />
            </Button>
            <h1 className="text-xl font-bold">Edit Profile</h1>
          </div>
          <Button
            onClick={handleSave}
            size="sm"
            className="bg-white text-primary hover:bg-white/90"
          >
            <Save size={16} className="mr-2" />
            Save
          </Button>
        </div>

        {/* Profile Photo Section */}
        <div className="flex flex-col items-center">
          <div className="relative mb-4">
            <Avatar className="w-24 h-24 border-4 border-white/20">
              <AvatarImage src={studentAvatar} alt="Profile" />
              <AvatarFallback>SW</AvatarFallback>
            </Avatar>
            <Button 
              size="sm" 
              className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0 bg-white text-primary hover:bg-white/90"
            >
              <Camera size={14} />
            </Button>
          </div>
          <p className="text-white/80 text-sm">Tap to change photo</p>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Personal Information */}
        <Card className="p-4">
          <h3 className="font-semibold mb-4 flex items-center">
            <User size={18} className="mr-2 text-primary" />
            Personal Information
          </h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="fullName" className="text-sm font-medium">Full Name</Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) => handleInputChange('fullName', e.target.value)}
                className="mt-1"
              />
            </div>
            
            <div>
              <Label htmlFor="dateOfBirth" className="text-sm font-medium">Date of Birth</Label>
              <Input
                id="dateOfBirth"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="address" className="text-sm font-medium">Address</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                className="mt-1"
                placeholder="Enter your full address"
              />
            </div>
          </div>
        </Card>

        {/* Contact Information */}
        <Card className="p-4">
          <h3 className="font-semibold mb-4 flex items-center">
            <Phone size={18} className="mr-2 text-secondary" />
            Contact Information
          </h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="mt-1 pl-10"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="phone" className="text-sm font-medium">Phone Number</Label>
              <div className="relative">
                <Phone size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="mt-1 pl-10"
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Emergency Contact */}
        <Card className="p-4">
          <h3 className="font-semibold mb-4 flex items-center">
            <User size={18} className="mr-2 text-accent" />
            Emergency Contact
          </h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="emergencyContactName" className="text-sm font-medium">Contact Name & Relation</Label>
              <Input
                id="emergencyContactName"
                value={formData.emergencyContactName}
                onChange={(e) => handleInputChange('emergencyContactName', e.target.value)}
                className="mt-1"
                placeholder="e.g., John Doe (Father)"
              />
            </div>

            <div>
              <Label htmlFor="emergencyContact" className="text-sm font-medium">Emergency Phone Number</Label>
              <div className="relative">
                <Phone size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="emergencyContact"
                  type="tel"
                  value={formData.emergencyContact}
                  onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                  className="mt-1 pl-10"
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button onClick={handleSave} className="w-full h-12">
            <Save size={16} className="mr-2" />
            Save Changes
          </Button>
          
          <Button 
            variant="outline" 
            onClick={() => navigate('/profile')} 
            className="w-full h-12"
          >
            Cancel
          </Button>
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default EditProfile;
