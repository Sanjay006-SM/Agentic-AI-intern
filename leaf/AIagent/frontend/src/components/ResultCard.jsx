export default function ResultCard({ result, onDownload }) {
  return (
    <div className="result-card">
      <div className="result-header">
        <div>
          <h3>{result.disease}</h3>
          <p>{result.plant}</p>
        </div>
        <div className="confidence-badge">{result.confidence}%</div>
      </div>

      <div className="result-section">
        <h4>Description</h4>
        <p>{result.description}</p>
      </div>

      <div className="result-grid">
        <div>
          <h4>Symptoms</h4>
          <ul>
            {result.symptoms.map((symptom, index) => (
              <li key={index}>{symptom}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Prevention</h4>
          <ul>
            {result.prevention.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="result-section">
        <h4>Treatment</h4>
        <ul>
          {result.treatment.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <button className="button" onClick={onDownload} type="button">
        Print / Save as PDF
      </button>
    </div>
  );
}
