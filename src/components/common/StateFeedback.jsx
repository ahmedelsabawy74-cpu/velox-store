import React from 'react';
import { AlertTriangle, Inbox } from 'lucide-react';
import './StateFeedback.css';

export const ProductGridSkeleton = ({ count = 6 }) => {
  return (
    <div className="skeleton-grid" aria-busy="true" aria-label="Loading products">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="skeleton-card">
          <div className="skeleton-media" />
          <div className="skeleton-line" />
          <div className="skeleton-line skeleton-line--short" />
        </div>
      ))}
    </div>
  );
};

export const StateFeedback = ({
  variant,
  title,
  description,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="state-feedback" role={variant === 'error' ? 'alert' : 'status'}>
      <div className="state-feedback-icon" aria-hidden="true">
        {variant === 'error' ? <AlertTriangle size={28} strokeWidth={1.5} /> : <Inbox size={28} strokeWidth={1.5} />}
      </div>
      <h2 className="state-feedback-title">{title}</h2>
      <p className="state-feedback-desc">{description}</p>
      {actionLabel && onAction && (
        <button type="button" className="state-feedback-action" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
};
