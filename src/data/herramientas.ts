export type EstadoHerramienta = 'disponible' | 'en-desarrollo' | 'planificada';

export interface Herramienta {
  id: string;
  nombre: string;
  categoria: string;
  descripcion: string;
  estado: EstadoHerramienta;
  url?: string;
  externa?: boolean;
  tecnologias: string[];
}

/**
 * Catálogo de utilidades prácticas.
 * Para publicar una nueva herramienta, agrega un objeto a este arreglo
 * o cambia su estado a 'disponible' indicando la propiedad `url`.
 */
export const HERRAMIENTAS: Herramienta[] = [
  {
    id: 'calculadora-ups',
    nombre: 'Estimador de Autonomía y Carga UPS',
    categoria: 'Protección Energética',
    descripcion:
      'Cálculo rápido de consumo en VA/Watts, factor de potencia y tiempo estimado de respaldo para dimensionar baterías y UPS en racks críticos.',
    estado: 'en-desarrollo',
    tecnologias: ['Web Estática', 'Cálculo Local'],
  },
  {
    id: 'checklist-cambios-itil',
    nombre: 'Lista de Verificación de Cambios (ITIL 4)',
    categoria: 'Gobierno de TI',
    descripcion:
      'Plantilla interactiva para planificar ventanas de mantenimiento, planes de reversa (rollback) y comunicación previa en cambios de infraestructura.',
    estado: 'planificada',
    tecnologias: ['ITIL 4', 'Exportable a Markdown'],
  },
  {
    id: 'calculadora-voip',
    nombre: 'Dimensionador de Ancho de Banda VoIP',
    categoria: 'Telecomunicaciones',
    descripcion:
      'Estimación de consumo de enlace según cantidad de llamadas concurrentes, códec (G.711, G.729, Opus) y sobrecarga de encabezados IP/Ethernet.',
    estado: 'planificada',
    tecnologias: ['Telefonía IP', 'Redes WAN'],
  },
];
