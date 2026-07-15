import React from 'react';
import { X } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../../constants/navigation.js';
import './AppShell.css';

export function AppShell({ children, expediente, activeView, onNavigate }) {
  const activeItem = NAVIGATION_ITEMS.find((item) => item.id === activeView) ?? NAVIGATION_ITEMS[1];

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Navegacion principal">
        <div className="brand">
          <div className="brand__mark">U</div>
          <div>
            <strong>UniTrack</strong>
            <span>Sistema Academico</span>
          </div>
          <button className="sidebar__close" aria-label="Contraer menu">
            <X size={16} />
          </button>
        </div>

        <nav className="nav-list">
          {NAVIGATION_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                className={`nav-item ${activeView === item.id ? 'is-active' : ''}`}
                key={item.id}
                type="button"
                aria-current={activeView === item.id ? 'page' : undefined}
                onClick={() => onNavigate(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {item.badge && <strong className="nav-item__badge">{item.badge}</strong>}
              </button>
            );
          })}
        </nav>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div>
            <h1>{activeItem.title}</h1>
            <p>{activeView === 'seguimiento' ? `${expediente.reportName} - Ciclo ${expediente.cycle}` : activeItem.subtitle}</p>
          </div>
          <div className="topbar__actions">
            <span className="status-pill">Observado - Accion requerida</span>
            <span className="avatar" aria-label="Perfil de usuario">AL</span>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
