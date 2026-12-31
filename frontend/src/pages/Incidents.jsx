
import { useEffect, useState } from 'react';

function Incidents() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState('All');
  
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    severity: 'Low',
    reportedBy: ''
  });

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        const response = await fetch('/api/incidents');

        if (!response.ok) {
          throw new Error('Failed to fetch incidents');
        }

        const data = await response.json();
        setIncidents(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchIncidents();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError('');

    try {
      const response = await fetch('/api/incidents', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Unable to create incident. Please try again.');
      }

      const newIncident = await response.json();

      setIncidents((prev) => [
        newIncident.incident || newIncident,
        ...prev
      ]);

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

  const filteredIncidents = incidents.filter((incident) => {
    const matchesSearch = incident.title
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesSeverity =
      severityFilter === 'All' ||
      incident.severity === severityFilter;

    return matchesSearch && matchesSeverity;
  });

  return (
    <div className="incidents-page">
      <div className="incidents-header">
        <div>
          <h1>Incidents Management</h1>
          <p>Monitor, investigate and manage security incidents.</p>
        </div>

        <button
          className="report-btn"
          onClick={() => setShowForm(true)}
        >
          + Report Incident
        </button>
        {showForm && (
          <div className="incident-modal-overlay">
            <div className="incident-modal">
              <div className="modal-header">
                <h2>Report New Incident</h2>
                <button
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
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter incident title"
                  required
                />

                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the security incident"
                  required
                />

                <label>Severity</label>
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
                  value={formData.reportedBy}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />

                {formError && (
                  <p className="incident-message error">{formError}</p>
                )}

                <button
                  type="submit"
                  className="report-btn"
                  disabled={submitting}
                >
                  {submitting ? 'Submitting...' : 'Submit Incident'}
                </button>
              </form>
            </div>
          </div>
        )}

      </div>

      <div className="incident-stats">
        <div className="incident-stat-card">
          <span>Total Incidents</span>
          <h2>{incidents.length}</h2>
        </div>

        <div className="incident-stat-card">
          <span>Open Incidents</span>
          <h2>
            {incidents.filter((item) => item.status === 'Open').length}
          </h2>
        </div>

        <div className="incident-stat-card">
          <span>Critical Incidents</span>
          <h2>
            {incidents.filter((item) => item.severity === 'Critical').length}
          </h2>
        </div>

        <div className="incident-stat-card">
          <span>Resolved Incidents</span>
          <h2>
            {incidents.filter((item) => item.status === 'Resolved').length}
          </h2>
        </div>
      </div>

      <div className="incidents-table-section">
        <div className="incidents-table-header">
          <h2>All Security Incidents</h2>

          <div className="incident-filters">
            <input
              type="text"
              placeholder="Search incidents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
            >
              <option value="All">All Severities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>

        {loading ? (
          <p className="incident-message">Loading incidents...</p>
        ) : error ? (
          <p className="incident-message error">{error}</p>
        ) : filteredIncidents.length === 0 ? (
          <p className="incident-message">No incidents found.</p>
        ) : (
          <div className="incident-table-wrapper">
            <table className="incidents-table">
              <thead>
                <tr>
                  <th>Incident</th>
                  <th>Reported By</th>
                  <th>Severity</th>
                  <th>Status</th>
                  <th>Date Reported</th>
                </tr>
              </thead>

              <tbody>
                {filteredIncidents.map((incident) => (
                  <tr key={incident._id}>
                    <td>{incident.title}</td>
                    <td>{incident.reportedBy}</td>
                    <td>
                      <span className={`severity-badge ${incident.severity?.toLowerCase()}`}>
                        {incident.severity}
                      </span>
                    </td>
                    <td>{incident.status}</td>
                    <td>
                      {incident.createdAt
                        ? new Date(incident.createdAt).toLocaleDateString()
                        : 'N/A'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Incidents;
