function RecruiterStep4Company({ data, setData, nextStep, prevStep }) {
  return (
    <div>
      <h5>Company Details</h5>

      <input
        className="form-control mb-2"
        placeholder="Company Name"
        onChange={(e)=>setData({...data, companyName:e.target.value})}
      />

      <input
        className="form-control mb-2"
        placeholder="Company Location"
        onChange={(e)=>setData({...data, companyLocation:e.target.value})}
      />

      <button onClick={prevStep} className="btn btn-secondary">Back</button>
      <button onClick={nextStep} className="btn btn-primary ms-2">Next</button>
    </div>
  );
}

export default RecruiterStep4Company;