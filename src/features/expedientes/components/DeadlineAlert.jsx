import React from 'react';
import { TriangleAlert } from 'lucide-react';
import { formatShortDate } from '../../../utils/dateFormat.js';
import './DeadlineAlert.css';

export function DeadlineAlert({ deadline }) {
  return (
    <section className={`deadline-alert ${deadline.isUrgent ? 'is-urgent' : ''}`}>
      <div className="deadline-alert__main">
        <div className="deadline-alert__icon">
          <TriangleAlert size={22} />
        </div>
        <div>
          <h2>Expediente Observado</h2>
          <p>Debe realizar las correcciones indicadas por la comision antes del vencimiento del plazo.</p>
        </div>
      </div>

      <aside className="deadline-alert__counter" aria-label="Dias habiles restantes">
        <span>Dias habiles restantes</span>
        <strong>{deadline.remainingBusinessDays}</strong>
        <small>/ {deadline.maxBusinessDays}</small>
        <p>Vence: {formatShortDate(deadline.dueDate)}</p>
      </aside>

      <div className="deadline-alert__progress" aria-hidden="true">
        <span style={{ width: `${deadline.progress}%` }} />
      </div>
      <div className="deadline-alert__labels">
        <span>{deadline.elapsedBusinessDays} dia(s) transcurrido(s)</span>
        <strong>{deadline.remainingBusinessDays} dia(s) disponibles</strong>
      </div>
    </section>
  );
}
