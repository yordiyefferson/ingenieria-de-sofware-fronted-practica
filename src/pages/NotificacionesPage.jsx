import React from 'react';
import { AlertTriangle, Bell, CheckCircle2 } from 'lucide-react';
import { formatShortDate } from '../utils/dateFormat.js';
import './DashboardPages.css';

export function NotificacionesPage({ expediente, deadline, onGoToTracking }) {
  const notifications = [
    {
      id: 'deadline',
      title: 'Expediente observado',
      message: `Tienes ${deadline.remainingBusinessDays} dias habiles para enviar la subsanacion del expediente ${expediente.id}.`,
      status: 'Urgente',
      urgent: true,
      icon: AlertTriangle,
    },
    {
      id: 'review',
      title: 'Revision de comision registrada',
      message: `La comision emitio observaciones. Fecha limite: ${formatShortDate(deadline.dueDate)}.`,
      status: 'Nuevo',
      urgent: false,
      icon: Bell,
    },
    {
      id: 'received',
      title: 'Informe recibido',
      message: 'Tu informe fue derivado correctamente a la Comision de Grados y Titulos.',
      status: 'Leido',
      urgent: false,
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="dashboard-page">
      <div className="dashboard-panel">
        <div className="dashboard-panel__header">
          <div>
            <h2>Centro de notificaciones</h2>
            <p>Revisa alertas importantes del proceso academico.</p>
          </div>
          <button className="button button--outline" type="button" onClick={onGoToTracking}>
            Ir al expediente
          </button>
        </div>

        {notifications.map((notification) => {
          const Icon = notification.icon;
          return (
            <article
              className={`notification-card ${notification.urgent ? 'notification-card--urgent' : ''}`}
              key={notification.id}
            >
              <span className="dashboard-icon"><Icon size={19} /></span>
              <div>
                <h3>{notification.title}</h3>
                <p>{notification.message}</p>
              </div>
              <strong className="notification-status">{notification.status}</strong>
            </article>
          );
        })}
      </div>
    </section>
  );
}
