
import { useMemo, useState } from 'react';

function ActivityLog({ incidents = [], loading = false, error = '' }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const activities = useMemo(() => {
    const records = [];

    incidents.forEach((incident) => {
      records.push({
        id: `${incident._id}-created`,
        type: 'Reported',
        title: 'Incident reported',
        description: incident.title,
        severity: incident.severity,
        reporter: incident.reportedBy,
        date: incident.createdAt,
      });

      const created = new Date(incident.createdAt).getTime();
      const updated = new Date(incident.updatedAt).getTime();

      if (
        incident.updatedAt &&
        Number.isFinite(created) &&
        Number.isFinite(updated) &&
        updated - created > 1000
      ) {
        records.push({
          id: `${incident._id}-updated`,
          type: 'Updated',
          title: 'Incident record updated',
          description: incident.title,
          severity: incident.severity,
          reporter: incident.reportedBy,
          date: incident.updatedAt,
        });
      }
    });

    return records.sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );
  }, [incidents]);

  const filteredActivities = activities.filter((activity) => {
    const matchesSearch =
      activity.description.toLowerCase().includes(search.toLowerCase()) ||
      activity.reporter.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === 'All' || activity.type === filter;

    return matchesSearch && matchesFilter;
  });

  const formatDate = (date) =>
    date
      ? new Date(date).toLocaleString()
      : 'Date unavailable';

  return (
    <div className="main-page activity-page">

      <div className="page-header">
        <div>
          <div className="live-label">
            <span></span> SECURITY OPERATIONS
          </div>
          <h1>Activity Log</h1>
          <p>Review recorded incident creation and update activity.</p>
        </div>

        <div className="network-live-badge">
          <span></span> Incident History
        </div>
      </div>

      <section className="activity-stats">
        <div className="network-stat-card">
          <small>Total Activities</small>
          <strong>{activities.length}</strong>
          <span>Recorded events</span>
        </div>

        <div className="network-stat-card">
          <small>Incidents Reported</small>
          <strong>{activities.filter(a => a.type === 'Reported').length}</strong>
          <span>Creation records</span>
        </div>

        <div className="network-stat-card">
          <small>Records Updated</small>
          <strong>{activities.filter(a => a.type === 'Updated').length}</strong>
          <span>Update timestamps</span>
        </div>
      </section>

      <section className="panel activity-panel">

        <div className="panel-heading">
          <div>
            <h3>Recent Activities</h3>
            <p>Incident records arranged by latest activity</p>
          </div>
          <span className="table-count">
            {filteredActivities.length} EVENTS
          </span>
        </div>

        <div className="activity-controls">
          <input
            type="text"
            placeholder="Search incident or reporter..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Activities</option>
            <option value="Reported">Reported</option>
            <option value="Updated">Updated</option>
          </select>
        </div>

        {loading ? (
          <div className="analytics-message">Loading activities...</div>
        ) : error ? (
          <div className="analytics-message error-text">{error}</div>
        ) : filteredActivities.length === 0 ? (
          <div className="analytics-message">
            No matching activities found.
          </div>
        ) : (
          <div className="activity-timeline">
            {filteredActivities.map((activity) => (
              <div className="activity-item" key={activity.id}>
                <div className={`activity-marker ${activity.type.toLowerCase()}`}>
                  {activity.type === 'Reported' ? '+' : '↻'}
                </div>

                <div className="activity-content">
                  <div className="activity-item-heading">
                    <div>
                      <h4>{activity.title}</h4>
                      <p>{activity.description}</p>
                    </div>

                    <span className={`activity-type ${activity.type.toLowerCase()}`}>
                      {activity.type}
                    </span>
                  </div>

                  <div className="activity-meta">
                    <span>By: {activity.reporter}</span>
                    <span>Severity: {activity.severity}</span>
                    <span>{formatDate(activity.date)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </section>

      <p className="network-demo-note">
        Activity is derived from existing incident creation and update timestamps.
        Historical actions are not separately stored.
      </p>

    </div>
  );
}

export default ActivityLog;
