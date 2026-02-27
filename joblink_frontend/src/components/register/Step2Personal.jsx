import React, { useState } from "react";
import { required, isNumber } from "../../utils/validation";

const Step2Personal = ({ data = {}, setData, nextStep, prevStep }) => {
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    let newErrors = {};

    if (!required(data.fullName)) {
      newErrors.fullName = "Full name is required";
    }

    if (!required(data.phone)) {
      newErrors.phone = "Phone is required";
    } else if (!isNumber(data.phone) || data.phone.length !== 10) {
      newErrors.phone = "Enter valid 10 digit number";
    }

    if (!required(data.dob)) {
      newErrors.dob = "Date of birth required";
    }

    if (!required(data.location)) {
      newErrors.location = "Location required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setErrors({});
      nextStep(); // ✅ correct place
      //prevStep();
    }
  };

  return (
    <div className="card p-4 shadow">
      <h4>Personal Details</h4>

      <input
        name="fullName"
        className="form-control my-2"
        placeholder="Full Name"
        value={data.fullName || ""}
        onChange={handleChange}
      />
      {errors.fullName && <p className="text-danger">{errors.fullName}</p>}

      <input
        name="phone"
        className="form-control my-2"
        placeholder="Phone"
        value={data.phone || ""}
        onChange={handleChange}
      />
      {errors.phone && <p className="text-danger">{errors.phone}</p>}

      <input
        type="date"
        name="dob"
        className="form-control my-2"
        value={data.dob || ""}
        onChange={handleChange}
      />
      {errors.dob && <p className="text-danger">{errors.dob}</p>}

      <input
        name="location"
        className="form-control my-2"
        placeholder="Location"
        value={data.location || ""}
        onChange={handleChange}
      />
      {errors.location && <p className="text-danger">{errors.location}</p>}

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

export default Step2Personal;