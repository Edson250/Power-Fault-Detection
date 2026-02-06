# Fault Type Detection - Visual Guide

## Side-by-Side Comparison of All Fault Types

### 1. NORMAL OPERATION ✓
```
Power Grid View:
    ___A___ (230V) ___B___ (230V) ___C___ (230V)
    |                |                |
    Load-60A         Load-60A         Load-60A
    |________________|________________|
                    
Status: ✓ All balanced and equal
Voltages: All ~230V (same)
Currents: All ~60A (same)
Imbalance: 0%
Model Says: "Normal Operation" ✅
```

---

### 2. LINE-TO-LINE FAULT ⚡
```
Power Grid View:
    ___A___ (230V) ___B___ (120V) ___C___ (120V)
    |                |              X (SHORT CIRCUIT)
    Load-80A         Load-120A─────Load-120A
    |________________|______________|
                    
Status: ⚠️ Two phases shorted together
Voltages: A=230V, B=C=120V (NOT equal)
Currents: A=80A, B=C=120A (high on B,C)
Imbalance: 40-50%
Model Says: "Line-to-Line Fault" ⚠️
Pattern: Two phases equal but different from third
```

---

### 3. LINE-TO-GROUND FAULT 🔌
```
Power Grid View:
    ___A___ (50V)  ___B___ (230V) ___C___ (230V)
    |                |                |
    Load-180A        Load-60A         Load-60A
    |                |                |
    X (GROUND)  ─────┴────────────────┴─────
    
Status: 🔴 One phase to earth (worst imbalance)
Voltages: A=50V (LOW!), B=C=230V (normal)
Currents: A=180A (EXTREME!), B=C=60A (normal)
Imbalance: 60-70%
Model Says: "Line-to-Ground Fault" ⚠️
Pattern: ONE phase severely different (both voltage AND current)
```

---

### 4. THREE-PHASE FAULT 🔄
```
Power Grid View:
    ___A___ (30V)  ___B___ (30V)  ___C___ (30V)
    |                |                |
    Load-200A        Load-200A        Load-200A
    |________________|________________|
         ALL SHORTED (SYSTEM COLLAPSE)
    
Status: 🔴 Complete system failure (symmetric fault)
Voltages: All ~30V (ALL LOW - equal to each other)
Currents: All ~200A (ALL EXTREME - equal to each other)
Imbalance: 0% (but all values bad!)
Model Says: "Three-Phase Fault" 🔴
Pattern: SYMMETRIC but all values critical
```

---

### 5. OPEN-CIRCUIT FAULT ⊗
```
Power Grid View:
    ___A___ (0V)   ___B___ (230V) ___C___ (230V)
    X (BREAK)        |                |
    NO PATH          Load-60A         Load-60A
    |________________|________________|
    0A               
                    
Status: ⚠️ One phase wire broken (no current path)
Voltages: A=0V (ZERO), B=C=230V (normal)
Currents: A=0A (NO CURRENT!), B=C=60A (normal)
Imbalance: 80%+
Model Says: "Open-Circuit Fault" ⚠️
Pattern: ONE phase has zero current (different from L-G which has HIGH current)
```

---

## How the Model Distinguishes Them

```
START: Input Sensor Values
  ↓
Check Voltage Unbalance
  ↓
  ├─ 0% Unbalance?  → Could be NORMAL or 3-PHASE
  │  ├─ All voltages ~230V? → NORMAL ✓
  │  └─ All voltages ~30V? → THREE-PHASE 🔴
  │
  ├─ 40-50% Unbalance? → Could be LINE-TO-LINE
  │  ├─ Two phases equal (lower), one normal? → LINE-TO-LINE ⚡
  │  └─ With high current on two phases? → YES, LINE-TO-LINE ⚡
  │
  ├─ 60-70% Unbalance? → Could be LINE-TO-GROUND or OPEN
  │  ├─ One phase very LOW voltage (~50V)?
  │  │  └─ One phase EXTREME current (~180A)? → LINE-TO-GROUND 🔌
  │  │
  │  └─ One phase ZERO voltage (~0V)?
  │     └─ One phase ZERO current (~0A)? → OPEN-CIRCUIT ⊗
  │
  └─ 80%+ Unbalance? → OPEN-CIRCUIT ⊗
    └─ One phase at 0A (no current)? → Confirm OPEN-CIRCUIT ⊗

RESULT: Fault Type Identified
```

---

## Quick Test Sequence

### Test 1: DEFAULT VALUES
**Settings:**
```
Voltage A: 230V | Voltage B: 230V | Voltage C: 230V
Current A:  60A | Current B:  60A | Current C:  60A
Frequency: 50Hz | Power Factor: 0.95
```
**Click:** 🔍 Predict (no quick button)
**Expect:** ✓ Normal Operation (95%+ confidence)

---

### Test 2: CLICK "⚡ Line-to-Line Fault"
**Auto-sets to:**
```
Voltage A: 230V | Voltage B: 120V | Voltage C: 120V ← Two different!
Current A:  80A | Current B: 120A | Current C: 120A ← Two high!
Frequency: 49.5Hz | Power Factor: 0.75
```
**Result:** ⚠️ Line-to-Line (90%+ confidence)
**Why:** Pattern is "Two low voltages + Two high currents"

---

### Test 3: CLICK "🔌 Line-to-Ground Fault"
**Auto-sets to:**
```
Voltage A:  50V | Voltage B: 230V | Voltage C: 230V ← ONE very low!
Current A: 180A | Current B:  60A | Current C:  60A ← ONE extreme!
Frequency: 50.2Hz | Power Factor: 0.70
```
**Result:** ⚠️ Line-to-Ground (92%+ confidence)
**Why:** Pattern is "One critically low voltage + One extreme current"

---

### Test 4: CLICK "🔄 Three-Phase Fault"
**Auto-sets to:**
```
Voltage A:  30V | Voltage B:  30V | Voltage C:  30V ← ALL equal & low!
Current A: 200A | Current B: 200A | Current C: 200A ← ALL equal & high!
Frequency: 48.5Hz | Power Factor: 0.60
```
**Result:** 🔴 Three-Phase (95%+ confidence)
**Why:** Pattern is "All equal but all critical values"

---

### Test 5: OPEN-CIRCUIT (Manual Setup)
**Drag sliders to:**
```
Voltage A:   0V | Voltage B: 230V | Voltage C: 230V ← ONE zero!
Current A:   0A | Current B:  60A | Current C:  60A ← ONE zero!
Frequency: 50Hz | Power Factor: 0.95
```
**Click:** 🔍 Predict
**Result:** ⚠️ Open-Circuit (85-90% confidence)
**Why:** Pattern is "One phase completely isolated (0V, 0A)"

---

## Key Differences Explained

| Feature | Normal | L-T-L | L-T-G | 3-Phase | Open |
|---------|--------|-------|-------|---------|------|
| **Voltage Unbalance** | 0% ✓ | 40% ⚠️ | 65% 🔴 | 0% 🔴 | 70% ⚠️ |
| **Pattern** | All equal | 2 equal, 1 diff | 1 very diff | All equal | 1 zero |
| **Current Imbalance** | 0% | 35% | 55% | 0% | 80% |
| **Worst Phase** | None | B,C | A | All | A |
| **Current on Worst** | 60A | 120A | **180A** | 200A | **0A** |
| **Severity** | None | High | Critical | Critical | Medium |
| **Key Indicator** | Balanced | 2-phase pattern | Single extreme | All critical | Zero current |

---

## Real-World Detection Ability

When you test, the model will:

1. **Measure** all 8 input values (3 voltages, 3 currents, frequency, power factor)
2. **Calculate** derived features:
   - Voltage RMS (Root Mean Square across phases)
   - Current RMS
   - Voltage unbalance percentage
   - Current unbalance percentage
   - Power calculations
3. **Compare** against learned patterns from 3,600 training samples
4. **Identify** which of the 5 fault types matches best
5. **Output** the fault type with confidence score

**Result:** Accurate fault identification in milliseconds!

---

## When You'll See Each Type During Testing

| Step | Button/Action | Fault Type | Time |
|------|---------------|-----------|------|
| 1 | Default + Predict | **Normal** | <100ms |
| 2 | ⚡ Line-to-Line | **Line-to-Line** | <100ms |
| 3 | 🔌 Line-to-Ground | **Line-to-Ground** | <100ms |
| 4 | 🔄 Three-Phase | **Three-Phase** | <100ms |
| 5 | Manual sliders | **Open-Circuit** | <100ms |

**All detections happen instantly!** The trained model predicts in under 100 milliseconds.

---

## Understanding Confidence Scores

The model outputs probabilities for each fault type:

### Example: Line-to-Line Fault
```
Line-to-Ground: 8%
Line-to-Line:   92% ← HIGHEST = Selected result
Normal:         0%
Open-Circuit:   0%
Three-Phase:    0%
```

**Confidence = Highest probability × 100%**
- **90%+** = Very confident, correct fault identified
- **70-90%** = Confident, likely correct
- **50-70%** = Uncertain, ambiguous sensor values
- **<50%** = Confused, unusual fault pattern

The retrained model should show **90%+ confidence** on all test scenarios!

---

## Summary: Testing Checklist

```
☐ Test Normal (defaults) → Expect: Normal ✓
☐ Click ⚡ Line-to-Line → Expect: Line-to-Line ⚠️
☐ Click 🔌 Line-to-Ground → Expect: Line-to-Ground ⚠️
☐ Click 🔄 Three-Phase → Expect: Three-Phase 🔴
☐ Manual Open-Circuit → Expect: Open-Circuit ⚠️

All tests passing? → Fault detection is working! ✅
```

**Ready to test? Go to dashboard and start clicking buttons!**
