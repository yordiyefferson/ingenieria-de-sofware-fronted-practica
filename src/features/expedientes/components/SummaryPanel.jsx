import React from 'react';
import { CircleHelp, GraduationCap } from 'lucide-react';
import { formatShortDate } from '../../../utils/dateFormat.js';
import './SummaryPanel.css';

export function SummaryPanel({ expediente, deadline }) {
  return (
    <aside className="summary-column" aria-label="Resumen del expediente">
      <section className="side-card summary-card">
        <h2>Resumen</h2>
        <dl>
          <div>
            <dt>Fecha de entrega</dt>
            <dd>{formatShortDate(expediente.deliveryDate)}</dd>
          </div>
          <div>
            <dt>Dias en proceso</dt>
            <dd>{deadline.calendarDaysInProcess} dias</dd>
          </div>
          <div>
            <dt>Plazo correccion</dt>
            <dd className="is-danger">{deadline.maxBusinessDays} dias hab.</dd>
          </div>
          <div>
            <dt>Vencimiento</dt>
            <dd className="is-danger">{formatShortDate(deadline.dueDate)}</dd>
          </div>
        </dl>
      </section>

      <section className="side-card help-card">
        <div>
          <CircleHelp size={16} />
          <h2>Necesitas ayuda?</h2>
        </div>
        <p>Consulta el reglamento de grados y titulos o comunicate con la secretaria academica de tu facultad.</p>
        <button type="button">Ver guia de correcciones</button>
      </section>

      <section className="side-card next-card">
        <h2>Siguiente etapa</h2>
        <div>
          <span>
            <GraduationCap size={18} />
          </span>
          <div>
            <strong>Sustentacion</strong>
            <p>Disponible tras la aprobacion</p>
          </div>
        </div>
      </section>
    </aside>
  );
}
