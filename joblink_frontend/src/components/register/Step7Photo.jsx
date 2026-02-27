import axios from "axios";
import { useSearchParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Step7Photo({ data, prevStep , setData}) {
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role");
  const navigate = useNavigate();
  //const [mode, setMode] = useState("signup"); // signup | login


  const handleSubmit = async () => {
    
    try {
      const formData = new FormData();

      // append all text fields
      Object.keys(data).forEach((key) => {
        if (key !== "photoFile" && key !== "resumeFile") {
          formData.append(key, data[key]);
        }
      });

      // append files separately with correct names
      if (data.photoFile) {
        formData.append("photo", data.photoFile);
      }

      if (data.resumeFile) {
        formData.append("resume", data.resumeFile);
      }

      // 👇 API URL based on role
      const url =
        role === "recruiter"
          ? "http://localhost:5000/api/register-recruiter"
          : "http://localhost:5000/api/register-student";   // ✅ FIXED

      const res = await axios.post(url, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        }});

      console.log("DATA =", data);
      console.log("PHOTO =", data.photoFile);

      console.log("ROLE =", role);
      alert("Registration successful ✅");

      
     navigate("/login");
     

    } catch (err) {
      console.error(err);
      alert("Registration failed ❌");
    }
    
  };
  


  return (
    <div>
      <h5>Upload Photo</h5>

      <input type="file"
      name="photo"
        onChange={(e) =>
          setData({ ...data, photoFile: e.target.files[0] })
        }
      />

      <div className="d-flex justify-content-between mt-3">
        <button onClick={prevStep} className="btn btn-secondary">Back</button>
        <button onClick={handleSubmit} className="btn btn-success">Submit</button>
      </div>
    </div>
  );
}

export default Step7Photo;