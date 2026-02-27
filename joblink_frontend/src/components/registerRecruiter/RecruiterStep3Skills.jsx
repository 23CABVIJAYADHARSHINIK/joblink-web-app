function RecruiterStep3Skills({ data, setData, nextStep, prevStep }) {
  return (
    <div>
      <h5>Skills & Experience</h5>

      <input
        className="form-control mb-2"
        placeholder="Skills (React, Java, etc)"
        onChange={(e)=>setData({...data, skills:e.target.value})}
      />

      <input
        className="form-control mb-2"
        placeholder="Work Experience (e.g 3 years)"
        onChange={(e)=>setData({...data, experience:e.target.value})}
      />

      <button onClick={prevStep} className="btn btn-secondary">Back</button>
      <button onClick={nextStep} className="btn btn-primary ms-2">Next</button>
    </div>
  );
}

export default RecruiterStep3Skills;