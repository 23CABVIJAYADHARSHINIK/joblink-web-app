function RecruiterStep5Preferences({ data, setData, nextStep, prevStep }) {
  return (
    <div>
      <h5>Hiring Preferences</h5>

      <input
        className="form-control mb-2"
        placeholder="Hiring Role (Frontend Dev, UI/UX etc)"
        onChange={(e)=>setData({...data, jobRole:e.target.value})}
      />

      <button onClick={prevStep} className="btn btn-secondary">Back</button>
      <button onClick={nextStep} className="btn btn-primary ms-2">Next</button>
    </div>
  );
}

export default RecruiterStep5Preferences;