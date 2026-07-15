import React from 'react';
import { useState } from 'react';
import { Loader2, Send } from 'lucide-react';
import { Modal } from '../../../components/common/Modal.jsx';
import { validateCorrectionForm } from '../validations/correctionValidation.js';
import './CorrectionModal.css';

const initialForm = {
  summary: '',
  file: null,
  acceptDeclaration: false,
};

export function CorrectionModal({ expediente, deadline, isOpen, onClose, onSubmit }) {
  const [values, setValues] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (fieldName, value) => {
    setValues((currentValues) => ({ ...currentValues, [fieldName]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [fieldName]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateCorrectionForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      onSubmit({
        summary: values.summary.trim(),
        fileName: values.file.name,
        expedienteId: expediente.id,
      });
      setValues(initialForm);
      setErrors({});
      setIsSubmitting(false);
    }, 1100);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={isSubmitting ? undefined : onClose}
      title="Subir correccion"
      description={`Tienes ${deadline.remainingBusinessDays} dias habiles disponibles para enviar la subsanacion.`}
    >
      <form className="correction-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="summary">Resumen de correcciones</label>
          <textarea
            id="summary"
            rows="5"
            value={values.summary}
            onChange={(event) => updateField('summary', event.target.value)}
            placeholder="Ejemplo: Se actualizo la caratula institucional y se completaron las referencias bibliograficas."
            aria-invalid={Boolean(errors.summary)}
            aria-describedby={errors.summary ? 'summary-error' : undefined}
          />
          {errors.summary && <span id="summary-error" className="field-error">{errors.summary}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="file">Informe corregido</label>
          <input
            id="file"
            type="file"
            accept="application/pdf,.pdf"
            onChange={(event) => updateField('file', event.target.files?.[0] ?? null)}
            aria-invalid={Boolean(errors.file)}
            aria-describedby={errors.file ? 'file-error' : undefined}
          />
          <small>Solo PDF. Tamano maximo: 10 MB.</small>
          {errors.file && <span id="file-error" className="field-error">{errors.file}</span>}
        </div>

        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={values.acceptDeclaration}
            onChange={(event) => updateField('acceptDeclaration', event.target.checked)}
          />
          <span>Confirmo que revise todas las observaciones indicadas por la comision.</span>
        </label>
        {errors.acceptDeclaration && <span className="field-error">{errors.acceptDeclaration}</span>}

        <footer className="modal-actions">
          <button className="button button--outline" type="button" onClick={onClose} disabled={isSubmitting}>
            Cancelar
          </button>
          <button className="button button--primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="spin" size={16} /> : <Send size={16} />}
            {isSubmitting ? 'Procesando...' : 'Enviar subsanacion'}
          </button>
        </footer>
      </form>
    </Modal>
  );
}
