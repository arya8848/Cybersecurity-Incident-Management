
import { useEffect, useState } from 'react';

function Settings() {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('cybershield-settings');

    return saved
      ? JSON.parse(saved)
      : {
          securityAlerts: true,
          incidentUpdates: true,
          soundAlerts: false,
          autoRefresh: true,
          refreshInterval: '30',
        };
  });

  useEffect(() => {
    localStorage.setItem(
      'cybershield-settings',
      JSON.stringify(settings)
    );
  }, [settings]);

  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const resetSettings = () => {
    const defaults = {
      securityAlerts: true,
      incidentUpdates: true,
      soundAlerts: false,
      autoRefresh: true,
      refreshInterval: '30',
    };

    setSettings(defaults);
  };

  return (
    <div className="main-page settings-page">

      <div className="page-header">
        <div>
          <div className="live-label">
            <span></span> SYSTEM CONFIGURATION
          </div>
          <h1>Settings</h1>
          <p>Manage your CyberShield application preferences.</p>
        </div>

        <div className="network-live-badge">
          <span></span> Preferences
        </div>
      </div>

      <section className="settings-section">
        <div className="settings-section-heading">
          <div className="settings-icon">◈</div>
          <div>
            <h3>Notification Preferences</h3>
            <p>Control which security notifications are enabled.</p>
          </div>
        </div>

        <div className="settings-option">
          <div>
            <h4>Security Alerts</h4>
            <p>Receive alerts for critical security events.</p>
          </div>
          <input
            type="checkbox"
            checked={settings.securityAlerts}
            onChange={(e) =>
              updateSetting('securityAlerts', e.target.checked)
            }
          />
        </div>

        <div className="settings-option">
          <div>
            <h4>Incident Updates</h4>
            <p>Enable notifications for incident-related updates.</p>
          </div>
          <input
            type="checkbox"
            checked={settings.incidentUpdates}
            onChange={(e) =>
              updateSetting('incidentUpdates', e.target.checked)
            }
          />
        </div>

        <div className="settings-option">
          <div>
            <h4>Sound Alerts</h4>
            <p>Enable sound notification preference.</p>
          </div>
          <input
            type="checkbox"
            checked={settings.soundAlerts}
            onChange={(e) =>
              updateSetting('soundAlerts', e.target.checked)
            }
          />
        </div>
      </section>

      <section className="settings-section">
        <div className="settings-section-heading">
          <div className="settings-icon">◷</div>
          <div>
            <h3>Dashboard Preferences</h3>
            <p>Configure dashboard data refresh behaviour.</p>
          </div>
        </div>

        <div className="settings-option">
          <div>
            <h4>Automatic Refresh</h4>
            <p>Enable automatic dashboard refresh preference.</p>
          </div>
          <input
            type="checkbox"
            checked={settings.autoRefresh}
            onChange={(e) =>
              updateSetting('autoRefresh', e.target.checked)
            }
          />
        </div>

        <div className="settings-option">
          <div>
            <h4>Refresh Interval</h4>
            <p>Choose your preferred refresh interval.</p>
          </div>

          <select
            value={settings.refreshInterval}
            onChange={(e) =>
              updateSetting('refreshInterval', e.target.value)
            }
            disabled={!settings.autoRefresh}
          >
            <option value="15">15 seconds</option>
            <option value="30">30 seconds</option>
            <option value="60">1 minute</option>
            <option value="300">5 minutes</option>
          </select>
        </div>
      </section>

      <section className="settings-section">
        <div className="settings-section-heading">
          <div className="settings-icon">ⓘ</div>
          <div>
            <h3>Application Information</h3>
            <p>CyberShield system details.</p>
          </div>
        </div>

        <div className="settings-info-row">
          <span>Application</span>
          <strong>CyberShield</strong>
        </div>

        <div className="settings-info-row">
          <span>Platform</span>
          <strong>Cybersecurity Incident Management</strong>
        </div>

        <div className="settings-info-row">
          <span>Version</span>
          <strong>1.0.0</strong>
        </div>

        <div className="settings-info-row">
          <span>Storage</span>
          <strong>Browser Local Storage</strong>
        </div>
      </section>

      <div className="settings-footer">
        <p>Your preferences are automatically saved in this browser.</p>

        <button
          className="settings-reset-btn"
          onClick={resetSettings}
        >
          Reset Preferences
        </button>
      </div>

    </div>
  );
}

export default Settings;
