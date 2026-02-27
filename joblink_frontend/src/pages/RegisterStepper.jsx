import { useState } from "react";
import { useLocation } from "react-router-dom";
import Step1Account from "../components/register/Step1Account";
import Step2Personal from "../components/register/Step2Personal";
import Step3Education from "../components/register/Step3Education";
import Step4Skills from "../components/register/Step4Skills";
import Step5Resume from "../components/register/Step5Resume";
import Step6Preferences from "../components/register/Step6Preferences";
import Step7Photo from "../components/register/Step7Photo";
import ProgressBar from "../components/ProgressBar";
import StepIndicator from "../components/StepIndicator";
import RecruiterStep3Skills from "../components/registerRecruiter/RecruiterStep3Skills";
import RecruiterStep4Company from "../components/registerRecruiter/RecruiterStep4Company";
import RecruiterStep5Preferences from "../components/registerRecruiter/RecruiterStep5Preferences";



function RegisterStepper() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const role = params.get("role");  // student OR recruiter
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step1
    email: "",
    password: "",

    // Step2
    fullName: "",
    phone: "",
    dob: "",
    location: "",

    // Step3
    degree: "",
    college: "",
    cgpa: "",

    // Step4
    skills: "",

    // Step5
    resume: null,

    // Step6
    jobRole: "",
    preferredLocation: "",
    expectedSalary: "",
    jobType: "",

    // Step7
    photo: null,

    // Recruiter specific
    experience: "",
    companyName: "",
    companyLocation: "",
  });

  const next = () => setStep(step + 1);
  const prev = () => setStep(step - 1);

  return (
    <div style={{ background: "#f2f4f8", minHeight: "100vh" }}>
      
      {/* HEADER */}
      <div className="text-white text-center py-3"
        style={{ background: "linear-gradient(90deg,#3a6ccf,#5b86e5)" }}>
        <h4 className="m-0">JobLink - AI Resume Matching System</h4>
      </div>

      <div className="d-flex justify-content-center align-items-center"
           style={{ minHeight: "calc(100vh - 80px)" }}>

        <div className="card shadow p-4" style={{ width: "100%", maxWidth: "600px" }}>

          {role === "student" && step === 1 && <Step1Account nextStep={next} data={formData} setData={setFormData} />}
          {role === "student" && step === 2 && <Step2Personal data={formData} setData={setFormData} nextStep={next} prevStep={prev} />}
          {role === "student" && step === 3 && <Step3Education nextStep={next} prevStep={prev} data={formData} setData={setFormData}/>}
          {role === "student" && step === 4 && <Step4Skills nextStep={next} prevStep={prev} data={formData} setData={setFormData}/>}
          {role === "student" && step === 5 && <Step5Resume nextStep={next} prevStep={prev} data={formData} setData={setFormData}/>}
          {role === "student" && step === 6 && <Step6Preferences nextStep={next} prevStep={prev} data={formData} setData={setFormData}/>}
          {role === "student" && step === 7 && <Step7Photo prevStep={prev} data={formData} setData={setFormData} role={role} />}

          {role === "recruiter" && step === 1 && <Step1Account nextStep={next} data={formData} setData={setFormData} />}
          {role === "recruiter" && step === 2 && <Step2Personal data={formData} setData={setFormData} nextStep={next} prevStep={prev} />}
          {role === "recruiter" && step === 3 && <RecruiterStep3Skills data={formData} setData={setFormData} nextStep={next} prevStep={prev} />}
          {role === "recruiter" && step === 4 && <RecruiterStep4Company data={formData} setData={setFormData} nextStep={next} prevStep={prev} />}
          {/*{role === "recruiter" && step === 5 && <RecruiterStep5Preferences data={formData} setData={setFormData} nextStep={next} prevStep={prev} />}*/}
          {role === "recruiter" && step === 5 && <Step7Photo prevStep={prev} data={formData} setData={setFormData} role="recruiter" />}
        </div>

      </div>
    </div>
  );
}

export default RegisterStepper;