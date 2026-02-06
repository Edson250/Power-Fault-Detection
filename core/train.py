"""
Simple Model Training - Easy to understand and modify
"""
from sklearn.ensemble import GradientBoostingClassifier, RandomForestClassifier
from sklearn.metrics import classification_report, accuracy_score, confusion_matrix
import joblib
import numpy as np


def train_model(X_train, y_train, model_type='gradient_boost'):
    """Train fault detection model"""
    print(f"\n🚀 Training {model_type}...")
    
    if model_type == 'gradient_boost':
        model = GradientBoostingClassifier(
            n_estimators=100,
            max_depth=7,
            learning_rate=0.1,
            random_state=42
        )
    else:  # random_forest
        model = RandomForestClassifier(
            n_estimators=100,
            max_depth=15,
            random_state=42,
            n_jobs=-1
        )
    
    model.fit(X_train, y_train)
    print("✓ Training complete")
    return model


def evaluate_model(model, X_test, y_test):
    """Evaluate model performance"""
    predictions = model.predict(X_test)
    accuracy = accuracy_score(y_test, predictions)
    
    print(f"\n📊 Results:")
    print(f"   Accuracy: {accuracy:.2%}")
    print("\n" + classification_report(y_test, predictions))
    
    return accuracy


def save_model(model, scaler, model_path='models/fault_detection_model.pkl', 
               scaler_path='models/scaler.pkl'):
    """Save trained model and scaler"""
    joblib.dump(model, model_path)
    joblib.dump(scaler, scaler_path)
    print(f"✓ Model saved to {model_path}")


def quick_train(data_path: str):
    """One-function training pipeline"""
    from core.preprocess import full_pipeline
    
    # Prepare data
    X_train, X_test, y_train, y_test, scaler = full_pipeline(data_path)
    
    # Train
    model = train_model(X_train, y_train)
    
    # Evaluate
    accuracy = evaluate_model(model, X_test, y_test)
    
    # Save
    save_model(model, scaler)
    
    return model, scaler, accuracy


if __name__ == "__main__":
    # Quick training
    quick_train("data/raw/power_system_data.csv")
