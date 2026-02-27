import React, { useState } from "react";

const Step5Resume = ({ data = {}, setData, nextStep, prevStep }) => {
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    const resumeFile = e.target.files[0];

    if (!resumeFile) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(resumeFile.type)) {
      setError("Only PDF or DOC/DOCX files are allowed");
      return;
    }

    setError("");

    setData({
      ...data,
      resumeFile: resumeFile,
    });
  };

  const handleNext = () => {
    if (!data.resumeFile) {
      setError("Please upload your resume");
    } else {
      setError("");
      nextStep();
    }
  };

  return (
    <div className="card p-4 shadow">
      <h4>Upload Resume</h4>

      {/* File Input */}
      <input
        type="file"
        name="resume"
        className="form-control my-3"
        accept=".pdf,.doc,.docx"
        onChange={handleFileChange}
      />

      {/* File Name Preview */}
      {data.resume && (
        <p className="text-success">
          Selected File: {data.resume.name}
        </p>
      )}

      {/* Error */}
      {error && <p className="text-danger">{error}</p>}

      {/* Buttons */}
      <div className="d-flex justify-content-between mt-4">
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

export default Step5Resume;