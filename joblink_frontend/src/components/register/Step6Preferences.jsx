import { useState } from "react";
import { validateStep6 } from "../../utils/validation";

function Step6Preferences({ data, setData, nextStep, prevStep }) {

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const handleNext = () => {
    const validationErrors = validateStep6(data);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    nextStep();
  };

  return (
    <div className="step-card">

      <h2>Job Preferences</h2>

      <input
        type="text"
        name="jobRole"
        placeholder="Preferred Job Role"
        value={data.jobRole || ""}
        onChange={handleChange}
      />
      <p className="error">{errors.jobRole}</p>

      <input
        type="text"
        name="preferredLocation"
        placeholder="Preferred Location"
        value={data.preferredLocation || ""}
        onChange={handleChange}
      />
      <p className="error">{errors.preferredLocation}</p>

      <input
        type="number"
        name="expectedSalary"
        placeholder="Expected Salary (per month)"
        value={data.expectedSalary || ""}
        onChange={handleChange}
      />
      <p className="error">{errors.expectedSalary}</p>

      <select
        name="jobType"
        value={data.jobType || ""}
        onChange={handleChange}
      >
        <option value="">Select Job Type</option>
        <option value="Full-time">Full-time</option>
        <option value="Part-time">Part-time</option>
        <option value="Remote">Remote</option>
        <option value="Internship">Internship</option>
      </select>
      <p className="error">{errors.jobType}</p>

      <div className="btn-group">
        <button onClick={prevStep}>⬅ Back</button>
        <button onClick={handleNext}>Next ➡</button>
      </div>

    </div>
  );
}
export default  Step6Preferences;