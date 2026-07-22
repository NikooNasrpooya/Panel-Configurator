const steps = [
  "Application",
  "Select Meter",
  "Configure Meter",
  "Add Modules",
  "Panel Config",
  "Result"
];

function StepNavigation() {
  return (
    <div className="steps">
      {steps.map((step, index) => (
        <div 
          key={step}
          className={`step ${index === 0 ? "active" : ""}`}
        >
          <strong>{index + 1}</strong>
          <span>{step}</span>
        </div>
      ))}
    </div>
  );
}

export default StepNavigation;