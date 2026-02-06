"""
Modern FastAPI Backend - Power Fault Detection
Clean, simple, fast API with auto-documentation
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import joblib
import numpy as np
from pathlib import Path
from datetime import datetime
import os

# Initialize FastAPI
app = FastAPI(
    title="Power Fault Detection API",
    description="AI-powered fault detection for power distribution systems",
    version="2.0.0"
)

# Enable CORS - Allow connections from React app
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model
MODEL = None
MODEL_PATH = Path("../models/fault_detection_model.pkl")  # Go up one level from api folder

def load_model():
    """Load the trained model"""
    global MODEL
    try:
        if MODEL_PATH.exists():
            MODEL = joblib.load(MODEL_PATH)
            print(f"✓ Model loaded from {MODEL_PATH}")
            return True
        else:
            print(f"⚠️ Model not found at {MODEL_PATH}")
            print("   Run: python train.py")
            return False
    except Exception as e:
        print(f"❌ Error loading model: {e}")
        return False

# Try to load model on startup
load_model()


# Data models
class SensorData(BaseModel):
    voltage_a: float = Field(..., ge=0, le=500, description="Phase A voltage (V)")
    voltage_b: float = Field(..., ge=0, le=500, description="Phase B voltage (V)")
    voltage_c: float = Field(..., ge=0, le=500, description="Phase C voltage (V)")
    current_a: float = Field(..., ge=0, le=1000, description="Phase A current (A)")
    current_b: float = Field(..., ge=0, le=1000, description="Phase B current (A)")
    current_c: float = Field(..., ge=0, le=1000, description="Phase C current (A)")
    frequency: float = Field(..., ge=45, le=65, description="Frequency (Hz)")
    power_factor: float = Field(..., ge=0, le=1, description="Power factor")

    class Config:
        json_schema_extra = {
            "example": {
                "voltage_a": 230.0,
                "voltage_b": 230.0,
                "voltage_c": 230.0,
                "current_a": 100.0,
                "current_b": 100.0,
                "current_c": 100.0,
                "frequency": 50.0,
                "power_factor": 0.95
            }
        }


class PredictionResponse(BaseModel):
    fault_type: str
    confidence: float
    timestamp: str
    severity: str


@app.get("/")
def root():
    """API health check"""
    return {
        "status": "running",
        "model_loaded": MODEL is not None,
        "timestamp": datetime.now().isoformat(),
        "message": "Power Fault Detection API v2.0"
    }


@app.get("/health")
def health():
    """Detailed health check"""
    return {
        "status": "healthy" if MODEL is not None else "model_not_loaded",
        "model_loaded": MODEL is not None,
        "model_path": str(MODEL_PATH),
        "model_exists": MODEL_PATH.exists(),
        "timestamp": datetime.now().isoformat()
    }


@app.post("/predict", response_model=PredictionResponse)
def predict(data: SensorData):
    """Predict fault type from sensor readings"""
    if MODEL is None:
        raise HTTPException(
            status_code=503, 
            detail="Model not loaded. Please train the model first by running: python train.py"
        )
    
    try:
        # Calculate engineered features
        voltage_rms = np.sqrt((data.voltage_a**2 + data.voltage_b**2 + data.voltage_c**2) / 3)
        current_rms = np.sqrt((data.current_a**2 + data.current_b**2 + data.current_c**2) / 3)
        v_avg = (data.voltage_a + data.voltage_b + data.voltage_c) / 3
        voltage_unbalance = abs(max(data.voltage_a, data.voltage_b, data.voltage_c) - v_avg) / v_avg
        total_power = (data.voltage_a * data.current_a + 
                       data.voltage_b * data.current_b + 
                       data.voltage_c * data.current_c) * data.power_factor
        
        # Prepare all 12 features (8 base + 4 engineered)
        features = np.array([[
            data.voltage_a, data.voltage_b, data.voltage_c,
            data.current_a, data.current_b, data.current_c,
            data.frequency, data.power_factor,
            voltage_rms, current_rms, voltage_unbalance, total_power
        ]])
        
        # Predict
        prediction = MODEL.predict(features)[0]
        probabilities = MODEL.predict_proba(features)[0]
        confidence = float(max(probabilities))
        
        # Convert "None" to "Normal" for consistency
        if prediction == "None":
            prediction = "Normal"
        
        # Determine severity
        if prediction == "Normal":
            severity = "OK"
        elif confidence > 0.8:
            severity = "Critical"
        else:
            severity = "Warning"
        
        return {
            "fault_type": prediction,
            "confidence": confidence,
            "timestamp": datetime.now().isoformat(),
            "severity": severity
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")


@app.post("/batch-predict")
def batch_predict(data_list: list[SensorData]):
    """Batch prediction for multiple readings"""
    if MODEL is None:
        raise HTTPException(
            status_code=503,
            detail="Model not loaded. Please train the model first."
        )
    
    results = []
    for data in data_list:
        features = np.array([[
            data.voltage_a, data.voltage_b, data.voltage_c,
            data.current_a, data.current_b, data.current_c,
            data.frequency, data.power_factor
        ]])
        
        prediction = MODEL.predict(features)[0]
        confidence = float(max(MODEL.predict_proba(features)[0]))
        
        results.append({
            "fault_type": prediction,
            "confidence": confidence
        })
    
    return {"predictions": results, "count": len(results)}


@app.post("/reload-model")
def reload_model():
    """Reload the model (useful after retraining)"""
    success = load_model()
    return {
        "success": success,
        "model_loaded": MODEL is not None,
        "timestamp": datetime.now().isoformat()
    }


if __name__ == "__main__":
    import uvicorn
    print("\n" + "="*60)
    print("  🚀 Starting Power Fault Detection API")
    print("="*60)
    print(f"  📍 API: http://127.0.0.1:8000")
    print(f"  📚 Docs: http://127.0.0.1:8000/docs")
    print(f"  📊 Alternative Docs: http://127.0.0.1:8000/redoc")
    print("="*60 + "\n")
    
    uvicorn.run(app, host="0.0.0.0", port=8000, log_level="info")
