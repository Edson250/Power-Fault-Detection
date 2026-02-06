import { useState, useEffect } from 'react'
import axios from 'axios'

export default function Monitor({ apiUrl, apiStatus }) {
  const [readings, setReadings] = useState([])
  const [isMonitoring, setIsMonitoring] = useState(false)
  const [lastPrediction, setLastPrediction] = useState(null)

  const generateReading = () => {
    // Simulate realistic sensor readings with small variations
    const variation = () => (Math.random() - 0.5) * 10
    return {
      voltage_a: 230 + variation(),
      voltage_b: 230 + variation(),
      voltage_c: 230 + variation(),
      current_a: 100 + variation(),
      current_b: 100 + variation(),
      current_c: 100 + variation(),
      frequency: 50 + (Math.random() - 0.5) * 0.2,
      power_factor: 0.95 + (Math.random() - 0.5) * 0.05,
      timestamp: new Date().toISOString()
    }
  }

  const checkFault = async (reading) => {
    if (!apiStatus) return
    
    try {
      const response = await axios.post(`${apiUrl}/predict`, reading, {
        timeout: 5000
      })
      setLastPrediction(response.data)
    } catch (error) {
      console.error('Prediction failed:', error)
    }
  }

  useEffect(() => {
    if (isMonitoring && apiStatus) {
      const interval = setInterval(() => {
        const reading = generateReading()
        setReadings(prev => [...prev.slice(-29), reading]) // Keep last 30
        checkFault(reading)
      }, 2000) // Every 2 seconds

      return () => clearInterval(interval)
    }
  }, [isMonitoring, apiStatus])

  return (
    <div className="space-y-6">
      {/* Control Panel */}
      <div className="bg-navy-800 border border-sky-500/20 rounded-xl shadow-xl p-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <span className="text-3xl">📡</span>
              Real-time System Monitoring
            </h2>
            <p className="text-sky-400 mt-2">
              {isMonitoring 
                ? `🟢 Monitoring active • ${readings.length} readings collected` 
                : '⚪ Click Start to begin continuous monitoring'}
            </p>
          </div>
          <button
            onClick={() => {
              setIsMonitoring(!isMonitoring)
              if (isMonitoring) {
                setReadings([])
                setLastPrediction(null)
              }
            }}
            disabled={!apiStatus}
            className={`px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 
                      active:scale-95 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed ${
              isMonitoring
                ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white'
                : 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white'
            }`}
          >
            {isMonitoring ? '⏸ Stop Monitoring' : '▶ Start Monitoring'}
          </button>
        </div>
      </div>

      {/* Current System Status */}
      {lastPrediction && (
        <div className={`rounded-xl shadow-xl p-6 border-2 ${
          lastPrediction.fault_type === 'Normal' 
            ? 'bg-gradient-to-br from-green-500/20 to-emerald-600/20 border-green-500/50' 
            : 'bg-gradient-to-br from-red-500/20 to-rose-600/20 border-red-500/50'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="text-sm font-medium text-sky-400 mb-1">CURRENT SYSTEM STATUS</div>
              <div className="flex items-center gap-4">
                <div className="text-5xl">
                  {lastPrediction.fault_type === 'Normal' ? '✅' : '🚨'}
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">
                    {lastPrediction.fault_type === 'Normal' 
                      ? 'System Normal' 
                      : lastPrediction.fault_type}
                  </div>
                  <div className="text-sky-400 text-sm mt-1">
                    Last updated: {new Date(lastPrediction.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-sm text-sky-400 mb-1">Confidence</div>
              <div className="text-4xl font-bold text-white">
                {(lastPrediction.confidence * 100).toFixed(0)}%
              </div>
              <div className="w-32 bg-navy-900 rounded-full h-3 mt-2">
                <div 
                  className={`h-3 rounded-full transition-all ${
                    lastPrediction.fault_type === 'Normal'
                      ? 'bg-gradient-to-r from-green-400 to-emerald-500'
                      : 'bg-gradient-to-r from-red-400 to-rose-500'
                  }`}
                  style={{width: `${lastPrediction.confidence * 100}%`}}
                ></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Live Readings Table */}
      <div className="bg-navy-800 border border-sky-500/20 rounded-xl shadow-xl overflow-hidden">
        <div className="border-b border-sky-500/20 p-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-2xl">📊</span>
            Live Sensor Data Stream
          </h3>
          <p className="text-sm text-sky-400 mt-1">
            {readings.length > 0 
              ? `Displaying last ${readings.length} readings • Updates every 2 seconds`
              : 'No data yet. Start monitoring to see live readings.'}
          </p>
        </div>
        
        <div className="p-6">
          {readings.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-navy-700 border-b border-sky-500/30">
                    <th className="px-4 py-3 text-left text-sky-400 font-semibold">Time</th>
                    <th className="px-4 py-3 text-right text-sky-400 font-semibold">V<sub>A</sub></th>
                    <th className="px-4 py-3 text-right text-sky-400 font-semibold">V<sub>B</sub></th>
                    <th className="px-4 py-3 text-right text-sky-400 font-semibold">V<sub>C</sub></th>
                    <th className="px-4 py-3 text-right text-sky-400 font-semibold">I<sub>A</sub></th>
                    <th className="px-4 py-3 text-right text-sky-400 font-semibold">I<sub>B</sub></th>
                    <th className="px-4 py-3 text-right text-sky-400 font-semibold">I<sub>C</sub></th>
                    <th className="px-4 py-3 text-right text-sky-400 font-semibold">Freq</th>
                    <th className="px-4 py-3 text-right text-sky-400 font-semibold">PF</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sky-500/10">
                  {readings.slice().reverse().map((reading, idx) => (
                    <tr 
                      key={idx} 
                      className={`transition-all ${
                        idx === 0 
                          ? 'bg-sky-500/20 font-semibold' 
                          : 'hover:bg-navy-700/50'
                      }`}
                    >
                      <td className="px-4 py-3 text-white">
                        {idx === 0 && <span className="text-green-400 mr-1">●</span>}
                        {new Date(reading.timestamp).toLocaleTimeString()}
                      </td>
                      <td className="px-4 py-3 text-right text-white">{reading.voltage_a.toFixed(1)}</td>
                      <td className="px-4 py-3 text-right text-white">{reading.voltage_b.toFixed(1)}</td>
                      <td className="px-4 py-3 text-right text-white">{reading.voltage_c.toFixed(1)}</td>
                      <td className="px-4 py-3 text-right text-white">{reading.current_a.toFixed(1)}</td>
                      <td className="px-4 py-3 text-right text-white">{reading.current_b.toFixed(1)}</td>
                      <td className="px-4 py-3 text-right text-white">{reading.current_c.toFixed(1)}</td>
                      <td className="px-4 py-3 text-right text-white">{reading.frequency.toFixed(2)}</td>
                      <td className="px-4 py-3 text-right text-white">{reading.power_factor.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-7xl mb-4 opacity-30">📡</div>
              <div className="text-sky-400/60 text-lg mb-2">
                No data stream active
              </div>
              <div className="text-sky-400/40 text-sm">
                {!apiStatus 
                  ? 'Start the API server first, then click "Start Monitoring"'
                  : 'Click "Start Monitoring" to begin collecting live sensor data'}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Statistics Summary */}
      {readings.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-navy-800 border border-sky-500/20 rounded-xl p-4">
            <div className="text-sky-400 text-xs mb-1">Avg Voltage</div>
            <div className="text-2xl font-bold text-white">
              {(readings.reduce((sum, r) => sum + (r.voltage_a + r.voltage_b + r.voltage_c) / 3, 0) / readings.length).toFixed(1)}V
            </div>
          </div>
          <div className="bg-navy-800 border border-sky-500/20 rounded-xl p-4">
            <div className="text-sky-400 text-xs mb-1">Avg Current</div>
            <div className="text-2xl font-bold text-white">
              {(readings.reduce((sum, r) => sum + (r.current_a + r.current_b + r.current_c) / 3, 0) / readings.length).toFixed(1)}A
            </div>
          </div>
          <div className="bg-navy-800 border border-sky-500/20 rounded-xl p-4">
            <div className="text-sky-400 text-xs mb-1">Avg Frequency</div>
            <div className="text-2xl font-bold text-white">
              {(readings.reduce((sum, r) => sum + r.frequency, 0) / readings.length).toFixed(2)}Hz
            </div>
          </div>
          <div className="bg-navy-800 border border-sky-500/20 rounded-xl p-4">
            <div className="text-sky-400 text-xs mb-1">Readings</div>
            <div className="text-2xl font-bold text-white">
              {readings.length}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
