import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import './ToastContainer.css';

export const ToastContainer = () => {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-region" aria-live="polite" aria-label="Notifications">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast-item toast-item--${toast.variant}`} role="status">
          <div className="toast-item-body">
            {toast.variant === 'success' && <CheckCircle2 size={16} aria-hidden="true" />}
            {toast.variant === 'warning' && <AlertCircle size={16} aria-hidden="true" />}
            {toast.variant === 'error' && <AlertCircle size={16} aria-hidden="true" />}
            {toast.variant === 'info' && <Info size={16} aria-hidden="true" />}
            <span>{toast.message}</span>
          </div>
          <button
            type="button"
            className="toast-close-btn"
            aria-label="Dismiss notification"
            onClick={() => dismissToast(toast.id)}
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
};
