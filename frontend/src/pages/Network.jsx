
import { useMemo, useState } from 'react';

const devices = [
  { id: 1, name: 'Core Firewall', type: 'Firewall', ip: '192.168.1.1', status: 'Online', risk: 'Low', location: 'Gateway' },
  { id: 2, name: 'Primary Server', type: 'Server', ip: '192.168.1.10', status: 'Online', risk: 'Low', location: 'Data Center' },
  { id: 3, name: 'Database Server', type: 'Database', ip: '192.168.1.20', status: 'Online', risk: 'Medium', location: 'Data Center' },
  { id: 4, name: 'Workstation 01', type: 'Workstation', ip: '192.168.1.101', status: 'Online', risk: 'Low', location: 'Office' },
  { id: 5, name: 'Workstation 02', type: 'Workstation', ip: '192.168.1.102', status: 'Warning', risk: 'High', location: 'Office' },
  { id: 6, name: 'Backup Server', type: 'Server', ip: '192.168.1.30', status: 'Online', risk: 'Low', location: 'Data Center' }
];

function Network() {
  const [selectedDevice, setSelectedDevice] = useState(devices[0]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filteredDevices = useMemo(() => {
    return devices.filter((device) => {
      const matchesSearch =
        device.name.toLowerCase().includes(search.toLowerCase()) ||
        device.ip.includes(search);

      const matchesFilter =
        filter === 'All' || device.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  return (
    <div className="main-page network-page">

      <div className="page-header">
        <div>
          <div className="live-label">
            <span></span> NETWORK OPERATIONS
          </div>
          <h1>Network Monitoring</h1>
          <p>Monitor connected infrastructure and review network security status.</p>
        </div>

        <div className="network-live-badge">
          <span></span> Demo Monitoring
        </div>
      </div>

      {/* OVERVIEW CARDS */}
      <section className="network-stats">

        <div className="network-stat-card">
          <span className="network-stat-icon">◈</span>
          <small>Total Devices</small>
          <strong>{devices.length}</strong>
          <span>Registered devices</span>
        </div>

        <div className="network-stat-card">
          <span className="network-stat-icon">●</span>
          <small>Online Devices</small>
          <strong className="network-green">
            {devices.filter(d => d.status === 'Online').length}
          </strong>
          <span>Currently marked online</span>
        </div>

        <div className="network-stat-card">
          <span className="network-stat-icon">⚠</span>
          <small>Warning Devices</small>
          <strong className="network-orange">
            {devices.filter(d => d.status === 'Warning').length}
          </strong>
          <span>Require attention</span>
        </div>

        <div className="network-stat-card">
          <span className="network-stat-icon">⌘</span>
          <small>Network Risk</small>
          <strong className="network-orange">Medium</strong>
          <span>Demonstration assessment</span>
        </div>

      </section>

      {/* NETWORK TOPOLOGY */}
      <section className="panel network-topology-panel">

        <div className="panel-heading">
          <div>
            <h3>Network Topology</h3>
            <p>Illustrative infrastructure connections</p>
          </div>
          <span className="network-status">
            <i></i> Demo View
          </span>
        </div>

        <div className="network-topology">

          <svg viewBox="0 0 760 340" role="img"
            aria-label="Illustrative network topology diagram">

            <defs>
              <filter id="networkGlow">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <g className="topology-lines">
              <path d="M380 65 L380 125" />
              <path d="M380 125 L180 210" />
              <path d="M380 125 L380 210" />
              <path d="M380 125 L580 210" />
              <path d="M180 210 L180 280" />
              <path d="M580 210 L580 280" />
            </g>

            {[
              { x: 380, y: 55, label: 'Firewall', color: 'green' },
              { x: 380, y: 125, label: 'Core Server', color: 'green' },
              { x: 180, y: 210, label: 'Database', color: 'green' },
              { x: 380, y: 210, label: 'Workstation 01', color: 'green' },
              { x: 580, y: 210, label: 'Workstation 02', color: 'warning' },
              { x: 180, y: 280, label: 'Backup', color: 'green' },
              { x: 580, y: 280, label: 'Endpoint', color: 'green' }
            ].map((node) => (
              <g
                key={node.label}
                className={`topology-node ${node.color}`}
                filter="url(#networkGlow)"
              >
                <circle cx={node.x} cy={node.y} r="9" />
                <text x={node.x} y={node.y + 24} textAnchor="middle">
                  {node.label}
                </text>
              </g>
            ))}
          </svg>

        </div>

        <div className="network-topology-legend">
          <span><i className="legend-online"></i> Online</span>
          <span><i className="legend-warning"></i> Warning</span>
          <span><i className="legend-offline"></i> Offline</span>
        </div>

      </section>

      {/* DEVICE TABLE */}
      <section className="panel network-devices-panel">

        <div className="panel-heading">
          <div>
            <h3>Connected Devices</h3>
            <p>Device inventory and security status</p>
          </div>
        </div>

        <div className="network-device-controls">

          <input
            type="text"
            placeholder="Search device or IP address..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Devices</option>
            <option value="Online">Online</option>
            <option value="Warning">Warning</option>
          </select>

        </div>

        <div className="network-table-wrap">
          <table className="network-table">
            <thead>
              <tr>
                <th>Device</th>
                <th>IP Address</th>
                <th>Type</th>
                <th>Status</th>
                <th>Risk</th>
                <th>Details</th>
              </tr>
            </thead>

            <tbody>
              {filteredDevices.map((device) => (
                <tr key={device.id}>
                  <td>{device.name}</td>
                  <td>{device.ip}</td>
                  <td>{device.type}</td>
                  <td>
                    <span className={`device-status ${device.status.toLowerCase()}`}>
                      {device.status}
                    </span>
                  </td>
                  <td>{device.risk}</td>
                  <td>
                    <button
                      className="network-view-btn"
                      onClick={() => setSelectedDevice(device)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {filteredDevices.length === 0 && (
                <tr>
                  <td colSpan="6">No matching devices found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </section>

      {/* SELECTED DEVICE DETAILS */}
      {selectedDevice && (
        <section className="panel network-detail-panel">
          <div className="panel-heading">
            <div>
              <h3>Device Information</h3>
              <p>Selected infrastructure device</p>
            </div>
            <span className={`device-status ${selectedDevice.status.toLowerCase()}`}>
              {selectedDevice.status}
            </span>
          </div>

          <div className="network-detail-grid">
            <div>
              <small>Device Name</small>
              <strong>{selectedDevice.name}</strong>
            </div>
            <div>
              <small>IP Address</small>
              <strong>{selectedDevice.ip}</strong>
            </div>
            <div>
              <small>Device Type</small>
              <strong>{selectedDevice.type}</strong>
            </div>
            <div>
              <small>Location</small>
              <strong>{selectedDevice.location}</strong>
            </div>
            <div>
              <small>Risk Level</small>
              <strong>{selectedDevice.risk}</strong>
            </div>
          </div>
        </section>
      )}

      <p className="network-demo-note">
        Demo environment: device information is illustrative and is not collected from live network sensors.
      </p>

    </div>
  );
}

export default Network;
