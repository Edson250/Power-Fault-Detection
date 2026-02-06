# Power Fault Detection System - React Dashboard

## 🎨 Professional UI Design
**Colors: Dark Blue (#0A1628) • Sky Blue (#38bdf8) • White (#FFFFFF)**

A modern, professional web application for real-time power system fault detection using AI.

![System Status](https://img.shields.io/badge/Status-Production%20Ready-green)
![React](https://img.shields.io/badge/React-18.2-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104-green)
![Python](https://img.shields.io/badge/Python-3.8+-blue)

---

## ✨ Features

- 🎯 **AI-Powered Detection** - 96%+ accuracy
- ⚡ **Real-time Monitoring** - Live sensor data streaming
- 🎨 **Modern UI** - Professional dark theme
- 📊 **Interactive Dashboard** - Beautiful visualizations
- 🚀 **Fast API** - FastAPI with auto-documentation
- 📱 **Responsive** - Works on all devices
- 🔄 **Hot Reload** - Instant updates during development

---

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+ and npm
- 5 minutes of your time

### Installation

**1. Clone and Install**
```bash
# Install Python dependencies
pip install -r requirements.txt

# Install Node.js dependencies
cd web
npm install
cd ..
```

**2. Train Model (First Time)**
```bash
python train.py
```
⏱️ Takes ~1-2 minutes

**3. Run the System**

Open **two terminals**:

**Terminal 1 - API Server:**
```bash
cd api
python main.py
```
✓ API: http://127.0.0.1:8000
✓ Docs: http://127.0.0.1:8000/docs

**Terminal 2 - React Dashboard:**
```bash
cd web
npm run dev
```
✓ Dashboard: http://localhost:3000

**4. Open Browser**
Navigate to: **http://localhost:3000**

---

## 📸 Screenshots

### Dashboard
![Dashboard](https://via.placeholder.com/800x400/0A1628/38bdf8?text=Dashboard+View)

**Features:**
- Input sensor readings
- Instant fault detection
- Confidence levels
- Real-time recommendations

### Real-time Monitor
![Monitor](https://via.placeholder.com/800x400/0A1628/38bdf8?text=Real-time+Monitor)

**Features:**
- Live data streaming
- Continuous monitoring
- Statistics summary
- Automatic fault alerts

---

## 🎨 Design System

### Color Palette
```css
/* Primary Colors */
Navy 900:  #0A1628  /* Main background */
Navy 800:  #1a2332  /* Cards */
Navy 700:  #1e2a3a  /* Inputs */

/* Accent Colors */
Sky 400:   #38bdf8  /* Primary accent */
Sky 500:   #0ea5e9  /* Hover states */
Sky 600:   #0284c7  /* Active states */

/* Text */
White:     #FFFFFF  /* Primary text */
Sky 400:   #38bdf8  /* Secondary text */
```

### Typography
- **Font:** System fonts (SF Pro, Segoe UI, Roboto)
- **Headers:** Bold, 2xl-3xl
- **Body:** Regular, sm-base
- **Code:** Monospace

---

## 🏗️ Project Structure

```
Power Fault Detection/
│
├── api/                          # FastAPI Backend
│   └── main.py                   # API endpoints (150 lines)
│
├── web/                          # React Dashboard
│   ├── src/
│   │   ├── App.jsx              # Main application
│   │   ├── components/
│   │   │   ├── Dashboard.jsx    # Fault detection UI
│   │   │   └── Monitor.jsx      # Real-time monitoring
│   │   └── index.css            # Global styles
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js       # Theme configuration
│
├── core/                         # ML Core
│   ├── preprocess.py            # Data processing
│   └── train.py                 # Model training
│
├── models/                       # Trained Models
│   └── fault_detection_model.pkl
│
├── data/                         # Training Data
│   └── raw/
│       └── power_system_data.csv
│
├── train.py                      # Quick train script
├── requirements.txt              # Python dependencies
├── REACT_QUICKSTART.md          # Quick start guide
└── SETUP_REACT.bat              # Auto setup script
```

---

## 🔧 Development

### Running in Development Mode

Both API and React app support hot reload:

```bash
# Terminal 1 - API (auto-reloads on code changes)
cd api
python main.py

# Terminal 2 - React (hot reload enabled)
cd web
npm run dev
```

### Building for Production

```bash
cd web
npm run build
```

Output: `web/dist/` - Ready to deploy!

---

## 📡 API Documentation

### Endpoints

**GET /** - Health check
```json
{
  "status": "running",
  "model_loaded": true,
  "timestamp": "2026-02-06T10:30:00"
}
```

**POST /predict** - Detect fault
```json
{
  "voltage_a": 230.0,
  "voltage_b": 230.0,
  "voltage_c": 230.0,
  "current_a": 100.0,
  "current_b": 100.0,
  "current_c": 100.0,
  "frequency": 50.0,
  "power_factor": 0.95
}
```

Response:
```json
{
  "fault_type": "Normal",
  "confidence": 0.98,
  "timestamp": "2026-02-06T10:30:00",
  "severity": "OK"
}
```

**Interactive Docs:** http://127.0.0.1:8000/docs

---

## 🧪 Testing

### Test API
```bash
# Visit in browser
http://127.0.0.1:8000/docs

# Or use curl
curl -X POST "http://127.0.0.1:8000/predict" \
  -H "Content-Type: application/json" \
  -d '{"voltage_a":230,"voltage_b":230,"voltage_c":230,"current_a":100,"current_b":100,"current_c":100,"frequency":50,"power_factor":0.95}'
```

### Test Dashboard
1. Open http://localhost:3000
2. Enter test values
3. Click "Detect Fault"
4. Should see: ✅ System Normal

---

## 🎯 Fault Types

The system detects 5 fault types:

1. **Normal** ✅ - System operating correctly
2. **Line-to-Ground** ⚠️ - Single phase to ground fault
3. **Line-to-Line** ⚠️ - Two phases shorted
4. **Three-Phase** 🚨 - All phases faulted (critical)
5. **Open-Circuit** ⚠️ - Phase disconnection

---

## 📦 Deployment

### Backend (API)

**Option 1: Railway**
```bash
# railway.yml
python api/main.py
```

**Option 2: Heroku**
```bash
# Procfile
web: cd api && uvicorn main:app --host 0.0.0.0 --port $PORT
```

### Frontend (React)

**Option 1: Vercel**
```bash
cd web
npm run build
# Deploy dist/ folder
```

**Option 2: Netlify**
```bash
cd web
npm run build
# Drag and drop dist/ folder
```

**Update API URL in production:**
Edit `web/src/App.jsx`:
```javascript
const API_URL = 'https://your-api.com'
```

---

## 🤝 Sharing This Project

### For Developers

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Share Repository:**
   - Include this README
   - Add screenshots to `/docs`
   - Update API URL instructions

### For Non-Developers

1. **ZIP the project:**
   - Remove `node_modules/`, `__pycache__/`
   - Include `REACT_QUICKSTART.md`
   - Include `SETUP_REACT.bat`

2. **Provide Instructions:**
   - Install Python: https://python.org
   - Install Node.js: https://nodejs.org
   - Run `SETUP_REACT.bat`

---

## 🔒 Security Notes

For production deployment:

1. **Update CORS settings** in `api/main.py`:
```python
allow_origins=["https://yourdomain.com"]
```

2. **Add authentication** if needed
3. **Use HTTPS** for all connections
4. **Set environment variables** for sensitive data
5. **Enable rate limiting**

---

## ⚡ Performance

- **API Response:** < 100ms
- **Dashboard Load:** < 1s
- **Real-time Updates:** Every 2s
- **Model Accuracy:** 96%+

---

## 🐛 Troubleshooting

### API won't start
```bash
# Check if port 8000 is in use
netstat -ano | findstr :8000

# Kill process if needed
taskkill /PID <PID> /F
```

### React app won't start
```bash
# Delete node_modules and reinstall
cd web
rm -rf node_modules
npm install
```

### Model not loading
```bash
# Retrain the model
python train.py
```

### Connection refused
- Make sure API is running first
- Check firewall settings
- Verify API URL in `web/src/App.jsx`

---

## 📚 Technologies Used

- **Frontend:** React 18, Vite, Tailwind CSS
- **Backend:** FastAPI, Uvicorn, Pydantic
- **ML:** Scikit-learn, Pandas, NumPy
- **Dev Tools:** Hot reload, Auto-docs, ESLint

---

## 📝 License

MIT License - Feel free to use and modify!

---

## 👨‍💻 Contributing

Contributions welcome! Here's how:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

## 🌟 Acknowledgments

- **Design Inspiration:** B2S Agile Hub
- **Color Scheme:** Professional dark theme
- **Icons:** Emoji for simplicity

---

## 📞 Support

Need help?
- 📖 Read: `REACT_QUICKSTART.md`
- 🐛 Issues: Open a GitHub issue
- 💬 Discussions: GitHub Discussions

---

**Made with ⚡ by Power Systems Team**

**Ready to detect faults like a pro!** 🚀
