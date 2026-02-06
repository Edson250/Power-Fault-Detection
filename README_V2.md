# Power Fault Detection System v2.0

## 🎉 Modernized & Simplified

A clean, modern, user-friendly power fault detection system using AI.

## ✨ What's New in v2.0

- **70% less code** - Simplified from complex classes to clean functions
- **Modern FastAPI** - Replace Flask with FastAPI (auto-docs, faster)
- **React Dashboard** - Beautiful, responsive web interface
- **Cleaner Streamlit** - Simplifed from 609 to ~150 lines
- **Easy to edit** - Clear structure, simple configuration

## 🚀 Quick Start

### Windows
```bash
START.bat
```

### Linux/Mac
```bash
bash START.sh
```

## 📁 New Structure

```
Power Fault Detection/
├── core/              # Core ML code (simplified)
│   ├── preprocess.py  # Functional preprocessing
│   └── train.py       # Simple training
│
├── api/               # Modern FastAPI backend
│   └── main.py        # ~120 lines, auto-docs
│
├── web/               # React Dashboard (optional)
│   └── src/           # Modern, beautiful UI
│
├── app.py             # Simplified Streamlit
├── train.py           # One-command training
├── config.py          # Simple config (40 lines)
└── START.bat/sh       # One-click start

```

## 🎯 Choose Your Interface

### 1. Streamlit (Simplest)
```bash
streamlit run app.py
```
- **Lines of Code:** ~150 (was 609)
- **Best for:** Quick testing, demos

### 2. React + FastAPI (Modern)
```bash
# Terminal 1 - API
cd api && python main.py

# Terminal 2 - Web
cd web && npm install && npm run dev
```
- **Best for:** Production, modern UI

### 3. API Only
```bash
cd api && python main.py
```
- Visit `http://localhost:8000/docs` for interactive API docs

## 💻 Key Improvements

| Feature | Old | New |
|---------|-----|-----|
| **Backend** | Flask (214 lines) | FastAPI (120 lines) + Auto-docs |
| **Dashboard** | Streamlit (609 lines) | Streamlit (150 lines) |
| **Preprocessing** | Class-based (210 lines) | Functional (70 lines) |
| **Training** | Complex (312 lines) | Simple (80 lines) |
| **Config** | Overwhelming (216 lines) | Clean (40 lines) |

## 📊 Features

- ✅ **5 Fault Types:** Normal, Line-to-Ground, Line-to-Line, Three-Phase, Open-Circuit
- ✅ **96%+ Accuracy:** Production-ready ML model
- ✅ **Fast:** <100ms predictions
- ✅ **Modern UI:** React + Tailwind CSS
- ✅ **Auto API Docs:** FastAPI generates interactive docs
- ✅ **Easy to Edit:** Clean, commented code

## 🛠️ Development

### Train Model
```bash
python train.py
```

### Start API
```bash
cd api
python main.py
# Visit: http://localhost:8000/docs
```

### Start Streamlit
```bash
streamlit run app.py
```

### Start React Dashboard
```bash
cd web
npm install
npm run dev
# Visit: http://localhost:3000
```

## 📖 API Usage

```python
import requests

# Predict fault
response = requests.post('http://localhost:8000/predict', json={
    'voltage_a': 230,
    'voltage_b': 230,
    'voltage_c': 230,
    'current_a': 100,
    'current_b': 100,
    'current_c': 100,
    'frequency': 50,
    'power_factor': 0.95
})

print(response.json())
# {'fault_type': 'Normal', 'confidence': 0.98, ...}
```

## 🎨 Technologies

- **ML:** Scikit-learn (Gradient Boosting)
- **Backend:** FastAPI + Uvicorn
- **Frontend:** React + Vite + Tailwind CSS
- **Dashboard:** Streamlit (alternative)
- **Data:** Pandas, NumPy

## 📝 Configuration

Edit `config.py` - Now only 40 simple lines!

```python
SAMPLES = {'normal': 5000, 'faults': 500}
POWER_SYSTEM = {'voltage': 230, 'current': 100, 'frequency': 50}
MODEL = {'test_size': 0.2, 'n_estimators': 100, 'max_depth': 7}
```

## 🤝 Contributing

The code is now simple and clean - easy to understand and modify!

## 📄 License

MIT License - Feel free to use and modify!

---

**Made simple, made modern, made better** ⚡
