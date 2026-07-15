# UniTrack - Seguimiento de Expediente

Frontend academico construido con React y Vite para simular el seguimiento de un expediente observado de practicas preprofesionales.

## Objetivo

Reproducir una pantalla tipo Figma con alta fidelidad visual, comportamiento interactivo y estructura modular para una demostracion academica.

## Tecnologias

- React
- Vite
- JavaScript moderno
- CSS organizado por componentes
- Lucide React para iconos
- Datos simulados locales

## Instalacion y ejecucion

```bash
npm install
npm run dev
```

En Windows PowerShell, si `npm` esta bloqueado por politicas de ejecucion, usa:

```bash
npm.cmd install
npm.cmd run dev
```

## Estructura principal

- `src/components`: componentes reutilizables de layout, feedback y UI comun.
- `src/features/expedientes`: componentes, servicios y validaciones del expediente.
- `src/features/trazabilidad`: stepper del progreso academico.
- `src/data`: datos simulados del estudiante y expediente.
- `src/constants`: estados constantes del proceso.
- `src/utils`: utilidades compartidas de formato.
- `src/pages`: composicion de pantallas.
- `src/styles`: estilos globales.

## Funcionalidades implementadas

- Layout profesional con barra lateral, cabecera y estado activo.
- Navegacion funcional entre Inicio, Seguimiento, Notificaciones, Mi Perfil y Configuracion.
- Panel de inicio con metricas, checklist y acceso directo al expediente.
- Centro de notificaciones con alertas simuladas y jerarquia visual.
- Perfil academico del estudiante con datos personales simulados.
- Configuracion interactiva con switches, selector de idioma y guardado simulado.
- Tarjetas de informacion del estudiante, codigo, programa y expediente.
- Stepper con estados completados, actual y pendiente.
- Alerta prominente para expediente observado.
- Calculo simulado de dias habiles transcurridos y disponibles.
- Detalle expandible de observaciones.
- Descarga simulada de observaciones en archivo de texto.
- Modal para subir correccion.
- Estado de carga al enviar subsanacion.
- Toast de exito o advertencia.
- Panel resumen, ayuda y siguiente etapa.
- Diseno responsive para escritorio, tablet y movil.

## Simulacion de datos

Los datos viven en `src/data/expediente.js`. La aplicacion simula un expediente observado de Ana Lucia Paredes Torres, con dos observaciones, fechas academicas, revisor y ciclo.

La regla de plazo se calcula en `src/features/expedientes/services/deadlineService.js`. Para que la demo sea estable se usa una fecha simulada interna, lo que permite mostrar 2 dias habiles transcurridos, 3 dias disponibles y vencimiento el 29 ene 2025 sin depender del dia real de ejecucion.

## Validaciones

El formulario de subsanacion valida:

- Resumen obligatorio.
- Longitud minima de 20 caracteres.
- Archivo obligatorio.
- Solo formato PDF.
- Peso maximo de 10 MB.
- Confirmacion obligatoria de revision de observaciones.

Las validaciones estan separadas en `src/features/expedientes/validations/correctionValidation.js`.

## Arquitectura aplicada

La interfaz se separo por responsabilidades: componentes visuales, datos, constantes, servicios de negocio simulado, utilidades y validaciones. Esto evita concentrar toda la aplicacion en un solo archivo y facilita explicar el proyecto durante una exposicion.
