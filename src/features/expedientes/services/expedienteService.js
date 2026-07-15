import { EXPEDIENTE_STATUS } from '../../../constants/expedienteStatus.js';

export function updateApplicationStatus(expediente, correctionData) {
  return {
    ...expediente,
    status: EXPEDIENTE_STATUS.EN_COMISION,
    submittedCorrection: {
      ...correctionData,
      submittedAt: new Date().toISOString(),
    },
    steps: expediente.steps.map((step) => {
      if (step.key === EXPEDIENTE_STATUS.OBSERVADO) {
        return {
          ...step,
          label: 'Subsanado',
          supportingLabel: 'En revision',
          state: 'completed',
        };
      }

      if (step.key === EXPEDIENTE_STATUS.SUSTENTACION) {
        return {
          ...step,
          state: 'pending',
        };
      }

      return step;
    }),
  };
}
