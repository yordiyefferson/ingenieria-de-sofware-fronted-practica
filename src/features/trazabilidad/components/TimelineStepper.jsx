import React from 'react';
import { CheckCircle2, Clock3, TriangleAlert } from 'lucide-react';
import { formatShortDate } from '../../../utils/dateFormat.js';
import './TimelineStepper.css';

function StepIcon({ state }) {
  if (state === 'completed') {
    return <CheckCircle2 size={18} />;
  }

  if (state === 'current') {
    return <TriangleAlert size={19} />;
  }

  return <Clock3 size={18} />;
}

export function TimelineStepper({ steps }) {
  return (
    <section className="stepper-card" aria-labelledby="progress-title">
      <h2 id="progress-title">Progreso del Expediente</h2>
      <div className="stepper">
        {steps.map((step, index) => (
          <article className={`step step--${step.state}`} key={step.key}>
            <div className="step__line" aria-hidden="true" />
            <div className="step__icon">
              <StepIcon state={step.state} />
            </div>
            <strong>{step.label}</strong>
            <span>{step.date ? formatShortDate(step.date) : step.supportingLabel}</span>
            {index < steps.length - 1 && <div className="step__connector" aria-hidden="true" />}
          </article>
        ))}
      </div>
    </section>
  );
}
