import React from 'react';
import { AlertTriangle, CalendarDays, CheckCircle2, FileClock } from 'lucide-react';
import { formatShortDate } from '../utils/dateFormat.js';
import './DashboardPages.css';

export function InicioPage({ expediente, deadline, onGoToTracking }) {
  return (
    <section className="dashboard-page">
      <div className="dashboard-grid">
        <article className="dashboard-panel">
          <div className="dashboard-panel__header">
            <div>
              <h2>Expediente actual</h2>
              <p>{expediente.id}</p>
            </div>
            <span className="dashboard-icon"><FileClock size={20} /></span>
          </div>
          <strong className="metric">{deadline.remainingBusinessDays}</strong>
          <p>dias habiles disponibles para subsanar observaciones.</p>
          <button className="button button--primary" type="button" onClick={onGoToTracking}>
            Ver seguimiento
          </button>
        </article>

        <article className="dashboard-panel">
          <div className="dashboard-panel__header">
            <div>
              <h2>Estado</h2>
              <p>Accion requerida</p>
            </div>
            <span className="dashboard-icon"><AlertTriangle size={20} /></span>
          </div>
          <ul className="panel-list">
            <li><span>Situacion</span><strong>Observado</strong></li>
            <li><span>Vencimiento</span><strong>{formatShortDate(deadline.dueDate)}</strong></li>
          </ul>
        </article>

        <article className="dashboard-panel">
          <div className="dashboard-panel__header">
            <div>
              <h2>Proxima etapa</h2>
              <p>Despues de aprobacion</p>
            </div>
            <span className="dashboard-icon"><CalendarDays size={20} /></span>
          </div>
          <ul className="panel-list">
            <li><span>Etapa</span><strong>Sustentacion</strong></li>
            <li><span>Disponibilidad</span><strong>Pendiente</strong></li>
          </ul>
        </article>

        <article className="dashboard-panel wide-panel">
          <div className="dashboard-panel__header">
            <div>
              <h2>Checklist de subsanacion</h2>
              <p>Elementos que debes revisar antes de enviar la correccion.</p>
            </div>
            <span className="dashboard-icon"><CheckCircle2 size={20} /></span>
          </div>
          <ul className="panel-list">
            {expediente.observations.map((observation) => (
              <li key={observation.id}>
                <span>{observation.title}</span>
                <strong>Pendiente</strong>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
