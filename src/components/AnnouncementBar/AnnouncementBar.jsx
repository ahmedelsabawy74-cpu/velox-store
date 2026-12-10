import React from 'react';
import './AnnouncementBar.css';

const ANNOUNCEMENTS = [
  'Complimentary Shipping on Orders Over EGP 3,000',
  'Signature Turquoise & Burgundy Atelier Collection Now Available',
  'Cash on Delivery Available Across Egypt',
];

export const AnnouncementBar = () => {
  return (
    <div className="announcement-bar" role="region" aria-label="Store announcements">
      <div className="announcement-track">
        <div className="announcement-group">
          {ANNOUNCEMENTS.map((msg, idx) => (
            <span key={idx} className="announcement-item">
              <span>{msg}</span>
              <span className="announcement-sep" aria-hidden="true">
                ·
              </span>
            </span>
          ))}
        </div>
        <div className="announcement-group announcement-group--duplicate" aria-hidden="true">
          {ANNOUNCEMENTS.map((msg, idx) => (
            <span key={`dup-${idx}`} className="announcement-item">
              <span>{msg}</span>
              <span className="announcement-sep">·</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
