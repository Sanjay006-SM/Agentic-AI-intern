import { useEffect, useState } from "react";
import { predictImage } from "./api";
import UploadCard from "./components/UploadCard";
import ResultCard from "./components/ResultCard";

const HISTORY_KEY = "plant-disease-history";

function App() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(HISTORY_KEY);
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  const handleFileChange = (selectedFile) => {
    setError("");
    setResult(null);
    setFile(selectedFile);
  };

  const handlePredict = async () => {
    if (!file) {
      setError("Please upload a plant leaf image before predicting.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await predictImage(file);
      setResult(response);
      const entry = {
        ...response,
        timestamp: new Date().toISOString(),
      };
      const nextHistory = [entry, ...history].slice(0, 8);
      setHistory(nextHistory);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(nextHistory));
    } catch (err) {
      setError(err.response?.data?.detail ?? err.message ?? "Prediction failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setFile(null);
    setResult(null);
    setError("");
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem(HISTORY_KEY);
  };

  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="app-shell">
      <header className="navbar">
        <div className="brand">PlantGuard AI</div>
        <button className="button outline" onClick={() => setDarkMode((current) => !current)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </header>

      <main className="page-content">
        <section className="hero-panel">
          <div>
            <p className="eyebrow">AI Plant Leaf Disease Detection</p>
            <h1>Upload a leaf image and get instant disease analysis.</h1>
            <p className="hero-copy">
              Use the existing TensorFlow model to identify plant disease, confidence score, and
              treatment recommendations instantly.
            </p>
            <div className="hero-actions">
              <button className="button" onClick={() => document.getElementById("file-input").click()}>
                Choose Image
              </button>
              <button className="button outline" onClick={handleDownload} disabled={!result}>
                Download Result
              </button>
            </div>
          </div>
          <div className="hero-card">
            <strong>Quick steps</strong>
            <ol>
              <li>Upload a plant leaf image.</li>
              <li>Run prediction.</li>
              <li>Review disease details and prevention tips.</li>
            </ol>
          </div>
        </section>

        <section className="grid-two">
          <UploadCard
            file={file}
            preview={preview}
            onFileChange={handleFileChange}
            onPredict={handlePredict}
            onClear={handleClear}
            loading={loading}
            error={error}
          />

          <div className="panel">
            <div className="panel-header">
              <div>
                <h2>Prediction Result</h2>
                <p>Results appear here after the model finishes analyzing your image.</p>
              </div>
            </div>
            <div className="panel-body">
              {result ? (
                <ResultCard result={result} onDownload={handleDownload} />
              ) : (
                <div className="empty-state">
                  <p>Upload a leaf image and press Predict to see plant health details.</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="panel history-panel">
          <div className="panel-header">
            <div>
              <h2>Prediction History</h2>
              <p>Saved locally in your browser for quick review.</p>
            </div>
            <button className="button outline" onClick={handleClearHistory}>
              Clear History
            </button>
          </div>

          {history.length > 0 ? (
            <div className="history-grid">
              {history.map((item, index) => (
                <article key={`${item.plant}-${index}`} className="history-card">
                  <div className="history-card-top">
                    <span className="tag">{item.plant}</span>
                    <span>{new Date(item.timestamp).toLocaleString()}</span>
                  </div>
                  <h3>{item.disease}</h3>
                  <p className="history-score">Confidence: {item.confidence}%</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No history yet. Predictions will appear here after you run the model.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
