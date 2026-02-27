import React, { useState } from "react";

const Step4Skills = ({ data = {}, setData, nextStep, prevStep }) => {
  const [skillInput, setSkillInput] = useState("");
  const [error, setError] = useState("");

  const skills = data.skills || [];

  const addSkill = () => {
    if (skillInput.trim() === "") return;

    if (!skills.includes(skillInput.trim())) {
      setData({
        ...data,
        skills: [...skills, skillInput.trim()],
      });
    }

    setSkillInput("");
  };

  const removeSkill = (skill) => {
    const updated = skills.filter((s) => s !== skill);
    setData({ ...data, skills: updated });
  };

  const handleNext = () => {
    if (!skills || skills.length === 0) {
      setError("Please add at least one skill");
    } else {
      setError("");
      nextStep();
    }
  };

  return (
    <div className="card p-4 shadow">
      <h4>Skills</h4>

      {/* Input + Add button */}
      <div className="d-flex gap-2 my-2">
        <input
          className="form-control"
          name="skills"
          placeholder="Enter a skill (Java, React...)"
          value={skillInput}
          onChange={(e) => setSkillInput(e.target.value)}
        />
        <button className="btn btn-success" onClick={addSkill}>
          Add
        </button>
      </div>

      {/* Error */}
      {error && <p className="text-danger">{error}</p>}

      {/* Skill Chips */}
      <div className="d-flex flex-wrap gap-2 mt-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="badge bg-primary d-flex align-items-center"
            style={{ padding: "8px 12px", fontSize: "14px" }}
          >
            {skill}
            <button
              className="btn-close btn-close-white ms-2"
              style={{ fontSize: "10px" }}
              onClick={() => removeSkill(skill)}
            ></button>
          </span>
        ))}
      </div>

      {/* Navigation buttons */}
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

export default Step4Skills;