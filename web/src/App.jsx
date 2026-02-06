import { useState, useEffect } from 'react'
import axios from 'axios'
import Dashboard from './components/Dashboard'
import Monitor from './components/Monitor'
import './index.css'

const API_URL = 'http://127.0.0.1:8000'

function App() {
  const [view, setView] = useState('dashboard')
  const [apiStatus, setApiStatus] = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    // Check API health on mount
    const checkAPI = async () => {
      try {
        await axios.get(`${API_URL}/`, { timeout: 3000 })
        setApiStatus(true)
      } catch (error) {
        console.log('API not available:', error.message)
        setApiStatus(false)
      } finally {
        setChecking(false)
      }
    }
    
    checkAPI()
    
    // Recheck every 10 seconds
    const interval = setInterval(checkAPI, 10000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-navy-900">
      {/* Header */}
      <header className="bg-navy-800 border-b border-sky-500/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="text-4xl">⚡</div>
              <div>
                <h1 className="text-2xl font-bold text-white">Power Fault Detection</h1>
                <p className="text-sm text-sky-400">AI-Powered Real-time Monitoring System</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-navy-700 px-4 py-2 rounded-lg">
                <div className={`h-2.5 w-2.5 rounded-full ${
                  checking ? 'bg-yellow-400 animate-pulse' : 
                  apiStatus ? 'bg-green-400' : 'bg-red-400'
                }`}></div>
                <span className="text-sm font-medium text-white">
                  {checking ? 'Checking...' : apiStatus ? 'API Online' : 'API Offline'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-navy-800 border-b border-sky-500/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1">
            <button
              onClick={() => setView('dashboard')}
              className={`px-6 py-3 font-medium text-sm transition-all ${
                view === 'dashboard'
                  ? 'bg-sky-500 text-white'
                  : 'text-sky-400 hover:bg-navy-700 hover:text-white'
              }`}
            >
              📊 Dashboard
            </button>
            <button
              onClick={() => setView('monitor')}
              className={`px-6 py-3 font-medium text-sm transition-all ${
                view === 'monitor'
                  ? 'bg-sky-500 text-white'
                  : 'text-sky-400 hover:bg-navy-700 hover:text-white'
              }`}
            >
              📡 Real-time Monitor
            </button>
          </div>
        </div>
      </nav>

      {/* API Warning */}
      {!apiStatus && !checking && (
        <div className="max-w-7xl mx-auto px-6 pt-6">
          <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 text-red-400">
            <div className="flex items-start gap-3">
              <span className="text-2xl">⚠️</span>
              <div className="flex-1">
                <div className="font-semibold">API Server Not Running</div>
                <div className="text-sm mt-1">
                  Start the API server: <code className="bg-navy-700 px-2 py-1 rounded">cd api && python main.py</code>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-6">
        {view === 'dashboard' ? (
          <Dashboard apiUrl={API_URL} apiStatus={apiStatus} />
        ) : (
          <Monitor apiUrl={API_URL} apiStatus={apiStatus} />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-sky-500/20 bg-navy-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="text-center text-sm text-sky-400">
            Power Fault Detection System v2.0 | Modern & Professional
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
