import { useState, useEffect } from 'react';
import BlockedPage from '../BlockedPage';
import './index.css';

function Dashboard() {
  const [blocked, setBlocked] = useState(null);

  // ⏰ Clock
  const [time, setTime] = useState(new Date());
  const [showClock, setShowClock] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString();
  const formattedDate = time.toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  // 🔗 More apps
  const links = [
    { name: 'instagram.com', used: 5, limit: 5 },
    { name: 'youtube.com', used: 2, limit: 5 },
    { name: 'whatsapp.com', used: 3, limit: 5 },
    { name: 'snapchat.com', used: 5, limit: 5 },
    { name: 'facebook.com', used: 1, limit: 5 },
  ];

  // 🚨 Alerts
  const alerts = [
    'Instagram blocked',
    'Snapchat blocked',
    'Time limit reached',
  ];

  if (blocked) {
    return <BlockedPage site={blocked} onGoBack={() => setBlocked(null)} />;
  }

  return (
    <div>
      {/* HEADER */}
      <div className="header">
        <h1>📊 Dashboard</h1>

        <div className="clock-box">
          {showClock && (
            <>
              <p className="date">{formattedDate}</p>
              <h1 className="time">{formattedTime}</h1>
            </>
          )}
          <button onClick={() => setShowClock(!showClock)}>
            {showClock ? '🙈 Hide' : '👁️ Show'}
          </button>
        </div>
      </div>

      {/* SUMMARY */}
      <div className="summary">
        <div className="summary-card">
          <h3>⏱ Total Time</h3>
          <p>25 m</p>
        </div>
        <div className="summary-card">
          <h3>🚫 Blocked</h3>
          <p>2 Apps</p>
        </div>
        <div className="summary-card">
          <h3>✅ Active</h3>
          <p>3 Apps</p>
        </div>
      </div>

      {/* MAIN SECTION */}
      <div className="main-grid">
        {/* APPS */}
        <div className="cards">
          <h2>🔗 Tracked Apps</h2>
          <div className="card-container">
            {links.map((link, i) => (
              <div className="card" key={i}>
                <h3>{link.name}</h3>
                <p>
                  {link.used} / {link.limit} min
                </p>

                <button
                  onClick={() =>
                    link.used >= link.limit
                      ? setBlocked(link.name)
                      : window.open('https://' + link.name)
                  }
                >
                  {link.used >= link.limit ? '🚫 Blocked' : '🌐 Visit'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* ALERTS */}
        <div className="alerts">
          <h2>🚨 Alerts</h2>
          {alerts.map((a, i) => (
            <div key={i} className="alert">
              ⚠️ {a}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
