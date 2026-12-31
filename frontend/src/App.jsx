
import { useEffect, useMemo, useState } from 'react';
import { Routes, Route, NavLink, Navigate } from 'react-router-dom';
import './App.css';

;
import Incidents from './pages/Incidents';
import Network from './pages/Network';
import Analytics from './pages/Analytics';
import ActivityLog from './pages/ActivityLog';
import Settings from './pages/Settings';


const API_URL = '/api/incidents';

function App() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    severity: 'Low',
    reportedBy: ''
  });

  const fetchIncidents = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('Unable to load incidents');
      }

      const data = await response.json();
      setIncidents(data);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    fetch(API_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to load incidents');
        }
        return response.json();
      })
      .then((data) => {
        if (!cancelled) setIncidents(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const total = incidents.length;

  const open = incidents.filter(
    (item) => item.status === 'Open'
  ).length;

  const critical = incidents.filter(
    (item) => item.severity === 'Critical'
  ).length;

  const resolved = incidents.filter(
    (item) => item.status === 'Resolved'
  ).length;

  const investigating = incidents.filter(
    (item) => item.status === 'In Progress'
  ).length;

  const healthScore = Math.max(
    0,
    Math.min(100, 100 - critical * 5 - open * 2)
  );

  const severityCounts = {
    Critical: incidents.filter((i) => i.severity === 'Critical').length,
    High: incidents.filter((i) => i.severity === 'High').length,
    Medium: incidents.filter((i) => i.severity === 'Medium').length,
    Low: incidents.filter((i) => i.severity === 'Low').length
  };

  const filteredIncidents = useMemo(() => {
    return incidents.filter((incident) =>
      [
        incident.title,
        incident.reportedBy,
        incident.severity,
        incident.status
      ]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [incidents, search]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSubmitting(true);
    setFormError('');

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save incident');
      }

      setIncidents((previous) => [data, ...previous]);

      setFormData({
        title: '',
        description: '',
        severity: 'Low',
        reportedBy: ''
      });

      setShowForm(false);
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return '—';

    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const getInitials = (name) => {
    return (name || 'AD')
      .split(' ')
      .map((word) => word[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <div className={`soc-app ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>

      {/* LEFT SIDEBAR */}
      {/* LEFT SIDEBAR */}
      <aside className="sidebar">

        <div className="brand">
          <button
            className="brand-logo"
            type="button"
            onClick={() => setIsSidebarCollapsed(prev => !prev)}
            title={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            ◈
          </button>

          {!isSidebarCollapsed && (
            <span>
              CYBER<span className="brand-accent">SHIELD</span>
            </span>
          )}
        </div>

        {!isSidebarCollapsed && (
          <div className="sidebar-label">WORKSPACE</div>
        )}
        
        <nav className="side-nav">

          <NavLink to="/" end className="nav-link" title="Dashboard">
            <span>▦</span>
            {!isSidebarCollapsed && <span>Dashboard</span>}
          </NavLink>

          <NavLink to="/incidents" className="nav-link" title="Incidents">
            <span>◉</span>
            {!isSidebarCollapsed && <span>Incidents</span>}
          </NavLink>

          <NavLink to="/network" className="nav-link" title="Network">
            <span>⌘</span>
            {!isSidebarCollapsed && <span>Network</span>}
          </NavLink>

          <NavLink to="/analytics" className="nav-link" title="Analytics">
            <span>▥</span>
            {!isSidebarCollapsed && <span>Analytics</span>}
          </NavLink>

        </nav>


        {!isSidebarCollapsed && (
          <div className="sidebar-label secondary-label">
            MANAGEMENT
          </div>
        )}

        <nav className="side-nav">

          <NavLink to="/activity-log" className="nav-link" title="Activity Log">
            <span>◷</span>
            {!isSidebarCollapsed && <span>Activity Log</span>}
          </NavLink>

          <NavLink to="/settings" className="nav-link" title="Settings">
            <span>⚙</span>
            {!isSidebarCollapsed && <span>Settings</span>}
          </NavLink>

        </nav>

        {!isSidebarCollapsed && (
          <div className="sidebar-bottom">
            <div className="connection-dot"></div>
            <div>
              <strong>System Operational</strong>
              <small>CyberShield monitoring</small>
            </div>
          </div>
        )}

      </aside>

      {/* MAIN CONTENT */}
      <Routes>
        <Route path="/" element={
          <main className="main-content">

        {/* TOP BAR */}
        <header className="topbar">

          <div className="breadcrumb">
            Security Operations <span>/</span> Analytics Dashboard
          </div>

          <div className="top-actions">

            <button
              className="refresh-btn"
              onClick={fetchIncidents}
            >
              ↻ Refresh Data
            </button>

            <div className="profile">
              <div className="profile-avatar">SA</div>
              <div>
                <strong>Security Admin</strong>
                <small>Administrator</small>
              </div>
            </div>

          </div>

        </header>

        {/* DASHBOARD TITLE */}
        <section className="dashboard-heading" id="dashboard">

          <div>
            <div className="live-label">
              <span></span> LIVE SECURITY MONITORING
            </div>

            <h1>Incidents Management</h1>

            <p>
              Monitor, investigate, prioritize and resolve security threats.
            </p>
          </div>

          <button
            className="primary-btn"
            onClick={() => {
              setFormError('');
              setShowForm(true);
            }}
          >
            + Report Incident
          </button>

        </section>

        {/* FILTER BAR */}
        <section className="filter-bar">

          <div className="filter-item">
            <span>TEAM</span>
            <strong>Global SOC ▾</strong>
          </div>

          <div className="filter-item">
            <span>REGION</span>
            <strong>Asia Pacific ▾</strong>
          </div>

          <div className="filter-item">
            <span>TIME RANGE</span>
            <strong>Last 24 Hours ▾</strong>
          </div>

          <div className="filter-item">
            <span>FRAMEWORK</span>
            <strong>MITRE ATT&CK ▾</strong>
          </div>

          <div className="search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search incidents..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

        </section>

        {/* DASHBOARD GRID */}
        <section className="dashboard-grid">

          {/* HEALTH PANEL */}
          <div className="panel health-panel">

            <div className="panel-heading">
              <h3>Incident Health Score</h3>
              <span className="panel-menu">•••</span>
            </div>

            <div className="health-gauge">
              <div
                className="gauge-ring"
                style={{
                  '--score': `${healthScore * 3.6}deg`
                }}
              >
                <div className="gauge-inner">
                  <strong>{healthScore}</strong>
                  <span>/ 100</span>
                  <small>HEALTH SCORE</small>
                </div>
              </div>
            </div>

            <div className="health-status">
              <span className="status-dot"></span>
              {healthScore >= 80
                ? 'System Stable'
                : healthScore >= 50
                  ? 'Needs Attention'
                  : 'High Risk'}
            </div>

            <div className="health-details">
              <div>
                <span>Open Incidents</span>
                <strong>{open}</strong>
              </div>

              <div>
                <span>Critical Threats</span>
                <strong className="danger-text">{critical}</strong>
              </div>

              <div>
                <span>Resolved Incidents</span>
                <strong className="success-text">{resolved}</strong>
              </div>
            </div>

          </div>

          {/* NETWORK PANEL */}
          <div className="panel network-panel" id="network">

            <div className="panel-heading">
              <div>
                <h3>Network Topology</h3>
                <p>Illustrative security network visualization</p>
              </div>

              <span className="network-status">
                <i></i> Monitoring
              </span>
            </div>

            <div className="network-map">

              <svg viewBox="0 0 600 280" role="img"
                aria-label="Illustrative network topology">

                <defs>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="4" result="blur"/>
                    <feMerge>
                      <feMergeNode in="blur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>

                <g className="network-lines">
                  <path d="M70 140 L180 75 L300 140 L420 65 L530 130"/>
                  <path d="M180 75 L190 220 L300 140 L410 220 L530 130"/>
                  <path d="M70 140 L190 220"/>
                  <path d="M300 140 L420 65"/>
                  <path d="M300 140 L410 220"/>
                </g>

                <g className="network-node normal" filter="url(#glow)">
                  <circle cx="70" cy="140" r="11"/>
                  <text x="70" y="170">Internet</text>
                </g>

                <g className="network-node normal">
                  <circle cx="180" cy="75" r="11"/>
                  <text x="180" y="48">Firewall</text>
                </g>

                <g className="network-node normal">
                  <circle cx="190" cy="220" r="11"/>
                  <text x="190" y="250">Email</text>
                </g>

                <g className="network-node normal">
                  <circle cx="300" cy="140" r="13"/>
                  <text x="300" y="175">Server</text>
                </g>

                <g className="network-node warning">
                  <circle cx="420" cy="65" r="12"/>
                  <text x="420" y="38">Gateway</text>
                </g>

                <g className="network-node danger">
                  <circle cx="410" cy="220" r="12"/>
                  <text x="410" y="250">Threat Node</text>
                </g>

                <g className="network-node normal">
                  <circle cx="530" cy="130" r="11"/>
                  <text x="530" y="160">Database</text>
                </g>

              </svg>

            </div>

            <div className="network-legend">
              <span><i className="legend-normal"></i> Normal</span>
              <span><i className="legend-warning"></i> Warning</span>
              <span><i className="legend-danger"></i> Threat</span>
            </div>

          </div>

          {/* INCIDENT SUMMARY */}
          <div className="panel summary-panel">

            <div className="panel-heading">
              <h3>Incident Overview</h3>
              <span className="panel-menu">•••</span>
            </div>

            <div className="summary-list">
              <div className="summary-row">
                <span className="summary-icon red">!</span>
                <div>
                  <strong>Critical Incidents</strong>
                  <small>Require immediate action</small>
                </div>
                <b>{critical}</b>
              </div>

              <div className="summary-row">
                <span className="summary-icon orange">◉</span>
                <div>
                  <strong>Open Incidents</strong>
                  <small>Awaiting investigation</small>
                </div>
                <b>{open}</b>
              </div>

              <div className="summary-row">
                <span className="summary-icon blue">↻</span>
                <div>
                  <strong>Investigating</strong>
                  <small>Currently being reviewed</small>
                </div>
                <b>{investigating}</b>
              </div>

              <div className="summary-row">
                <span className="summary-icon green">✓</span>
                <div>
                  <strong>Resolved</strong>
                  <small>Successfully closed</small>
                </div>
                <b>{resolved}</b>
              </div>
            </div>

          </div>

        </section>

        {/* STATISTICS */}
        <section className="metrics-grid" id="analytics">

          <div className="metric-card">
            <span>Total Incidents</span>
            <strong>{total}</strong>
            <small>All reported incidents</small>
          </div>

          <div className="metric-card">
            <span>Open Incidents</span>
            <strong>{open}</strong>
            <small>Require attention</small>
          </div>

          <div className="metric-card">
            <span>Critical Incidents</span>
            <strong className="danger-text">{critical}</strong>
            <small>Highest priority threats</small>
          </div>

          <div className="metric-card">
            <span>Resolved Incidents</span>
            <strong className="success-text">{resolved}</strong>
            <small>Successfully resolved</small>
          </div>

        </section>

        {/* LOWER SECTION */}
        <section className="lower-grid">

          {/* INCIDENT TABLE */}
          <div className="panel incidents-panel" id="incidents">

            <div className="panel-heading">
              <div>
                <h3>Recent Security Incidents</h3>
                <p>Latest reported security events</p>
              </div>

              <span className="table-count">
                {filteredIncidents.length} RECORDS
              </span>
            </div>

            {loading ? (
              <div className="empty-state">Loading incidents...</div>
            ) : error ? (
              <div className="empty-state error-text">{error}</div>
            ) : filteredIncidents.length === 0 ? (
              <div className="empty-state">No incidents found.</div>
            ) : (

              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>INCIDENT</th>
                      <th>REPORTED BY</th>
                      <th>SEVERITY</th>
                      <th>STATUS</th>
                      <th>DATE</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredIncidents.map((incident) => (
                      <tr key={incident._id}>

                        <td>
                          <div className="incident-name">
                            <span className="incident-symbol">◈</span>
                            <div>
                              <strong>{incident.title}</strong>
                              <small>
                                INC-{incident._id.slice(-6).toUpperCase()}
                              </small>
                            </div>
                          </div>
                        </td>

                        <td>
                          <div className="reporter">
                            <span className="reporter-avatar">
                              {getInitials(incident.reportedBy)}
                            </span>
                            {incident.reportedBy}
                          </div>
                        </td>

                        <td>
                          <span className={`severity-pill ${incident.severity.toLowerCase()}`}>
                            {incident.severity}
                          </span>
                        </td>

                        <td>
                          <span className={`status-pill ${incident.status.toLowerCase().replace(' ', '-')}`}>
                            {incident.status}
                          </span>
                        </td>

                        <td>{formatDate(incident.createdAt)}</td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            )}

          </div>

          {/* SEVERITY CHART */}
          <div className="panel severity-panel">

            <div className="panel-heading">
              <div>
                <h3>Threat Distribution</h3>
                <p>Incidents by severity</p>
              </div>
            </div>

            <div className="severity-chart">

              {Object.entries(severityCounts).map(([name, count]) => {
                const percentage = total
                  ? (count / total) * 100
                  : 0;

                return (
                  <div className="chart-row" key={name}>
                    <div className="chart-label">
                      <span>{name}</span>
                      <strong>{count}</strong>
                    </div>

                    <div className="chart-track">
                      <div
                        className={`chart-fill ${name.toLowerCase()}`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}

            </div>

            <div className="chart-footer">
              <span>Based on stored incidents</span>
              <strong>{total} Total</strong>
            </div>

          </div>

        </section>

        <footer className="dashboard-footer">
          <span>◈ CYBERSHIELD SECURITY OPERATIONS</span>
          <span>Incident monitoring dashboard</span>
        </footer>

          </main>
        } />

        <Route
          path="/incidents"
          element={<main className="main-content"><Incidents /></main>}
        />

        <Route
          path="/network"
          element={<main className="main-content"><Network /></main>}
        />

        <Route
          path="/analytics"
          element={
            <main className="main-content">
              <Analytics
                incidents={incidents}
                loading={loading}
                error={error}
              />
            </main>
          }
        />

        <Route
          path="/activity-log"
          element={
            <main className="main-content">
              <ActivityLog
                incidents={incidents}
                loading={loading}
                error={error}
              />
            </main>
          }
        />

        <Route
          path="/settings"
          element={<main className="main-content"><Settings /></main>}
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* REPORT INCIDENT MODAL */}
      {showForm && (
        <div
          className="modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowForm(false);
            }
          }}
        >

          <div className="incident-modal">

            <div className="modal-header">
              <div>
                <span className="modal-eyebrow">SECURITY OPERATIONS</span>
                <h2>Report New Incident</h2>
                <p>Enter the details of the security event.</p>
              </div>

              <button
                className="close-btn"
                type="button"
                onClick={() => setShowForm(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <label>Incident Title</label>
              <input
                type="text"
                name="title"
                placeholder="Enter incident title"
                value={formData.title}
                onChange={handleChange}
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                placeholder="Describe the security incident"
                value={formData.description}
                onChange={handleChange}
                required
              />

              <label>Severity Level</label>
              <select
                name="severity"
                value={formData.severity}
                onChange={handleChange}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>

              <label>Reported By</label>
              <input
                type="text"
                name="reportedBy"
                placeholder="Enter reporter name"
                value={formData.reportedBy}
                onChange={handleChange}
                required
              />

              {formError && (
                <p className="form-error">{formError}</p>
              )}

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="submit-btn"
                  disabled={submitting}
                >
                  {submitting ? 'Submitting...' : 'Submit Incident'}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default App;
