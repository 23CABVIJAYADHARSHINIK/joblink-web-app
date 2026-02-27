import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/login",
        form
      );

      const { role, user } = res.data;
      // 🔥 store in localStorage
      localStorage.setItem("loggedUser", JSON.stringify(user));
      localStorage.setItem("role", role);

      alert("Login success ✅");

      if (role === "student") {
        navigate("/seeker-profile", { state: user });
      } else if (role === "recruiter") {
        navigate("/hr-profile", { state: user });
      }

    } catch (err) {
      alert("Invalid email or password ❌");
    }
  };

  return (
    <div className="container mt-5 col-md-4">
      <div className="card shadow p-4">

        <h4 className="text-center mb-4">Login</h4>

        <input
          type="email"
          className="form-control mb-3"
          placeholder="Enter email"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Enter password"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button
          className="btn btn-primary w-100"
          onClick={handleLogin}
        >
          Login
        </button>

        <p className="text-center mt-3">
          Don't have an account?{" "}
          <a href="/role-select">Sign Up</a>
        </p>

      </div>
    </div>
  );
}