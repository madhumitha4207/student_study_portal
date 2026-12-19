
import { useState } from 'react';
import Bookmarks from './Bookmarks';
import MaterialRequests from './MaterialRequests';
import Notifications from './Notifications';
import Feedback from './Feedback';

function Extras() {
  const [activeTab, setActiveTab] = useState('bookmarks');

  const tabs = [
    { id: 'bookmarks', label: 'Bookmarks' },
    { id: 'requests', label: 'Material Requests' },
    { id: 'notifications', label: 'Notifications' },
    { id: 'feedback', label: 'Feedback' }
  ];

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Student Engagement</h2>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
        marginBottom: '20px'
      }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className="btn-primary"
            type="button"
            onClick={() => setActiveTab(tab.id)}
            style={{
              opacity: activeTab === tab.id ? 1 : 0.65
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'bookmarks' && <Bookmarks />}
      {activeTab === 'requests' && <MaterialRequests />}
      {activeTab === 'notifications' && <Notifications />}
      {activeTab === 'feedback' && <Feedback />}
    </div>
  );
}

export default Extras;
