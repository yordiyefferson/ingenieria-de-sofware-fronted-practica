import { Bell, FileClock, Home, Settings, UserRound } from 'lucide-react';

export const NAVIGATION_ITEMS = [
  {
    id: 'inicio',
    label: 'Inicio',
    icon: Home,
    title: 'Panel de Inicio',
    subtitle: 'Resumen general del estado academico',
  },
  {
    id: 'seguimiento',
    label: 'Seguimiento',
    icon: FileClock,
    title: 'Seguimiento de Expediente',
    subtitle: 'Informe de Practicas Preprofesionales - Ciclo 2024-II',
  },
  {
    id: 'notificaciones',
    label: 'Notificaciones',
    icon: Bell,
    badge: 2,
    title: 'Notificaciones',
    subtitle: 'Alertas academicas y avisos recientes',
  },
  {
    id: 'perfil',
    label: 'Mi Perfil',
    icon: UserRound,
    title: 'Mi Perfil',
    subtitle: 'Informacion personal y academica del estudiante',
  },
  {
    id: 'configuracion',
    label: 'Configuracion',
    icon: Settings,
    title: 'Configuracion',
    subtitle: 'Preferencias de cuenta y notificaciones',
  },
];
