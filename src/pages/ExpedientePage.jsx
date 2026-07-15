import React from 'react';
import { BookOpen, ClipboardList, FileText, IdCard } from 'lucide-react';
import { InfoCard } from '../components/common/InfoCard.jsx';
import { DeadlineAlert } from '../features/expedientes/components/DeadlineAlert.jsx';
import { ObservationsPanel } from '../features/expedientes/components/ObservationsPanel.jsx';
import { SummaryPanel } from '../features/expedientes/components/SummaryPanel.jsx';
import { TimelineStepper } from '../features/trazabilidad/components/TimelineStepper.jsx';
import './ExpedientePage.css';

export function ExpedientePage({ expediente, deadline, onOpenCorrection }) {
  return (
    <div className="expediente-page">
      <section className="identity-grid" aria-label="Informacion del expediente">
        <InfoCard icon={IdCard} label="Estudiante" value={expediente.student} />
        <InfoCard icon={ClipboardList} label="Codigo" value={expediente.code} />
        <InfoCard icon={BookOpen} label="Programa" value={expediente.program} />
        <InfoCard icon={FileText} label="N. Expediente" value={expediente.id} />
      </section>

      <TimelineStepper steps={expediente.steps} />

      <DeadlineAlert deadline={deadline} />

      <section className="content-grid">
        <ObservationsPanel expediente={expediente} onOpenCorrection={onOpenCorrection} />
        <SummaryPanel expediente={expediente} deadline={deadline} />
      </section>
    </div>
  );
}
