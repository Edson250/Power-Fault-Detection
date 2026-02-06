"""
Simple Configuration - Easy to understand and modify
"""

# Data Generation
SAMPLES = {
    'normal': 5000,
    'faults': 500  # per fault type
}

# System Parameters
POWER_SYSTEM = {
    'voltage': 230,      # V
    'current': 100,      # A
    'frequency': 50      # Hz
}

# Model Settings
MODEL = {
    'test_size': 0.2,
    'n_estimators': 100,
    'max_depth': 7,
    'random_state': 42
}

# Paths
PATHS = {
    'data': 'data/raw/power_system_data.csv',
    'model': 'models/fault_detection_model.pkl',
    'scaler': 'models/scaler.pkl'
}

# Fault Types
FAULT_TYPES = {
    0: 'Line-to-Ground',
    1: 'Line-to-Line',
    2: 'Normal',
    3: 'Open-Circuit',
    4: 'Three-Phase'
}
