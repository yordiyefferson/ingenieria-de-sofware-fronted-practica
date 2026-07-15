import React from 'react';
import { AlertTriangle, CheckCircle2, X } from 'lucide-react';
import './Toast.css';

const icons = {
  success: CheckCircle2,
  warning: AlertTriangle,
};

export function Toast({ toast, onClose }) {
  const Icon = icons[toast.type] ?? CheckCircle2;

  return (
    <aside className={`toast toast--${toast.type}`} role="status" aria-live="polite">
      <Icon size={20} />
      <div>
        <strong>{toast.title}</strong>
        <p>{toast.message}</p>
      </div>
      <button type="button" aria-label="Cerrar notificacion" onClick={onClose}>
        <X size={16} />
      </button>
    </aside>
  );
}
