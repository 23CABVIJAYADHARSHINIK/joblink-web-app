import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddJobForm() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    jobTitle: "",
    companyName: "",
    salary: "",
    location: "",
    jobType: ""
  });

  const email = JSON.parse(localStorage.getItem("loggedUser")).email;

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/api/jobs",
      {
        ...form,
        recruiterEmail: email
      },
      {
        headers: {
          "Content-Type": "application/json"
        }
      }
    );

    alert("Job Added Successfully ✅");

    navigate("/posted-jobs"); // back to page
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Job Title" onChange={e=>setForm({...form, jobTitle:e.target.value})}/>
      <input placeholder="Company Name" onChange={e=>setForm({...form, companyName:e.target.value})}/>
      <input placeholder="Salary" onChange={e=>setForm({...form, salary:e.target.value})}/>
      <input placeholder="Location" onChange={e=>setForm({...form, location:e.target.value})}/>
      <input placeholder="Job Type" onChange={e=>setForm({...form, jobType:e.target.value})}/>
      
      <button type="submit">Post Job</button>
    </form>
  );
}