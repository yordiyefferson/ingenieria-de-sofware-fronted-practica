import React, { useState } from 'react';
import './DashboardPages.css';

export function ConfiguracionPage({ onToast }) {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    deadlineAlerts: true,
    darkMode: false,
    language: 'es',
  });

  const updateSetting = (key, value) => {
    setSettings((currentSettings) => ({ ...currentSettings, [key]: value }));
  };

  const handleSave = (event) => {
    event.preventDefault();
    onToast({
      type: 'success',
      title: 'Configuracion guardada',
      message: 'Tus preferencias fueron actualizadas correctamente para esta sesion.',
    });
  };

  return (
    <section className="dashboard-page">
      <form className="dashboard-panel settings-form" onSubmit={handleSave}>
        <div className="dashboard-panel__header">
          <div>
            <h2>Preferencias</h2>
            <p>Configura como quieres recibir avisos del sistema academico.</p>
          </div>
        </div>

        <div className="setting-row">
          <div>
            <strong>Notificaciones por correo</strong>
            <span>Recibir avisos institucionales en el correo academico.</span>
          </div>
          <label className="switch" aria-label="Activar notificaciones por correo">
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={(event) => updateSetting('emailNotifications', event.target.checked)}
            />
            <span />
          </label>
        </div>

        <div className="setting-row">
          <div>
            <strong>Alertas de vencimiento</strong>
            <span>Mostrar recordatorios cuando un expediente este proximo a vencer.</span>
          </div>
          <label className="switch" aria-label="Activar alertas de vencimiento">
            <input
              type="checkbox"
              checked={settings.deadlineAlerts}
              onChange={(event) => updateSetting('deadlineAlerts', event.target.checked)}
            />
            <span />
          </label>
        </div>

        <div className="setting-row">
          <div>
            <strong>Modo oscuro</strong>
            <span>Preferencia visual simulada para futuras pantallas.</span>
          </div>
          <label className="switch" aria-label="Activar modo oscuro">
            <input
              type="checkbox"
              checked={settings.darkMode}
              onChange={(event) => updateSetting('darkMode', event.target.checked)}
            />
            <span />
          </label>
        </div>

        <div className="select-field">
          <label htmlFor="language">Idioma de interfaz</label>
          <select id="language" value={settings.language} onChange={(event) => updateSetting('language', event.target.value)}>
            <option value="es">Espanol</option>
            <option value="en">Ingles</option>
          </select>
        </div>

        <button className="button button--primary" type="submit">
          Guardar configuracion
        </button>
      </form>
    </section>
  );
}
