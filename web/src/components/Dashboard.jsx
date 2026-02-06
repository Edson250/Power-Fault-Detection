import { useState } from 'react'
import axios from 'axios'

export default function Dashboard({ apiUrl, apiStatus }) {
  const [formData, setFormData] = useState({
    voltage_a: 230,
    voltage_b: 230,
    voltage_c: 230,
    current_a: 100,
    current_b: 100,
    current_c: 100,
    frequency: 50,
    power_factor: 0.95
  })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [renderError, setRenderError] = useState(null)
  
  // Safe number parser
  const safeParseFloat = (value, defaultValue = 0) => {
    const parsed = parseFloat(value)
    return isNaN(parsed) ? defaultValue : parsed
  }

  const handlePredict = async () => {
    if (!apiStatus) {
      setError('API server is not running. Please start the server first.')
      return
    }

    setLoading(true)
    setError(null)
    setResult(null) // Clear previous result
    
    try {
      // Validate all values are valid numbers
      const validatedData = {}
      for (const [key, value] of Object.entries(formData)) {
        const num = parseFloat(value)
        if (isNaN(num)) {
          setError(`Invalid value for ${key}. Please enter a valid number.`)
          setLoading(false)
          return
        }
        validatedData[key] = num
      }
      
      console.log('Sending data:', validatedData)
      const response = await axios.post(`${apiUrl}/predict`, validatedData, {
        timeout: 5000
      })
      console.log('Prediction response:', response.data)
      setResult(response.data)
    } catch (err) {
      console.error('Prediction failed:', err)
      // Handle different error formats
      let errorMsg = 'Failed to get prediction. Please check if the model is trained.'
      
      if (err.response?.data?.detail) {
        // If detail is a string, use it directly
        if (typeof err.response.data.detail === 'string') {
          errorMsg = err.response.data.detail
        } 
        // If detail is an array (validation errors), format it nicely
        else if (Array.isArray(err.response.data.detail)) {
          const errors = err.response.data.detail.map(e => {
            const field = e.loc?.slice(1).join('.') || 'field'
            const msg = e.msg || 'Invalid value'
            
            // Make field names more readable
            const readableField = field.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())
            
            return `${readableField}: ${msg}`
          }).join('\n')
          errorMsg = errors
        }
        // If detail is an object, stringify it
        else {
          errorMsg = JSON.stringify(err.response.data.detail)
        }
      } else if (err.message) {
        errorMsg = err.message
      }
      
      setError(errorMsg)
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  const getSeverityColor = (severity) => {
    if (!severity) return 'from-gray-500 to-gray-600'
    if (severity === 'OK') return 'from-green-500 to-emerald-600'
    if (severity === 'Warning') return 'from-yellow-500 to-orange-600'
    return 'from-red-500 to-rose-600'
  }

  const getSeverityBorder = (severity) => {
    if (!severity) return 'border-gray-500/50'
    if (severity === 'OK') return 'border-green-500/50'
    if (severity === 'Warning') return 'border-yellow-500/50'
    return 'border-red-500/50'
  }
  
  const getSeverityIcon = (severity) => {
    if (!severity) return '❓'
    if (severity === 'OK') return '✅'
    if (severity === 'Warning') return '⚠️'
    return '🚨'
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      {/* Input Panel */}
      <div className="bg-navy-800 border border-sky-500/20 rounded-xl shadow-xl">
        <div className="border-b border-sky-500/20 p-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-2xl">🔌</span>
            Sensor Readings Input
          </h2>
          <p className="text-sm text-sky-400 mt-1">Enter power system measurements</p>
        </div>
        
        <div className="p-6 space-y-6">
          {/* Voltage Inputs */}
          <div>
            <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
              <span className="text-sky-400">⚡</span>
              Voltage (V)
              <span className="text-xs text-gray-500 font-normal">(0-500V)</span>
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {['voltage_a', 'voltage_b', 'voltage_c'].map((field, idx) => (
                <div key={field}>
                  <label className="block text-sm text-sky-400 mb-2">
                    Phase {String.fromCharCode(65 + idx)}
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="500"
                    value={formData[field]}
                    onChange={(e) => setFormData({...formData, [field]: safeParseFloat(e.target.value, formData[field])})}
                    className="w-full px-4 py-3 bg-navy-700 border border-sky-500/30 rounded-lg 
                             text-white placeholder-gray-500 focus:outline-none focus:ring-2 
                             focus:ring-sky-500 focus:border-transparent transition"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Current Inputs */}
          <div>
            <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
              <span className="text-sky-400">⚙️</span>
              Current (A)
              <span className="text-xs text-gray-500 font-normal">(0-1000A)</span>
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {['current_a', 'current_b', 'current_c'].map((field, idx) => (
                <div key={field}>
                  <label className="block text-sm text-sky-400 mb-2">
                    Phase {String.fromCharCode(65 + idx)}
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="1000"
                    value={formData[field]}
                    onChange={(e) => setFormData({...formData, [field]: safeParseFloat(e.target.value, formData[field])})}
                    className="w-full px-4 py-3 bg-navy-700 border border-sky-500/30 rounded-lg 
                             text-white placeholder-gray-500 focus:outline-none focus:ring-2 
                             focus:ring-sky-500 focus:border-transparent transition"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Other Parameters */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-sky-400 mb-2">
                Frequency (Hz)
                <span className="text-xs text-gray-500 ml-1">(45-65)</span>
              </label>
              <input
                type="number"
                step="0.1"
                min="45"
                max="65"
                value={formData.frequency}
                onChange={(e) => setFormData({...formData, frequency: safeParseFloat(e.target.value, formData.frequency)})}
                className="w-full px-4 py-3 bg-navy-700 border border-sky-500/30 rounded-lg 
                         text-white placeholder-gray-500 focus:outline-none focus:ring-2 
                         focus:ring-sky-500 focus:border-transparent transition"
              />
            </div>
            <div>
              <label className="block text-sm text-sky-400 mb-2">
                Power Factor
                <span className="text-xs text-gray-500 ml-1">(0-1)</span>
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="1"
                value={formData.power_factor}
                onChange={(e) => setFormData({...formData, power_factor: safeParseFloat(e.target.value, formData.power_factor)})}
                className="w-full px-4 py-3 bg-navy-700 border border-sky-500/30 rounded-lg 
                         text-white placeholder-gray-500 focus:outline-none focus:ring-2 
                         focus:ring-sky-500 focus:border-transparent transition"
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 text-red-400 text-sm">
              <div className="font-semibold mb-1">⚠️ Prediction Error</div>
              <div className="whitespace-pre-line">{String(error)}</div>
            </div>
          )}

          <button
            onClick={handlePredict}
            disabled={loading || !apiStatus}
            className="w-full bg-gradient-to-r from-sky-500 to-sky-600 text-white py-4 rounded-lg 
                     hover:from-sky-600 hover:to-sky-700 disabled:from-gray-600 disabled:to-gray-700 
                     font-semibold transition-all transform hover:scale-[1.02] active:scale-[0.98]
                     shadow-lg disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                Analyzing...
              </>
            ) : (
              <>
                <span className="text-xl">🔍</span>
                Detect Fault
              </>
            )}
          </button>
        </div>
      </div>

      {/* Results Panel */}
      <div className="bg-navy-800 border border-sky-500/20 rounded-xl shadow-xl">
        <div className="border-b border-sky-500/20 p-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-2xl">📊</span>
            Detection Result
          </h2>
          <p className="text-sm text-sky-400 mt-1">AI-powered fault analysis</p>
        </div>
        
        <div className="p-6">
          {result && result.fault_type ? (
            <div className="space-y-4">
              {/* Main Result Card */}
              <div className={`bg-gradient-to-br ${getSeverityColor(result.severity)} p-6 rounded-xl 
                            border-2 ${getSeverityBorder(result.severity)} shadow-2xl`}>
                <div className="text-center">
                  <div className="text-6xl mb-3">
                    {getSeverityIcon(result.severity)}
                  </div>
                  <div className="text-3xl font-bold text-white mb-2">{result.fault_type}</div>
                  <div className="text-white/90 text-sm font-medium">
                    Severity: {result.severity || 'Unknown'}
                  </div>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-navy-700 border border-sky-500/30 p-5 rounded-xl">
                  <div className="text-sky-400 text-sm mb-1">Confidence Level</div>
                  <div className="text-3xl font-bold text-white">
                    {((result.confidence || 0) * 100).toFixed(1)}%
                  </div>
                  <div className="w-full bg-navy-900 rounded-full h-2 mt-3">
                    <div 
                      className="bg-gradient-to-r from-sky-400 to-sky-600 h-2 rounded-full transition-all"
                      style={{width: `${((result.confidence || 0) * 100)}%`}}
                    ></div>
                  </div>
                </div>
                
                <div className="bg-navy-700 border border-sky-500/30 p-5 rounded-xl">
                  <div className="text-sky-400 text-sm mb-1">Detection Time</div>
                  <div className="text-lg font-bold text-white">
                    {result.timestamp ? new Date(result.timestamp).toLocaleTimeString() : 'N/A'}
                  </div>
                  <div className="text-xs text-sky-400 mt-1">
                    {result.timestamp ? new Date(result.timestamp).toLocaleDateString() : ''}
                  </div>
                </div>
              </div>

              {/* System Status */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-navy-700 border border-sky-500/30 p-4 rounded-xl">
                  <div className="text-sky-400 text-xs mb-1">Avg Voltage</div>
                  <div className="text-xl font-bold text-white">
                    {((formData.voltage_a + formData.voltage_b + formData.voltage_c) / 3).toFixed(1)}V
                  </div>
                </div>
                <div className="bg-navy-700 border border-sky-500/30 p-4 rounded-xl">
                  <div className="text-sky-400 text-xs mb-1">Avg Current</div>
                  <div className="text-xl font-bold text-white">
                    {((formData.current_a + formData.current_b + formData.current_c) / 3).toFixed(1)}A
                  </div>
                </div>
              </div>

              {/* Recommendation */}
              <div className={`p-5 rounded-xl border-2 ${
                result.fault_type === 'Normal' || result.fault_type === 'None'
                  ? 'bg-green-500/10 border-green-500/50' 
                  : 'bg-red-500/10 border-red-500/50'
              }`}>
                <div className={`text-sm font-semibold mb-2 ${
                  result.fault_type === 'Normal' || result.fault_type === 'None' ? 'text-green-400' : 'text-red-400'
                }`}>
                  💡 Recommendation
                </div>
                <div className={`text-sm ${
                  result.fault_type === 'Normal' || result.fault_type === 'None' ? 'text-green-300' : 'text-red-300'
                }`}>
                  {result.fault_type === 'Normal' || result.fault_type === 'None'
                    ? '✓ System operating normally. Continue regular monitoring.'
                    : '⚠ Fault detected! Immediate investigation and corrective action required.'}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-7xl mb-4 opacity-30">📊</div>
              <div className="text-sky-400/60 text-lg">
                Enter sensor readings and click<br/>"Detect Fault" to analyze
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
