import React from 'react';
import { Mail, Phone, ShieldCheck } from 'lucide-react';
import './DashboardPages.css';

export function PerfilPage({ expediente }) {
  return (
    <section className="dashboard-page">
      <div className="dashboard-grid">
        <article className="dashboard-panel wide-panel">
          <div className="profile-card">
            <div className="profile-avatar">AL</div>
            <div>
              <h2>{expediente.student}</h2>
              <p>Estudiante activo del programa {expediente.program}.</p>
            </div>
          </div>

          <div className="profile-details">
            <div className="detail-box">
              <span>Codigo universitario</span>
              <strong>{expediente.code}</strong>
            </div>
            <div className="detail-box">
              <span>Programa</span>
              <strong>{expediente.program}</strong>
            </div>
            <div className="detail-box">
              <span>Correo institucional</span>
              <strong>ana.paredes@unitrack.edu.pe</strong>
            </div>
            <div className="detail-box">
              <span>Facultad</span>
              <strong>Ingenieria</strong>
            </div>
          </div>
        </article>

        <article className="dashboard-panel">
          <div className="dashboard-panel__header">
            <div>
              <h2>Contacto</h2>
              <p>Datos simulados para la demo.</p>
            </div>
            <span className="dashboard-icon"><Mail size={20} /></span>
          </div>
          <ul className="panel-list">
            <li><span>Email</span><strong>Activo</strong></li>
            <li><span>Telefono</span><strong>Verificado</strong></li>
          </ul>
        </article>

        <article className="dashboard-panel">
          <div className="dashboard-panel__header">
            <div>
              <h2>Seguridad</h2>
              <p>Cuenta academica protegida.</p>
            </div>
            <span className="dashboard-icon"><ShieldCheck size={20} /></span>
          </div>
          <ul className="panel-list">
            <li><span>Sesion</span><strong>Activa</strong></li>
            <li><span>Telefono</span><strong><Phone size={14} /> Validado</strong></li>
          </ul>
        </article>
      </div>
    </section>
  );
}
