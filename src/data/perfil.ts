export interface Pilar {
  numero: string;
  titulo: string;
  descripcion: string;
  etiquetas: string[];
}

export const PERFIL = {
  nombre: 'Oscar Quintana Moya',
  titulo: 'Ingeniero en Informática',
  especialidad: 'Continuidad Operacional, Infraestructura y Arquitectura Práctica',
  resumen:
    'Más de 15 años asegurando la continuidad operativa en entornos críticos de salud pública, minería, educación y sector corporativo. Especializado en infraestructura de redes, telefonía IP, gestión de proveedores de telecomunicaciones, renovación de equipamiento sin interrupciones y gobierno de TI bajo marcos como ITIL 4, COBIT 2019 y PRINCE2. En este espacio documento decisiones de arquitectura, casos reales de resolución técnica y herramientas ligeras creadas para resolver necesidades concretas con costos acotados.',
  experiencia: '+15 años de experiencia',
  sectores: ['Salud Pública', 'Minería', 'Educación', 'Sector Corporativo'],
  marcos: ['ITIL 4', 'COBIT 2019', 'PRINCE2'],
  pilares: [
    {
      numero: '01',
      titulo: 'Continuidad y Soporte Crítico',
      descripcion:
        'Gestión de redes LAN/WAN, telefonía IP, enlaces de respaldo, protección energética y respuesta ante incidentes en operaciones que no pueden detenerse.',
      etiquetas: ['Redes LAN/WAN', 'Telefonía IP', 'Alta Disponibilidad'],
    },
    {
      numero: '02',
      titulo: 'Ciclo de Vida y Modernización',
      descripcion:
        'Planificación de recambio tecnológico, auditoría de controles generales de TI y extensión de vida útil de estaciones de trabajo mediante migración por clonación y actualización de hardware.',
      etiquetas: ['Recambio TI', 'Auditoría CGTI', 'Clonación y Migración'],
    },
    {
      numero: '03',
      titulo: 'Arquitectura Pragmática',
      descripcion:
        'Diseño de plataformas web y utilidades internas livianas, priorizando estabilidad, bajo mantenimiento y optimización presupuestaria.',
      etiquetas: ['JAMstack', 'Bajo Mantenimiento', 'Optimización de Costos'],
    },
  ] satisfies Pilar[],
};
