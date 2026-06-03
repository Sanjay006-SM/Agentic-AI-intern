# AI-Based Plant Leaf Disease Detection System

A full-stack AI application with a React frontend and FastAPI backend. The backend loads an existing TensorFlow model and returns plant disease predictions, descriptions, symptoms, prevention, and treatment recommendations.

## Project Structure

- `backend/`
  - `main.py` - FastAPI application
  - `predictor.py` - image preprocessing and model inference
  - `labels.py` - class label mapping
  - `disease_info.json` - disease details for each label
  - `best_model.h5` - pre-trained TensorFlow model
  - `requirements.txt` - Python dependencies
- `frontend/`
  - React application powered by Vite
  - `package.json` - frontend dependencies and scripts
  - `src/` - React components and styling

## Prerequisites

- Python 3.10+ or newer
- Node.js 18+ and npm

## Setup Backend

1. Open a terminal in the project root:
   ```bash
   cd "c:/Users/acer/OneDrive/Desktop/AIagent/backend"
   python -m venv .venv
   .venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   ```

2. Run the backend:
   ```bash
   uvicorn main:app --reload
   ```

The API will start at `http://127.0.0.1:8000`.

## Setup Frontend

1. Open a terminal in the frontend folder:
   ```bash
   cd "c:/Users/acer/OneDrive/Desktop/AIagent/frontend"
   npm install
   npm run dev
   ```

2. Open the URL shown by Vite (usually `http://127.0.0.1:5173`).

## Usage

- Upload a plant leaf image.
- Click `Predict`.
- View the disease result and recommended actions.
- Use the `Print / Save as PDF` button to save the result.
- Prediction history is stored in local storage.

## Deployment Notes

- Build the frontend with `npm run build`.
- Serve the static frontend assets using any static host or integrate them with a production web server.
- Use `uvicorn main:app --host 0.0.0.0 --port 8000` for production, or wrap with `gunicorn` / `uvicorn` behind a reverse proxy.

## Notes

- The backend expects `backend/best_model.h5` to exist.
- Do not retrain the model or download a new dataset.
- The frontend uses Axios to communicate with `http://localhost:8000`.
