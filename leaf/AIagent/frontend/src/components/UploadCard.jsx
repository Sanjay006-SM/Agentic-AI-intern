export default function UploadCard({ file, preview, onFileChange, onPredict, onClear, loading, error }) {
  const handleFileSelect = (event) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      onFileChange(selectedFile);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const droppedFile = event.dataTransfer.files?.[0];
    if (droppedFile) {
      onFileChange(droppedFile);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  return (
    <div className="panel upload-panel">
      <div className="panel-header">
        <div>
          <h2>Upload Leaf Image</h2>
          <p>Select a JPEG or PNG file to predict plant disease.</p>
        </div>
      </div>

      <div className="panel-body">
        <div
          className="drop-zone"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          aria-label="Drop leaf image here"
        >
          {preview ? (
            <img src={preview} alt="Leaf preview" className="preview-image" />
          ) : (
            <div className="drop-copy">
              <span>Drag & drop an image here</span>
              <small>or click to browse</small>
            </div>
          )}
          <input
            id="file-input"
            type="file"
            accept="image/*"
            className="file-input"
            onChange={handleFileSelect}
          />
        </div>

        {file && (
          <div className="file-summary">
            <strong>Selected file:</strong>
            <span>{file.name}</span>
          </div>
        )}

        {error && <div className="alert error">{error}</div>}

        <div className="button-group">
          <button className="button" onClick={onPredict} disabled={loading}>
            {loading ? "Predicting..." : "Predict"}
          </button>
          <button className="button outline" onClick={onClear} type="button">
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
