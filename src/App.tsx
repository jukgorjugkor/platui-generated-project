import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Layout from "./components/ui/layout";
import AttendanceOverview from "./pages/AttendanceOverview";
import Ebook from "./pages/Ebook";
import EbookDetail from "./pages/EbookDetail";
import EditProfile from "./pages/EditProfile";
import Home from "./pages/Home";
import Index from "./pages/Index";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Notifications from "./pages/Notifications";
import Payment from "./pages/Payment";
import Profile from "./pages/Profile";
import QRPage from "./pages/QRPage";
import Signup from "./pages/Signup";
import Stream from "./pages/Stream";
import Gallery from "./pages/Gallery";
import Teacher from "./pages/Teacher";
import TeacherLogin from "./pages/TeacherLogin";
import TeacherSignup from "./pages/TeacherSignup";


const App = () => {
  return (
    <TooltipProvider>
      <Toaster />
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/teacher/login" element={<TeacherLogin />} />
          <Route path="/teacher/signup" element={<TeacherSignup />} />
          <Route path="/teacher" element={<Teacher />} />
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/attendance" element={<AttendanceOverview />} />
            <Route path="/qr" element={<QRPage />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/profile/edit" element={<EditProfile />} />
            <Route path="/ebooks" element={<Ebook />} />
            <Route path="/ebook/:id" element={<EbookDetail />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/stream" element={<Stream />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/index" element={<Index />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </TooltipProvider>
  );
};

export default App;
