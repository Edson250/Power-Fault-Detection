"""
Quick Train Script
Train the model with one command
"""
import sys
sys.path.append('.')

from core.train import quick_train

if __name__ == "__main__":
    print("🚀 Starting quick training...")
    model, scaler, accuracy = quick_train("data/raw/power_system_data.csv")
    print(f"\n✓ Training complete! Accuracy: {accuracy:.2%}")
    print("✓ Model saved to models/")
