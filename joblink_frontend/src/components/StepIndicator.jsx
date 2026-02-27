function StepIndicator({ step }) {
  const steps = [1,2,3,4,5,6,7];

  return (
    <div className="d-flex justify-content-between mb-4">
      {steps.map((s) => (
        <div key={s} className="text-center flex-fill">
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: "50%",
              margin: "auto",
              backgroundColor: step >= s ? "#0d6efd" : "#ccc",
              color: "#fff",
              lineHeight: "30px"
            }}
          >
            {s}
          </div>
        </div>
      ))}
    </div>
  );
}

export default StepIndicator;