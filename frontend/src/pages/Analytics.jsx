
function Analytics({ incidents = [], loading = false, error = '' }) {
  const total = incidents.length;

  const countBy = (field, value) =>
    incidents.filter(
      (incident) =>
        String(incident[field] || '').toLowerCase() ===
        value.toLowerCase()
    ).length;

  const critical = countBy('severity', 'Critical');
  const high = countBy('severity', 'High');
  const medium = countBy('severity', 'Medium');
  const low = countBy('severity', 'Low');

  const open = countBy('status', 'Open');
  const investigating = countBy('status', 'Investigating');
  const resolved = countBy('status', 'Resolved');

  const severityData = [
    { label: 'Critical', count: critical, className: 'critical' },
    { label: 'High', count: high, className: 'high' },
    { label: 'Medium', count: medium, className: 'medium' },
    { label: 'Low', count: low, className: 'low' },
  ];

  const statusData = [
    { label: 'Open', count: open },
    { label: 'Investigating', count: investigating },
    { label: 'Resolved', count: resolved },
  ];

  const resolutionRate = total
    ? Math.round((resolved / total) * 100)
    : 0;

  return (
    <div className="main-page analytics-page">

      <div className="page-header">
        <div>
          <div className="live-label">
            <span></span> SECURITY INSIGHTS
          </div>
          <h1>Security Analytics</h1>
          <p>Understand incident trends, severity and resolution performance.</p>
        </div>
        <div className="network-live-badge">
          <span></span> Database Insights
        </div>
      </div>

      {loading ? (
        <div className="panel analytics-message">Loading analytics...</div>
      ) : error ? (
        <div className="panel analytics-message error-text">{error}</div>
      ) : (
        <>
          <section className="analytics-stats">
            <div className="network-stat-card">
              <small>Total Incidents</small>
              <strong>{total}</strong>
              <span>All recorded incidents</span>
            </div>

            <div className="network-stat-card">
              <small>Critical Incidents</small>
              <strong className="network-orange">{critical}</strong>
              <span>Highest severity</span>
            </div>

            <div className="network-stat-card">
              <small>Open Incidents</small>
              <strong>{open}</strong>
              <span>Awaiting resolution</span>
            </div>

            <div className="network-stat-card">
              <small>Resolution Rate</small>
              <strong className="network-green">{resolutionRate}%</strong>
              <span>Of recorded incidents resolved</span>
            </div>
          </section>

          <section className="analytics-grid">

            <div className="panel analytics-panel">
              <div className="panel-heading">
                <div>
                  <h3>Severity Distribution</h3>
                  <p>Incidents grouped by severity</p>
                </div>
              </div>

              <div className="analytics-bars">
                {severityData.map((item) => (
                  <div className="analytics-bar-row" key={item.label}>
                    <div className="analytics-bar-label">
                      <span>{item.label}</span>
                      <strong>{item.count}</strong>
                    </div>
                    <div className="analytics-bar-track">
                      <div
                        className={`analytics-bar-fill ${item.className}`}
                        style={{
                          width: `${total ? (item.count / total) * 100 : 0}%`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel analytics-panel">
              <div className="panel-heading">
                <div>
                  <h3>Incident Status</h3>
                  <p>Current incident lifecycle</p>
                </div>
              </div>

              <div className="analytics-status-list">
                {statusData.map((item) => (
                  <div className="analytics-status-row" key={item.label}>
                    <span>{item.label}</span>
                    <strong>{item.count}</strong>
                  </div>
                ))}
              </div>

              <div className="analytics-resolution">
                <div>
                  <span>Resolution progress</span>
                  <strong>{resolutionRate}%</strong>
                </div>
                <div className="analytics-bar-track">
                  <div
                    className="analytics-bar-fill resolved"
                    style={{ width: `${resolutionRate}%` }}
                  />
                </div>
              </div>
            </div>

          </section>

          <section className="panel analytics-panel">
            <div className="panel-heading">
              <div>
                <h3>Recent Incident Records</h3>
                <p>Latest incidents from the database</p>
              </div>
              <span className="table-count">{total} RECORDS</span>
            </div>

            {total === 0 ? (
              <div className="analytics-message">
                No incident records available yet.
              </div>
            ) : (
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>INCIDENT</th>
                      <th>SEVERITY</th>
                      <th>STATUS</th>
                      <th>DATE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...incidents]
                      .sort(
                        (a, b) =>
                          new Date(b.createdAt) - new Date(a.createdAt)
                      )
                      .slice(0, 8)
                      .map((incident) => (
                        <tr key={incident._id}>
                          <td>{incident.title}</td>
                          <td>
                            <span className={`severity-pill ${(incident.severity || '').toLowerCase()}`}>
                              {incident.severity}
                            </span>
                          </td>
                          <td>
                            <span className={`status-pill ${(incident.status || '').toLowerCase().replace(' ', '-')}`}>
                              {incident.status}
                            </span>
                          </td>
                          <td>
                            {incident.createdAt
                              ? new Date(incident.createdAt).toLocaleDateString()
                              : '—'}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}

      <p className="network-demo-note">
        Analytics are calculated from incident records returned by the backend.
      </p>

    </div>
  );
}

export default Analytics;
