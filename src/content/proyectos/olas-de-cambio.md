---
title: "Arquitectura web autoadministrable y de costo cero para Fundación Olas de Cambio"
date: "2026-12-13"
category: "Arquitectura Web y Cloud"
summary: "Migración desde un hosting compartido tradicional hacia una arquitectura estática en Astro, Cloudflare Pages y Pages CMS sobre GitHub."
stack: ["Astro", "Tailwind CSS", "Cloudflare Pages", "Pages CMS", "GitHub"]
---

## El problema

El sitio institucional de la Fundación Olas de Cambio (`olasdecambio.cl`) operaba sobre un alojamiento compartido tradicional con limitaciones severas de almacenamiento, tiempos de carga lentos en dispositivos móviles y dependencia técnica total para publicar nuevas actividades o actualizar galerías fotográficas.

## Evaluación de alternativas

Antes de migrar, se analizaron dos enfoques principales:

1. **Servidor virtual en nube pública (VPS):** Desplegar una instancia ligera en Linux con PocketBase y Caddy como proxy inverso. Si bien entregaba control total del backend, exigía mantenimiento periódico del sistema operativo, gestión manual de respaldos y exposición a cobros variables en la nube.
2. **Arquitectura estática desacoplada (JAMstack):** Separar la generación del sitio de la gestión de contenidos utilizando repositorios Git y una red de distribución global (CDN).

Se optó por la segunda alternativa para eliminar puntos únicos de falla, reducir el mantenimiento de servidores y asegurar predictibilidad financiera para la fundación.

## Solución implementada

* **Frontend en Astro y Tailwind CSS:** Desarrollo de un sitio estático ligero con diseño orientado a móviles, sección dedicada de actividades y visor de galerías optimizado para carga bajo demanda.
* **Despliegue y DNS en Cloudflare Pages:** Migración de los servidores de nombres en NIC Chile hacia Cloudflare, obteniendo distribución global en el borde (Edge CDN), certificados SSL automáticos y compilación continua desde GitHub.
* **Autogestión editorial con Pages CMS:** Configuración del esquema `.pages.yml` en el repositorio para habilitar un panel visual donde el equipo de la fundación publica noticias y sube imágenes sin tocar código ni requerir cuentas de GitHub.

## Resultados obtenidos

* **Mejora notable en velocidad de carga:** Entrega de archivos estáticos desde nodos cercanos en Chile con tiempos de respuesta muy inferiores al hosting anterior, incluso en galerías con múltiples fotografías.
* **Autonomía del equipo:** Los integrantes de la fundación gestionan sus propias publicaciones de forma independiente mediante invitaciones por correo electrónico.
* **Operación sin costos recurrentes de infraestructura:** Alojamiento, certificados y flujo de publicación operando dentro de planes gratuitos con respaldo versionado automático en GitHub.
