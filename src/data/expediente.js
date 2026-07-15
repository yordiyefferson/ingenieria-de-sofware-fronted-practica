import { EXPEDIENTE_STATUS } from '../constants/expedienteStatus.js';

export const expedienteInicial = {
  id: 'EXP-2025-0342',
  student: 'Ana Lucia Paredes Torres',
  code: '2021-0342-B',
  program: 'Ing. de Sistemas e Informatica',
  reportName: 'Informe de Practicas Preprofesionales',
  cycle: '2024-II',
  deliveryDate: '2025-01-15',
  commissionDate: '2025-01-18',
  correctionStartDate: '2025-01-22',
  status: EXPEDIENTE_STATUS.OBSERVADO,
  maxCorrectionBusinessDays: 5,
  reviewer: 'Mg. Roberto Flores Vega',
  reviewerArea: 'Comision de Grados y Titulos',
  observations: [
    {
      id: 1,
      title: 'Formato de caratula incorrecto',
      detail: 'La caratula debe respetar la plantilla institucional vigente.',
    },
    {
      id: 2,
      title: 'Referencias bibliograficas incompletas',
      detail: 'Completa autores, editorial, anio y enlaces de consulta.',
    },
  ],
  reviewerComment:
    'El informe presenta una estructura adecuada y un desarrollo coherente. Solo se requiere corregir el formato de caratula y completar las referencias faltantes. Una vez subsanadas, el expediente procedera a aprobacion sin observaciones adicionales.',
  steps: [
    {
      key: EXPEDIENTE_STATUS.ENTREGADO,
      label: 'Entregado',
      date: '2025-01-15',
      state: 'completed',
    },
    {
      key: EXPEDIENTE_STATUS.EN_COMISION,
      label: 'En Comision',
      date: '2025-01-18',
      state: 'completed',
    },
    {
      key: EXPEDIENTE_STATUS.OBSERVADO,
      label: 'Observado',
      supportingLabel: '/ Aprobado',
      date: null,
      state: 'current',
    },
    {
      key: EXPEDIENTE_STATUS.SUSTENTACION,
      label: 'Sustentacion',
      supportingLabel: 'Pendiente',
      date: null,
      state: 'pending',
    },
  ],
};
