import React from 'react';
import { Download, FileText, MessageSquare, Upload } from 'lucide-react';
import './ObservationsPanel.css';

export function ObservationsPanel({ expediente, onOpenCorrection }) {
  const handleDownload = () => {
    const content = [
      'Observaciones del expediente',
      '',
      ...expediente.observations.map((observation, index) => `${index + 1}. ${observation.title}: ${observation.detail}`),
      '',
      `Comentario: ${expediente.reviewerComment}`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `observaciones-${expediente.id}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="observations-card" aria-labelledby="observations-title">
      <header className="card-header">
        <div className="card-header__icon">
          <FileText size={18} />
        </div>
        <div>
          <h2 id="observations-title">Detalle de Observaciones</h2>
          <p>Revisado por la Comision de Grados y Titulos</p>
        </div>
        <span className="observation-count">{expediente.observations.length} observaciones</span>
      </header>

      <div className="observation-list">
        {expediente.observations.map((observation, index) => (
          <details className="observation-item" key={observation.id}>
            <summary>
              <span>{index + 1}</span>
              <strong>{observation.title}</strong>
            </summary>
            <p>{observation.detail}</p>
          </details>
        ))}
      </div>

      <article className="reviewer-comment">
        <div>
          <MessageSquare size={16} />
          <strong>Comentario del revisor</strong>
        </div>
        <p>"{expediente.reviewerComment}"</p>
        <span>- {expediente.reviewer} - {expediente.reviewerArea}</span>
      </article>

      <footer className="observations-actions">
        <button className="button button--outline" type="button" onClick={handleDownload}>
          <Download size={16} />
          Descargar observaciones
        </button>
        <button className="button button--primary" type="button" onClick={onOpenCorrection}>
          <Upload size={16} />
          Subir correccion
        </button>
        <p>Formatos aceptados: PDF - Max. 10 MB</p>
      </footer>
    </section>
  );
}
