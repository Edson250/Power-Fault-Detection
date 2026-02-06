# AI-Based Fault Detection and Prediction Model for Power Distribution Systems

## Project Overview

This is an undergraduate capstone project that implements an intelligent fault detection and prediction system for power distribution networks using machine learning and deep learning techniques. The system simulates real-world power system data and provides real-time fault detection, prediction, and visualization through a web-based dashboard.

## System Features

### 1. **Fault Detection (Present)**
- Real-time binary classification (Normal vs Abnormal)
- Multi-class fault classification (Line-to-Ground, Line-to-Line, Three-Phase, etc.)
- Fault severity estimation
- Real-time alerts with severity levels

### 2. **Fault Prediction (Future)**
- Predictive analytics based on historical patterns
- Trend analysis for early warning
- Degradation tracking
- Lead-time forecasting

### 3. **Visualization Dashboard**
- Real-time system metrics visualization
- Fault logs and alerts
- Model performance metrics
- Interactive graphs and charts

### 4. **Machine Learning Pipeline**
- Automated data preprocessing
- Feature engineering
- Model training and evaluation
- Continuous model improvement

## Project Structure

```
Power Fault Detection/
├── data/                    # Data storage
│   ├── raw/                # Raw data files
│   └── processed/          # Processed data
├── models/                 # Trained ML models
│   ├── detection_model.pkl
│   └── prediction_model.pkl
├── src/                    # Core source code
│   ├── data_generator.py   # Synthetic data generation
│   ├── preprocessing.py    # Data preprocessing
│   ├── feature_engineering.py
│   ├── model_training.py   # Model training pipeline
│   ├── prediction.py       # Prediction functions
│   └── utils.py           # Utility functions
├── backend/               # Flask API backend
│   ├── app.py            # Main Flask application
│   ├── routes.py         # API endpoints
│   └── config.py         # Configuration
├── dashboard/            # Streamlit frontend
│   ├── app.py           # Dashboard interface
│   └── pages/           # Dashboard pages
├── notebooks/           # Jupyter notebooks for exploration
│   ├── 01_data_exploration.ipynb
│   ├── 02_model_training.ipynb
│   └── 03_evaluation.ipynb
├── tests/              # Unit tests
│   ├── test_data_generation.py
│   └── test_models.py
├── requirements.txt    # Python dependencies
└── README.md          # This file
```

## Tech Stack

- **Backend**: Python, Flask, TensorFlow, scikit-learn
- **Frontend**: Streamlit (web-based dashboard)
- **Database**: SQLite/PostgreSQL
- **ML Framework**: TensorFlow, scikit-learn
- **Data Processing**: Pandas, NumPy
- **Visualization**: Matplotlib, Seaborn, Plotly

## Installation & Setup

### Prerequisites
- Python 3.8+
- pip package manager

### 1. Clone/Download the Project
```bash
cd "c:\Users\edson\Documents\Power Fault Detection"
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Generate Synthetic Data
```bash
python src/data_generator.py
```

### 4. Train ML Models
```bash
python notebooks/02_model_training.ipynb
```

Or run the training script:
```bash
python src/model_training.py
```

## Usage

### Option 1: Streamlit Dashboard (Recommended for Beginners)
```bash
streamlit run dashboard/app.py
```
- Open your browser to `http://localhost:8501`
- Upload data or use simulated data
- View predictions and analytics in real-time

### Option 2: Flask Backend API
```bash
python backend/app.py
```
- API available at `http://localhost:5000`
- Use for integration with custom frontends

### Option 3: Jupyter Notebooks
```bash
jupyter notebook notebooks/
```
- Explore data, train models, and analyze results

## System Workflow

```
Simulated Data (Synthetic Power System Readings)
           ↓
Data Preprocessing & Feature Engineering
           ↓
Machine Learning Models (Detection + Prediction)
           ↓
Real-time Predictions & Alerts
           ↓
Visualization Dashboard
```

## Key Components

### Data Simulation Module (`src/data_generator.py`)
- Generates synthetic power system data
- Simulates normal operating conditions
- Creates various fault scenarios
- Exports to CSV/Database

### ML Pipeline (`src/model_training.py`)
- **Detection Model**: Classifies normal vs fault conditions
- **Prediction Model**: Predicts future faults
- Cross-validation and hyperparameter tuning
- Model persistence and versioning

### Web Dashboard (`dashboard/app.py`)
- Real-time metrics visualization
- Fault alert system
- Historical data analysis
- Model performance monitoring

### Backend API (`backend/app.py`)
- RESTful endpoints for predictions
- Data upload and management
- Model serving layer

## Machine Learning Models

### Detection Model
- **Algorithm**: Gradient Boosting / Neural Network
- **Input**: Voltage, Current, Frequency, Power Factor
- **Output**: Fault Type Classification
- **Metrics**: Accuracy, Precision, Recall, F1-Score

### Prediction Model
- **Algorithm**: LSTM / Time Series Forecasting
- **Input**: Historical sequence of system parameters
- **Output**: Probability of future fault
- **Metrics**: ROC-AUC, Confusion Matrix

## Data Schema

### Input Features
- **Voltage (V)**: Phase voltages (Va, Vb, Vc)
- **Current (A)**: Phase currents (Ia, Ib, Ic)
- **Frequency (Hz)**: System frequency
- **Power Factor**: Cosine of phase angle
- **Timestamp**: Data collection time

### Output Labels
- **Status**: Normal / Fault
- **Fault Type**: Line-to-Ground, Line-to-Line, Three-Phase, etc.
- **Severity**: Low, Medium, High, Critical

## Testing

Run unit tests:
```bash
pytest tests/
```

Generate coverage report:
```bash
pytest --cov=src tests/
```

## Future Enhancements

1. **Real Sensor Integration**: Connect to actual SCADA systems
2. **Cloud Deployment**: Deploy on AWS/GCP
3. **Mobile App**: Native mobile application
4. **Advanced Models**: Ensemble methods, attention mechanisms
5. **IoT Integration**: Edge computing capabilities
6. **Historical Analysis**: Long-term trend analysis

## Performance Metrics

- **Detection Accuracy**: >95%
- **Prediction Lead Time**: 5-30 minutes
- **False Alarm Rate**: <5%
- **System Response Time**: <100ms

## Contributors

- Student: [Your Name]
- University: [Your University]
- Advisor: [Professor Name]

## Acknowledgments

- IEEE Power System Test Cases
- Kaggle Power System Datasets
- TensorFlow & Scikit-learn communities

## License

This project is for educational purposes. All rights reserved.

## Contact & Support

For questions or issues, please refer to the documentation or contact your project advisor.

---

**Last Updated**: December 3, 2025
