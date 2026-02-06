"""
Simple Data Preprocessing - Functional Style
Clean, easy-to-edit preprocessing functions
"""
import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split


def load_data(path: str) -> pd.DataFrame:
    """Load CSV data"""
    df = pd.read_csv(path)
    print(f"✓ Loaded {len(df)} samples with {len(df.columns)} features")
    return df


def create_features(df: pd.DataFrame) -> pd.DataFrame:
    """Add engineering features"""
    # RMS values
    df['voltage_rms'] = np.sqrt((df['voltage_a']**2 + df['voltage_b']**2 + df['voltage_c']**2) / 3)
    df['current_rms'] = np.sqrt((df['current_a']**2 + df['current_b']**2 + df['current_c']**2) / 3)
    
    # Unbalance
    v_avg = (df['voltage_a'] + df['voltage_b'] + df['voltage_c']) / 3
    df['voltage_unbalance'] = abs(df[['voltage_a','voltage_b','voltage_c']].max(axis=1) - v_avg) / v_avg
    
    # Power
    df['total_power'] = (df['voltage_a'] * df['current_a'] + 
                         df['voltage_b'] * df['current_b'] + 
                         df['voltage_c'] * df['current_c']) * df['power_factor']
    
    return df


def prepare_data(df: pd.DataFrame, target_col: str = 'fault_type'):
    """Split and normalize data"""
    # Drop non-numeric columns (like timestamps)
    numeric_cols = df.select_dtypes(include=[np.number]).columns.tolist()
    
    # Handle missing values
    df = df.fillna(df.mean(numeric_only=True))
    
    # Drop rows with NaN in target
    df = df.dropna(subset=[target_col])
    
    # Features - only numeric columns excluding target
    feature_cols = [c for c in numeric_cols if c != target_col]
    X = df[feature_cols].values
    y = df[target_col].values
    
    # Split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    # Normalize
    scaler = StandardScaler()
    X_train = scaler.fit_transform(X_train)
    X_test = scaler.transform(X_test)
    
    print(f"✓ Train: {len(X_train)} | Test: {len(X_test)}")
    
    return X_train, X_test, y_train, y_test, scaler


def preprocess_for_prediction(data: dict, scaler: StandardScaler) -> np.ndarray:
    """Prepare single sample for prediction"""
    # Calculate engineered features
    voltage_rms = np.sqrt((data['voltage_a']**2 + data['voltage_b']**2 + data['voltage_c']**2) / 3)
    current_rms = np.sqrt((data['current_a']**2 + data['current_b']**2 + data['current_c']**2) / 3)
    v_avg = (data['voltage_a'] + data['voltage_b'] + data['voltage_c']) / 3
    voltage_unbalance = abs(max(data['voltage_a'], data['voltage_b'], data['voltage_c']) - v_avg) / v_avg
    total_power = (data['voltage_a'] * data['current_a'] + 
                   data['voltage_b'] * data['current_b'] + 
                   data['voltage_c'] * data['current_c']) * data['power_factor']
    
    # All 12 features in same order as training
    features = np.array([[
        data['voltage_a'], data['voltage_b'], data['voltage_c'],
        data['current_a'], data['current_b'], data['current_c'],
        data['frequency'], data['power_factor'],
        voltage_rms, current_rms, voltage_unbalance, total_power
    ]])
    return scaler.transform(features)


# Simple pipeline
def full_pipeline(data_path: str, target: str = 'fault_type'):
    """Complete preprocessing pipeline"""
    df = load_data(data_path)
    df = create_features(df)
    return prepare_data(df, target)
