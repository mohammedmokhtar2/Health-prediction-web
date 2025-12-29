import { useState } from 'react';
import { Activity, Heart, Wind, Droplets, Thermometer, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    heart_rate: '',
    blood_pressure: '',
    oxygen_saturation: '',
    respiratory_rate: '',
    temperature: ''
  });

  const [overlay, setOverlay] = useState({
    show: false,
    message: '',
    type: '', 
    icon: null
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: parseFloat(e.target.value) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // REPLACE WITH YOUR URL
      const response = await fetch('https://mokh2x-aref.hf.space/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('API Error');

      const data = await response.json();
      const prediction = data.prediction;

      let type = '';
      let message = '';
      let icon = null;

      // --- COLORS ADDED DIRECTLY HERE ---
      if (prediction === "Safe") {
        type = 'safe';
        message = 'SAFE';
        // Green Color passed directly
        icon = <CheckCircle size={140} color="#00e676" className="zoom-icon safe-icon" />;
      } else if (prediction === "Warning") {
        type = 'warning';
        message = 'WARNING';
        // Yellow Color passed directly
        icon = <AlertTriangle size={140} color="#ffab00" className="zoom-icon warning-icon" />;
      } else if (prediction === "Critical") {
        type = 'critical';
        message = 'CRITICAL STATUS';
        // Red Color passed directly
        icon = <XCircle size={140} color="#ff0033" className="zoom-icon critical-icon" />;
      }

      setOverlay({ show: true, message, type, icon });

      setTimeout(() => {
        setOverlay(prev => ({ ...prev, show: false }));
      }, 2000);

    } catch (err) {
      setOverlay({ 
        show: true, 
        message: 'ERROR', 
        type: 'error', 
        // Orange/Yellow for error
        icon: <AlertTriangle size={140} color="#ffab00" className="zoom-icon warning-icon" /> 
      });
      setTimeout(() => setOverlay(p => ({...p, show: false})), 2000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      
      {/* FULL SCREEN OVERLAY */}
      {overlay.show && (
        <div className="critical-overlay">
          {overlay.icon}
          {/* Text color is handled by CSS class */}
          <h1 className={`zoom-text ${overlay.type}-text`}>{overlay.message}</h1>
        </div>
      )}

      {/* MAIN CARD */}
      <div className="card animate-fade-in-up">
        <header className="header-content">
          <div className="title-section">
            <h1>AI Health Prediction</h1>
            <div className="status-badge">
              <Activity size={18} /> System Online
            </div>
          </div>
        </header>

        <form onSubmit={handleSubmit}>
          <div className="input-grid">
            <div className="input-group">
              <label><Heart size={16}/> Heart Rate (bpm)</label>
              <input type="number" name="heart_rate" value={formData.heart_rate} onChange={handleChange} required placeholder="e.g. 85" />
            </div>
            <div className="input-group">
              <label><Activity size={16}/> Blood Pressure</label>
              <input type="number" name="blood_pressure" value={formData.blood_pressure} onChange={handleChange} required placeholder="e.g. 120" />
            </div>
            <div className="input-group">
              <label><Wind size={16}/> Oxygen (%)</label>
              <input type="number" name="oxygen_saturation" value={formData.oxygen_saturation} onChange={handleChange} required placeholder="e.g. 98" />
            </div>
            <div className="input-group">
              <label><Droplets size={16}/> Respiratory Rate</label>
              <input type="number" name="respiratory_rate" value={formData.respiratory_rate} onChange={handleChange} required placeholder="e.g. 18" />
            </div>
            <div className="input-group full-width">
              <label><Thermometer size={16}/> Temperature (°C)</label>
              <input type="number" name="temperature" step="0.1" value={formData.temperature} onChange={handleChange} required placeholder="e.g. 37.0" />
            </div>
          </div>

          <button type="submit" disabled={loading || overlay.show} className="analyze-btn">
            {loading ? 'Processing...' : 'Analyze Condition'}
          </button>
        </form>
      </div>

      {/* FOOTER */}
      <footer className="footer animate-fade-in-up">

        <div className="footer-divider"></div>

        <h2 className="supervisor-text">
          Created by 
          <span className="highlight-blue"> 
            <a 
              href="https://mohammed-mokhtar-portfolio.vercel.app/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="creator-link"
            > Eng. Mohammed Mokhtar </a> 
          </span>
        </h2>

      </footer>

    </div>
  );
}

export default App;