# 🚀 SUPER EASY START GUIDE

## Just 3 Steps!

### Step 1: Make sure you have Python
Download from: https://www.python.org/downloads/
(Check the box "Add Python to PATH" during installation)

### Step 2: Make sure you have Node.js
Download from: https://nodejs.org/
(Choose the LTS version)

### Step 3: Double-click this file:
```
START_EASY.bat
```

That's it! 🎉

---

## What it does automatically:

✅ Checks if Python and Node.js are installed
✅ Installs all required packages
✅ Trains the AI model (if needed)
✅ Starts the API server
✅ Starts the React dashboard
✅ Opens your browser automatically

---

## You'll see:

A browser window will open at: **http://localhost:3000**

Two command windows will open:
- One for API (keep it open)
- One for Dashboard (keep it open)

---

## If something goes wrong:

### "Python not found"
→ Install Python: https://www.python.org/downloads/

### "Node.js not found"
→ Install Node.js: https://nodejs.org/

### "Port already in use"
→ Close the windows and run START_EASY.bat again

### Still having issues?
→ Open PowerShell in this folder and run:
```powershell
# Option 1: Use Streamlit (simpler, no Node.js needed)
streamlit run app.py

# Option 2: Manual React setup
# Terminal 1:
cd api
python main.py

# Terminal 2:
cd web
npm install
npm run dev
```

---

## ⚡ Quick Test:

After the browser opens:
1. You'll see a dark blue dashboard
2. Enter any values (default values work fine)
3. Click "Detect Fault"
4. Should show: ✅ System Normal

---

## 🎯 That's all you need to know!

**Just double-click START_EASY.bat and you're done!**
