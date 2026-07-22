import { useState } from "react";
import { APPLICATION_MAP } from "../data";

function ApplicationSelector() {
  // Remembers which market is currently selected (null = none yet)
  const [selectedMarket, setSelectedMarket] = useState<string | null>(null);

  const markets = Object.keys(APPLICATION_MAP);
  const useCases = selectedMarket ? APPLICATION_MAP[selectedMarket] : null;

  return (
    <div className="application-box">
      <h2>
        <span>*</span> Choose Your Application
      </h2>

      <h3>MARKET</h3>

      <div className="application-grid">
        {markets.map((name) => {
          const count = Object.keys(APPLICATION_MAP[name]).length;
          return (
            <div
              className={`application-card ${selectedMarket === name ? "selected" : ""}`}
              key={name}
              onClick={() => setSelectedMarket(name)}
            >
              <h4>{name}</h4>
              <p>{count} use cases</p>
            </div>
          );
        })}
      </div>

      {/* Only appears after a market is clicked */}
      {useCases && (
        <>
          <h3>USE CASE</h3>
          <div className="application-grid">
            {Object.keys(useCases).map((name) => (
              <div className="application-card" key={name}>
                <h4>{name}</h4>
                <p>{useCases[name].length} meter{useCases[name].length > 1 ? "s" : ""}</p>
              </div>
            ))}
          </div>
        </>
      )}
        <div className="buttons">
        <button
            className="btn btn-primary, next"
            // disabled={!selectedUseCase}
        >
            Next: Select Meter →
        </button>
        </div>
    </div>
  );
}

export default ApplicationSelector;