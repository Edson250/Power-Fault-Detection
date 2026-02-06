# 🚀 Quick Start Guide - React Dashboard

## Professional Power Fault Detection System
**Modern UI with Dark Blue, Sky Blue & White Theme**

---

## ⚡ Quick Start (3 Steps)

### Step 1: Install Dependencies

```powershell
# Install Python packages
pip install -r requirements.txt

# Install Node.js packages for React
cd web
npm install
cd ..
```

### Step 2: Train the Model (First Time Only)

```powershell
python train.py
```

This will:
- Generate training data
- Train the AI model
- Save it to `models/` folder
- Takes about 1-2 minutes

### Step 3: Start the System

Open **TWO** PowerShell terminals:

**Terminal 1 - Start API:**
```powershell
cd api
python main.py
```
You should see:
```
🚀 Starting Power Fault Detection API
📍 API: http://127.0.0.1:8000
📚 Docs: http://127.0.0.1:8000/docs
```

**Terminal 2 - Start React App:**
```powershell
cd web
npm run dev
```
You should see:
```
VITE ready in XXX ms
Local: http://localhost:3000
```

### Step 4: Open Dashboard

Open your browser and visit:
**http://localhost:3000**

---

## 🎨 Dashboard Features

### Color Scheme
- **Dark Blue (Navy):** `#0A1628` - Main background
- **Sky Blue:** `#38bdf8` - Accents and highlights
- **White:** `#ffffff` - Text and cards

### Pages
1. **Dashboard** 📊
   - Input sensor readings
   - Get instant fault predictions
   - View confidence levels
   - See recommendations

2. **Real-time Monitor** 📡
   - Continuous monitoring
   - Live sensor data stream
   - Auto-refresh every 2 seconds
   - Statistics summary

---

## 🔧 Troubleshooting

### API Not Loading?

**Check if model exists:**
```powershell
# Should see: fault_detection_model.pkl
dir models\
```

**If not, train it:**
```powershell
python train.py
```

### Port Already in Use?

**API (Port 8000):**
```powershell
# Find and kill process
netstat -ano | findstr :8000
taskkill /PID <PID_NUMBER> /F
```

**React (Port 3000):**
```powershell
# Find and kill process
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F
```

### React App Not Connecting to API?

1. Make sure API is running first
2. Check API URL in `web/src/App.jsx`:
   ```javascript
   const API_URL = 'http://127.0.0.1:8000'  // Should be this
   ```
3. Test API directly: http://127.0.0.1:8000/docs

### Node.js Not Installed?

Download from: https://nodejs.org/
(Use LTS version)

---

## 📦 What Gets Installed

### Python Packages
- `fastapi` - Modern API framework
- `uvicorn` - ASGI server
- `scikit-learn` - Machine learning
- `pandas` & `numpy` - Data processing
- `pydantic` - Data validation

### Node.js Packages
- `react` - UI framework
- `vite` - Fast build tool
- `axios` - HTTP client
- `tailwindcss` - Styling

---

## 🧪 Testing the System

### 1. Test API
Visit: http://127.0.0.1:8000/docs

Try the `/predict` endpoint with:
```json
{
  "voltage_a": 230,
  "voltage_b": 230,
  "voltage_c": 230,
  "current_a": 100,
  "current_b": 100,
  "current_c": 100,
  "frequency": 50,
  "power_factor": 0.95
}
```

### 2. Test Dashboard
1. Go to http://localhost:3000
2. Enter sensor readings
3. Click "Detect Fault"
4. Should see: ✅ System Normal

### 3. Test Real-time Monitor
1. Click "Real-time Monitor" tab
2. Click "Start Monitoring"
3. Watch live data stream

---

## 📊 Example Scenarios

### Normal Operation
```
Voltage A/B/C: 230V each
Current A/B/C: 100A each
Frequency: 50Hz
Power Factor: 0.95
→ Result: ✅ Normal
```

### Line-to-Ground Fault
```
Voltage A: 150V (low)
Voltage B: 230V
Voltage C: 230V
Current A: 150A (high)
Current B: 100A
Current C: 100A
→ Result: 🚨 Line-to-Ground
```

---

## 🔄 Development Workflow

### Making Changes

**Update React UI:**
1. Edit files in `web/src/`
2. Changes appear instantly (Hot reload)
3. No restart needed!

**Update API:**
1. Edit `api/main.py`
2. Press `Ctrl+C` in API terminal
3. Run `python main.py` again

**Retrain Model:**
```powershell
python train.py
```

---

## 📁 Project Structure

```
Power Fault Detection/
│
├── api/
│   └── main.py            # FastAPI backend (150 lines)
│
├── web/                   # React dashboard
│   ├── src/
│   │   ├── App.jsx        # Main app
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   └── Monitor.jsx
│   │   └── index.css     # Dark blue theme
│   ├── package.json
│   └── vite.config.js
│
├── core/                  # ML code
│   ├── preprocess.py
│   └── train.py
│
├── models/                # Trained models
│   └── fault_detection_model.pkl
│
├── train.py              # Quick train script
└── requirements.txt      # Python deps
```

---

## 🎯 Next Steps

1. **Customize Colors:**
   Edit `web/tailwind.config.js`

2. **Add Features:**
   - Historical data charts
   - Email alerts
   - Export reports

3. **Deploy:**
   - Backend: Railway, Heroku, AWS
   - Frontend: Vercel, Netlify

4. **Share:**
   - Push to GitHub
   - Share web/ folder
   - Document API endpoints

---

## 💡 Tips

1. **Keep both terminals open** while using the app
2. **Train model first** before starting dashboard
3. **Check API status** indicator in header
4. **Use /docs** endpoint for API testing
5. **Hot reload** works for React changes

---

## 🆘 Need Help?

1. **API Issues:** Check http://127.0.0.1:8000/health
2. **React Issues:** Check browser console (F12)
3. **Model Issues:** Run `python train.py`
4. **Port Issues:** See troubleshooting above

---

## ✅ Success Checklist

- [ ] Python packages installed
- [ ] Node.js packages installed  
- [ ] Model trained successfully
- [ ] API running on port 8000
- [ ] React app running on port 3000
- [ ] Dashboard loads in browser
- [ ] Predictions working
- [ ] Real-time monitor working

---

**🎉 Enjoy your professional fault detection system!**
