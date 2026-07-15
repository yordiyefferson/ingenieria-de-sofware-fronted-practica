import React from 'react';
import { useMemo, useState } from 'react';
import { AppShell } from './components/layout/AppShell.jsx';
import { Toast } from './components/feedback/Toast.jsx';
import { CorrectionModal } from './features/expedientes/components/CorrectionModal.jsx';
import { ConfiguracionPage } from './pages/ConfiguracionPage.jsx';
import { ExpedientePage } from './pages/ExpedientePage.jsx';
import { InicioPage } from './pages/InicioPage.jsx';
import { NotificacionesPage } from './pages/NotificacionesPage.jsx';
import { PerfilPage } from './pages/PerfilPage.jsx';
import { expedienteInicial } from './data/expediente.js';
import { calculateBusinessDeadline } from './features/expedientes/services/deadlineService.js';
import { updateApplicationStatus } from './features/expedientes/services/expedienteService.js';

function App() {
  const [expediente, setExpediente] = useState(expedienteInicial);
  const [activeView, setActiveView] = useState('seguimiento');
  const [isCorrectionModalOpen, setIsCorrectionModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const deadline = useMemo(
    () => calculateBusinessDeadline(expediente.correctionStartDate, expediente.maxCorrectionBusinessDays),
    [expediente.correctionStartDate, expediente.maxCorrectionBusinessDays],
  );

  const handleSubmitCorrection = (formData) => {
    setExpediente((currentExpediente) => updateApplicationStatus(currentExpediente, formData));
    setToast({
      type: 'success',
      title: 'Correccion enviada',
      message: 'Tu subsanacion fue registrada y el expediente volvio a revision de comision.',
    });
    setIsCorrectionModalOpen(false);
  };

  const handleBlockedAction = () => {
    setToast({
      type: 'warning',
      title: 'Accion bloqueada',
      message: 'El plazo de subsanacion vencio. Debes comunicarte con la coordinacion academica.',
    });
  };

  const renderActivePage = () => {
    if (activeView === 'inicio') {
      return <InicioPage expediente={expediente} deadline={deadline} onGoToTracking={() => setActiveView('seguimiento')} />;
    }

    if (activeView === 'notificaciones') {
      return <NotificacionesPage expediente={expediente} deadline={deadline} onGoToTracking={() => setActiveView('seguimiento')} />;
    }

    if (activeView === 'perfil') {
      return <PerfilPage expediente={expediente} />;
    }

    if (activeView === 'configuracion') {
      return <ConfiguracionPage onToast={setToast} />;
    }

    return (
      <ExpedientePage
        expediente={expediente}
        deadline={deadline}
        onOpenCorrection={() => {
          if (deadline.isExpired) {
            handleBlockedAction();
            return;
          }
          setIsCorrectionModalOpen(true);
        }}
      />
    );
  };

  return (
    <AppShell expediente={expediente} activeView={activeView} onNavigate={setActiveView}>
      {renderActivePage()}

      <CorrectionModal
        expediente={expediente}
        deadline={deadline}
        isOpen={isCorrectionModalOpen}
        onClose={() => setIsCorrectionModalOpen(false)}
        onSubmit={handleSubmitCorrection}
      />

      {toast && <Toast toast={toast} onClose={() => setToast(null)} />}
    </AppShell>
  );
}

export default App;
