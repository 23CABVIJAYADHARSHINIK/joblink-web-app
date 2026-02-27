import { BrowserRouter, Routes, Route } from "react-router-dom";
import RoleSelection from "../pages/RoleSelection";
import RegisterStepper from "../pages/RegisterStepper";
import Home from "../pages/Home";
import HRProfilePage from "../components/hr/HRProfilePage";
import SeekerProfilePage from "../components/student/SeekerProfilePage";
import LoginPage from "../pages/LoginPage";
import AddJobPage from "../components/hr/AddJobPage";


function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/" element={<RoleSelection />} />
        <Route path="/register" element={<RegisterStepper />} />
        <Route path="/hr-profile" element={<HRProfilePage />} />
        <Route path="/seeker-profile" element={<SeekerProfilePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/add-job" element={<AddJobPage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;