function ProgressBar({ step }) {
  const percent = (step / 7) * 100;

  return (
    <div className="mb-4">
      <div className="d-flex justify-content-between mb-1">
        <small>Step {step} of 7</small>
        <small>{Math.round(percent)}%</small>
      </div>

      <div className="progress" style={{ height: "8px" }}>
        <div
          className="progress-bar bg-primary"
          style={{ width: `${percent}%` }}
        ></div>
      </div>
    </div>
  );
}

export default ProgressBar;