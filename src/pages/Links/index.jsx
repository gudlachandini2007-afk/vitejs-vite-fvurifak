import { useState } from 'react';
import './index.css';

function Links() {
  const [links, setLinks] = useState([
    {
      id: 1,
      name: 'instagram.com',
      used: 5,
      limit: 5,
      img: 'https://cdn-icons-png.flaticon.com/512/2111/2111463.png',
    },
    {
      id: 2,
      name: 'youtube.com',
      used: 2,
      limit: 5,
      img: 'https://cdn-icons-png.flaticon.com/512/1384/1384060.png',
    },
    {
      id: 3,
      name: 'snapchat.com',
      used: 1,
      limit: 5,
      img: 'https://cdn-icons-png.flaticon.com/512/733/733646.png',
    },
    {
      id: 4,
      name: 'whatsapp.com',
      used: 3,
      limit: 5,
      img: 'https://cdn-icons-png.flaticon.com/512/733/733585.png',
    },
  ]);

  const [site, setSite] = useState('');
  const [limit, setLimit] = useState('');

  const addLink = () => {
    if (!site || !limit) return;

    const newLink = {
      id: Date.now(),
      name: site,
      used: 0,
      limit: Number(limit),
      img: 'https://cdn-icons-png.flaticon.com/512/1006/1006771.png',
    };

    setLinks([...links, newLink]);
    setSite('');
    setLimit('');
  };

  const deleteLink = (id) => {
    setLinks(links.filter((l) => l.id !== id));
  };

  const getPercent = (used, limit) => Math.min((used / limit) * 100, 100);

  return (
    <div className="links-page">
      <h1>🔗 Manage Links</h1>

      {/* FORM */}
      <div className="form">
        <input
          value={site}
          onChange={(e) => setSite(e.target.value)}
          placeholder="Enter website"
        />
        <input
          type="number"
          value={limit}
          onChange={(e) => setLimit(e.target.value)}
          placeholder="Limit (min)"
        />
        <button onClick={addLink}>Add</button>
      </div>

      {/* GRID */}
      <div className="links-grid">
        {links.map((link) => {
          const percent = getPercent(link.used, link.limit);
          const blocked = percent >= 100;

          return (
            <div className="link-card" key={link.id}>
              <div className="card-top">
                <div className="site-info">
                  <img src={link.img} alt="logo" />
                  <span>{link.name}</span>
                </div>

                <span className={blocked ? 'status blocked' : 'status active'}>
                  {blocked ? 'Blocked' : 'Active'}
                </span>
              </div>

              <p className="usage">
                {link.used} / {link.limit} min
              </p>

              <div className="progress">
                <div
                  className="progress-fill"
                  style={{ width: `${percent}%` }}
                />
              </div>

              <div className="actions">
                <button
                  className="visit"
                  disabled={blocked}
                  onClick={() => window.open('https://' + link.name)}
                >
                  Open
                </button>

                <button className="delete" onClick={() => deleteLink(link.id)}>
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* 🎥 VIDEO SECTION */}
      <div className="video-section">
        <h2>🎯 Why Focus Matters</h2>
        <div className="video-box">
          <iframe
            src="https://www.youtube.com/embed/VXBs64bDqks"
            title="Motivation"
            frameBorder="0"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
}

export default Links;
