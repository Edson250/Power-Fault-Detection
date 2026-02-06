# When Fault Types Occur - Complete Explanation

## Understanding Fault Type Detection

The model detects faults based on **voltage and current imbalances** between the three power phases (A, B, C). Let me explain each type:

---

## 1️⃣ NORMAL OPERATION (No Fault)

### When It Occurs:
✓ All three phases are balanced and within normal limits

### Sensor Readings:
```
Voltage A:  ~230V (phase-to-neutral)
Voltage B:  ~230V (phase-to-neutral)
Voltage C:  ~230V (phase-to-neutral)
Current A:  ~60A (balanced load)
Current B:  ~60A (balanced load)
Current C:  ~60A (balanced load)
Frequency: ~50Hz (normal grid frequency)
Power Factor: ~0.95 (good power quality)
```

### Real-World Scenario:
- ✓ All power lines intact
- ✓ All connections solid
- ✓ No ground contact
- ✓ No breaks in any phase

### How to Test:
**Click "🔍 Predict" button with default slider values:**
```
All voltages at 230V
All currents at 60A
Frequency at 50Hz
Power Factor at 0.95
```

### Expected Result:
```
✓ Normal Operation
Confidence: 95%+
```

### What the Model "Sees":
- **Voltage Unbalance**: 0% (all phases equal)
- **Current Unbalance**: 0% (all phases equal)
- **Voltage RMS**: ~230V across all phases
- **Current RMS**: ~60A across all phases

---

## 2️⃣ LINE-TO-LINE FAULT (Phase-to-Phase Fault)

### When It Occurs:
⚠️ **Two phases touch each other** (loss of insulation between two power lines)

### Physical Cause:
- Damaged cable insulation between Phase B and Phase C
- Wire arcing between two phases
- Broken power line touching another line
- Corrosion creating a conducting path

### Sensor Readings:
```
Voltage A:  ~230V (NORMAL - untouched)
Voltage B:  ~120V (REDUCED - shorted to C)
Voltage C:  ~120V (REDUCED - shorted to B)
Current A:  ~80A  (slightly elevated)
Current B:  ~120A (HIGH - fault current flows)
Current C:  ~120A (HIGH - fault current flows)
Frequency: ~49.5Hz (slightly dropped due to fault stress)
Power Factor: ~0.75 (poor - inductance in fault path)
```

### Why These Values:
- When B and C short together → their voltage drops to ~120V each
- Phase A stays normal since it's not involved in the fault
- Massive current flows between B and C through the short circuit
- System frequency drops because protective equipment activates
- Power factor degrades due to reactive current in the fault path

### Real-World Scenario:
```
Example: Overhead power line damage
- Lightning strikes poles carrying phases B and C
- Insulation breaks down between them
- Current finds short path between B and C
- Voltage on both phases drops significantly
- Heat and sparks occur at the fault location
```

### How to Test:
**Click "⚡ Line-to-Line Fault" button:**
```
Voltage A: 230V (stays normal)
Voltage B: 120V (reduced)
Voltage C: 120V (reduced)
Current A: 80A
Current B: 120A (high current)
Current C: 120A (high current)
Frequency: 49.5Hz (down)
Power Factor: 0.75 (poor)
```

### Expected Result:
```
⚠ Fault Detected
Type: Line-to-Line
Confidence: 90%+
```

### What the Model "Sees":
- **Voltage Unbalance**: ~40-50% (two phases down, one normal)
- **Current Unbalance**: ~35-40% (two phases carrying fault current)
- **Voltage Pattern**: Two phases equal but lower = LINE-TO-LINE signature
- **Current Pattern**: Two phases equal but high = Confirms L-L fault

---

## 3️⃣ LINE-TO-GROUND FAULT (Phase-to-Earth Fault)

### When It Occurs:
⚠️ **One phase touches the ground/earth** (one power line makes contact with ground)

### Physical Cause:
- Cable break with exposed copper touching wet ground
- Damaged insulation allowing current to flow to earth
- Equipment malfunction creating path to ground
- Animal contact between line and ground
- Corrosion or moisture creating conducting path

### Sensor Readings:
```
Voltage A:  ~50V   (DRASTICALLY REDUCED - shorted to ground)
Voltage B:  ~230V  (NORMAL - unaffected)
Voltage C:  ~230V  (NORMAL - unaffected)
Current A:  ~180A  (EXTREME - all fault current on one phase!)
Current B:  ~60A   (NORMAL)
Current C:  ~60A   (NORMAL)
Frequency: ~50.2Hz (slightly elevated)
Power Factor: ~0.70 (very poor - high inductance)
```

### Why These Values:
- Phase A voltage drops to almost zero (nearest to ground)
- Ground acts as a return path → massive current on Phase A
- Phases B & C see minimal effects (they're isolated from ground)
- This creates EXTREME imbalance - one phase way different from others
- System strain is severe - nearly all fault current on single phase

### Real-World Scenario:
```
Example: Underground cable fault
- Digging hits buried power cable carrying Phase A
- Insulation pierced, conductor exposed
- Wet soil provides excellent ground path
- Massive current flows to earth through Phase A
- Only Phase A affected; B and C continue normally
- This is the MOST DANGEROUS fault type!
```

### How to Test:
**Click "🔌 Line-to-Ground Fault" button:**
```
Voltage A: 50V (critically low!)
Voltage B: 230V (stays normal)
Voltage C: 230V (stays normal)
Current A: 180A (extreme!)
Current B: 60A
Current C: 60A
Frequency: 50.2Hz (slightly up)
Power Factor: 0.70 (very poor)
```

### Expected Result:
```
⚠ Fault Detected
Type: Line-to-Ground
Confidence: 92%+
```

### What the Model "Sees":
- **Voltage Unbalance**: ~60-70% (ONE phase down significantly!)
- **Current Unbalance**: ~50-60% (ONE phase with extreme current)
- **Voltage Pattern**: One phase way lower = LINE-TO-GROUND signature
- **Current Pattern**: One phase extreme = Confirms L-G fault
- **Asymmetry**: Very asymmetric pattern = L-G characteristic

---

## 4️⃣ THREE-PHASE FAULT (Complete System Fault)

### When It Occurs:
🔴 **ALL three phases simultaneously lose voltage** (complete power system failure)

### Physical Cause:
- Major transformer explosion/failure
- Main distribution line down
- Substation malfunction
- Multiple line breaks or shorts
- Complete system collapse

### Sensor Readings:
```
Voltage A:  ~30V   (CRITICAL - almost zero)
Voltage B:  ~30V   (CRITICAL - almost zero)
Voltage C:  ~30V   (CRITICAL - almost zero)
Current A:  ~200A  (MAX - protection systems triggering)
Current B:  ~200A  (MAX - protection systems triggering)
Current C:  ~200A  (MAX - protection systems triggering)
Frequency: ~48.5Hz (severely dropped - system destabilizing)
Power Factor: ~0.60 (extremely poor - reactive power dominates)
```

### Why These Values:
- ALL phases collapse to near zero voltage = system failure
- ALL phases carrying maximum fault current = complete short circuit
- Frequency drops severely = grid becoming unstable
- Power factor extremely poor = massive reactive component
- Every parameter shows total system failure

### Real-World Scenario:
```
Example: Major power plant failure
- Massive transformer at substation fails/explodes
- All three power distribution lines go down
- Entire grid segment loses voltage
- No phase is spared
- Complete blackout in affected region
```

### How to Test:
**Click "🔄 Three-Phase Fault" button:**
```
Voltage A: 30V (all phases critical!)
Voltage B: 30V
Voltage C: 30V
Current A: 200A (maximum on all!)
Current B: 200A
Current C: 200A
Frequency: 48.5Hz (severely low)
Power Factor: 0.60 (worst quality)
```

### Expected Result:
```
⚠ Fault Detected
Type: Three-Phase
Confidence: 95%+
```

### What the Model "Sees":
- **Voltage Unbalance**: ~0% (all phases equally low - symmetrical!)
- **Current Unbalance**: ~0% (all phases equally high - symmetrical!)
- **Voltage Pattern**: All phases equal and very low = THREE-PHASE signature
- **Current Pattern**: All phases equal and very high = Confirms 3-P fault
- **Symmetry**: Perfectly balanced fault = 3-P characteristic
- **Severity**: Extreme values on all parameters = System failure

---

## 5️⃣ OPEN-CIRCUIT FAULT (Broken Phase)

### When It Occurs:
⚠️ **One phase wire is completely broken** (open connection - no current can flow)

### Physical Cause:
- Power line snapped by storm
- Cable cut during construction
- Corrosion breaking a connection
- Relay failure opening a circuit
- Fuse blown creating open circuit

### Sensor Readings:
```
Voltage A:  ~0V   (NO PATH - voltage undefined)
Voltage B:  ~230V (NORMAL - unaffected)
Voltage C:  ~230V (NORMAL - unaffected)
Current A:  ~0A   (NO FLOW - circuit is open!)
Current B:  ~60A  (NORMAL)
Current C:  ~60A  (NORMAL)
Frequency: ~50.1Hz (nearly normal)
Power Factor: ~0.95 (good - only B & C operating)
```

### Why These Values:
- Open circuit = no current can flow = 0A on that phase
- No current means no voltage drop = voltage undefined
- Other phases unaffected = they continue normally
- System frequency nearly normal = other phases carry load
- This is like unplugging one of three power cords

### Real-World Scenario:
```
Example: Downed power line
- Storm breaks one power line
- It falls to the ground but doesn't touch other lines
- No short circuit (open air gap)
- Complete break in one phase
- No current flows on Phase A
- B and C can still supply power
```

### How to Test:
**Manual test (not a quick button - adjust sliders):**
```
Voltage A: ~0-50V (very low or zero)
Voltage B: 230V
Voltage C: 230V
Current A: ~0-5A (near zero - no path)
Current B: 60A
Current C: 60A
Frequency: 50Hz (normal)
Power Factor: 0.95 (good)
```

### Expected Result:
```
⚠ Fault Detected
Type: Open-Circuit
Confidence: 85-90%
```

### What the Model "Sees":
- **Voltage Unbalance**: ~60%+ (one phase missing)
- **Current Unbalance**: ~80%+ (one phase zero current!)
- **Voltage Pattern**: One phase zero, two normal = OPEN-CIRCUIT signature
- **Current Pattern**: One phase zero = Confirms open circuit
- **Key Difference from L-G**: 
  - L-G: Phase is low but still has huge current
  - Open: Phase has no current at all

---

## Quick Reference Table

| Fault Type | Phase A Voltage | Phase B,C Voltage | Phase A Current | Phase B,C Current | Frequency | Power Factor | What Happened |
|-----------|-----------------|------------------|-----------------|------------------|-----------|--------------|---------------|
| **Normal** | 230V | 230V | 60A | 60A | 50Hz | 0.95 | All good |
| **Line-to-Line** | 230V | 120V | 80A | 120A | 49.5Hz | 0.75 | Two phases shorted |
| **Line-to-Ground** | 50V | 230V | 180A | 60A | 50.2Hz | 0.70 | One phase to earth |
| **Three-Phase** | 30V | 30V | 200A | 200A | 48.5Hz | 0.60 | Complete system failure |
| **Open-Circuit** | 0V | 230V | 0A | 60A | 50Hz | 0.95 | One phase broken |

---

## How to Test Each Type

### Testing Sequence:

**1. Test Normal (Default)**
```
✓ Click "🔍 Predict" with all sliders at default
Expected: "✓ Normal Operation"
Time: Immediate
```

**2. Test Line-to-Line**
```
✓ Click "⚡ Line-to-Line Fault" button
Expected: "⚠ Fault Detected: Line-to-Line"
Time: Immediate (auto-populates values)
```

**3. Test Line-to-Ground**
```
✓ Click "🔌 Line-to-Ground Fault" button
Expected: "⚠ Fault Detected: Line-to-Ground"
Time: Immediate (auto-populates values)
```

**4. Test Three-Phase**
```
✓ Click "🔄 Three-Phase Fault" button
Expected: "⚠ Fault Detected: Three-Phase"
Time: Immediate (auto-populates values)
```

**5. Test Open-Circuit (Manual)**
```
Manually set:
- Voltage A: 0V (drag slider all the way down)
- Voltage B: 230V (keep default)
- Voltage C: 230V (keep default)
- Current A: 0A (drag slider all the way down)
- Current B: 60A (keep default)
- Current C: 60A (keep default)
✓ Click "🔍 Predict"
Expected: "⚠ Fault Detected: Open-Circuit"
Time: Manual slider adjustment required
```

---

## Understanding Fault Severity

| Fault Type | Severity | Danger Level | Action Required |
|-----------|----------|-------------|-----------------|
| Normal | ✓ None | Low | Monitor normally |
| Line-to-Line | ⚠️ High | High | Immediate disconnect |
| Line-to-Ground | 🔴 Critical | Critical | Emergency shutdown |
| Three-Phase | 🔴 Critical | Critical | System blackout/emergency |
| Open-Circuit | ⚠️ Medium | Medium | Repair needed |

---

## The Key Insight

The model detects faults by looking for **IMBALANCE patterns**:

```
NORMAL:        A=230V  B=230V  C=230V  → ALL SAME → Normal
               A=60A   B=60A   C=60A

L-T-L:         A=230V  B=120V  C=120V  → B=C different from A → L-L
               A=80A   B=120A  C=120A

L-T-G:         A=50V   B=230V  C=230V  → A way different → L-G
               A=180A  B=60A   C=60A

3-PHASE:       A=30V   B=30V   C=30V   → ALL LOW & EQUAL → 3-P
               A=200A  B=200A  C=200A

OPEN-CIRCUIT:  A=0V    B=230V  C=230V  → A missing → Open
               A=0A    B=60A   C=60A
```

The model learns these unique **imbalance signatures** and recognizes which fault caused them!

---

## When Testing, Remember:

1. **Each button auto-fills values** - No manual adjustment needed
2. **Order doesn't matter** - Test in any sequence
3. **Results are instant** - Prediction happens immediately after clicking
4. **Confidence scores vary** - Depends on how clearly the pattern matches
5. **Real values would be continuous** - Test values show peak worst-case scenarios

**The model is now trained to recognize these five distinct fault patterns!**
