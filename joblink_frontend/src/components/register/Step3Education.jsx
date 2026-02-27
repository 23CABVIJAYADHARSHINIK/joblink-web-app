import React, { useState } from "react";
import { required, isNumber } from "../../utils/validation";

const Step3Education = ({ data = {}, setData, nextStep, prevStep }) => {
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    let newErrors = {};

    if (!required(data.degree)) {
      newErrors.degree = "Degree is required";
    }

    if (!required(data.college)) {
      newErrors.college = "College name is required";
    }

    if (!required(data.cgpa)) {
      newErrors.cgpa = "CGPA is required";
    } else if (!isNumber(data.cgpa) || data.cgpa > 10) {
      newErrors.cgpa = "Enter valid CGPA (0 - 10)";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setErrors({});
      nextStep(); // go to Step 4 🚀
    }
  };

  return (
    <div className="card p-4 shadow">
      <h4>Education Details</h4>

      <input
        name="degree"
        className="form-control my-2"
        placeholder="Degree (BCA, BSc, BE...)"
        value={data.degree || ""}
        onChange={handleChange}
      />
      {errors.degree && <p className="text-danger">{errors.degree}</p>}

      <input
        name="college"
        className="form-control my-2"
        placeholder="College Name"
        value={data.college || ""}
        onChange={handleChange}
      />
      {errors.college && <p className="text-danger">{errors.college}</p>}

      <input
        name="cgpa"
        className="form-control my-2"
        placeholder="CGPA"
        value={data.cgpa || ""}
        onChange={handleChange}
      />
      {errors.cgpa && <p className="text-danger">{errors.cgpa}</p>}

      <div className="d-flex justify-content-between mt-3">
        <button className="btn btn-secondary" onClick={prevStep}>
          Back
        </button>

        <button className="btn btn-primary" onClick={handleNext}>
          Next
        </button>
      </div>
    </div>
  );
};

export default Step3Education;