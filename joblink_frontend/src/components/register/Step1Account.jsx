import { useState } from "react";
import { validateEmail, required } from "../../utils/validation";
function Step1Account({ nextStep, data = {}, setData }) {
  /*const [data, setData] = useState({
    email: "",
    password: "",
    confirm: ""
  });*/
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const [error, setError] = useState({});

  const handleNext = () => {
    let err = {};

    if (!required(data.email)) err.email = "Email required";
    else if (!validateEmail(data.email)) err.email = "Invalid email";

    if (!required(data.password)) err.password = "Password required";

    if (data.password !== data.confirm)
      err.confirm = "Passwords not matching";

    setError(err);

    if (Object.keys(err).length === 0) nextStep();
  };

  return (
    <div>
      <h5>Create Account</h5>

      <input
        className="form-control mb-1"
        placeholder="Email"
        name="email"
        onChange={handleChange}
      />
      <small className="text-danger">{error.email}</small>

      <input
        type="password"
        name="password"
        className="form-control mt-2 mb-1"
        placeholder="Password"
        onChange={handleChange}
      />
      <small className="text-danger">{error.password}</small>

      <input
        type="password"
        className="form-control mt-2 mb-1"
        placeholder="Confirm Password"
        onChange={(e)=>setData({...data, confirm:e.target.value})}
      />
      <small className="text-danger">{error.confirm}</small>

      <button className="btn btn-primary mt-3" onClick={handleNext}>
        Next
      </button>
    </div>
  );
}

export default Step1Account;