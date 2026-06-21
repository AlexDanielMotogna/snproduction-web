# Plataforma Web de Vídeo y Fotografía  Plan del Proyecto

> Documento de planificación para la web de la empresa de producción audiovisual
> (vídeo, fotografía y social media / reels para Instagram).
>
> **Fecha:** 19/06/2026 · **Estado:** Propuesta para aprobación del cliente

---

## 1. Objetivo

Crear una web donde la empresa pueda **subir y organizar grandes cantidades de vídeos y fotos** (incluyendo archivos pesados) y mostrarlos al público en un **portfolio elegante en estilo "carbón oscuro"**, con un **panel de administración** sencillo y un **coste de mantenimiento mínimo**.

### Requisitos confirmados

| Requisito | Decisión |
|-----------|----------|
| Audiencia | **Pública**  clientes y visitantes ven las galerías |
| Volumen primer año | **Pequeño** (~100–500 GB) |
| Reproducción de vídeo | **Streaming adaptativo** (tipo YouTube, sin esperas) |
| Prioridad de coste | **Mínimo coste mensual** |
| Diseño | Carbón oscuro / dark, moderno y "chulo" |
| Organización | Secciones (Sport, Party, …) y subsecciones (Rhinos, FC Bruck, …) |
| Gestión de contenido | Panel de admin: subir, organizar y borrar sin tocar código |

---

## 2. Principio fundamental: separar el "peso" del resto

El error más caro en una web de vídeo es guardar los archivos pesados en el servidor o en la base de datos. La solución correcta y la que **minimiza coste y mantenimiento** es separar cada responsabilidad:

- Los **archivos pesados** viven en almacenamiento de objetos especializado.
- La **base de datos** solo guarda información ligera (títulos, categorías, qué archivo pertenece a qué evento).
- El **servidor nunca procesa los bytes pesados**: el navegador del admin sube directamente al almacenamiento.

Esto evita timeouts, evita pagar cómputo por subir, y permite subir vídeos de varios GB sin problemas.

---

## 3. Arquitectura técnica

| Capa | Servicio | Función |
|------|----------|---------|
| Web + Panel admin | **Next.js** sobre **Cloudflare Pages** | Interfaz pública + panel de gestión |
| Fotos / archivos pesados | **Cloudflare R2** | Almacenamiento de objetos, **sin coste de salida (egress)** |
| Vídeo en streaming | **Cloudflare Stream** | Convierte vídeos pesados a streaming adaptativo (HLS) con reproductor incluido |
| Base de datos + Login | **Supabase** (Postgres) | Metadatos, usuarios admin y permisos |
| Optimización de imágenes | **Cloudflare Images** / resize | Miniaturas ligeras para carga rápida de galerías |

### ¿Por qué Cloudflare?

Para una web **pública** de vídeo, el gasto que más crece es el **egress** (tráfico de salida cuando la gente ve el contenido). Cloudflare R2 **no cobra egress**, y Stream tiene un precio plano por minuto. Así, aunque la web reciba muchas visitas, el coste se mantiene previsible.

### Flujo de subida (lo más importante para "subir todo lo que necesite")

```
1. El admin selecciona archivos en el panel.
2. La web pide al servidor una "URL firmada" de subida (presigned URL).
3. El navegador sube el archivo DIRECTAMENTE a R2 (fotos) o Stream (vídeos).
4. Cloudflare Stream transcodifica el vídeo automáticamente a streaming adaptativo.
5. La web guarda solo los metadatos (título, categoría, referencia al archivo) en Supabase.
```

Resultado: subida de archivos pesados, en paralelo, con barra de progreso, sin coste de servidor.

---

## 4. Estructura de contenido (modelo de datos)

```
Categoría        →  Sport, Party, Boda, Corporativo, …
 └─ Subcategoría →  Rhinos, FC Bruck, …   (las crea el cliente desde el panel)
     └─ MediaItem (foto o vídeo)
          · tipo: photo | video
          · referencia: storage_key (R2) o stream_uid (Stream)
          · título, fecha, evento
          · orden, marcar como portada
```

**Todo es dinámico:** el cliente crea, renombra, reordena y borra secciones y subsecciones desde el panel, sin necesidad de un programador.

---

## 5. Funcionalidades

### Web pública
- Página de inicio con secciones destacadas y diseño carbón oscuro.
- Navegación por Categorías → Subcategorías.
- Galería de fotos con vista ampliada (lightbox) y carga progresiva (lazy-loading).
- Reproductor de vídeo en streaming adaptativo (fluido en móvil y escritorio).
- Optimización para compartir en redes (Open Graph): al pegar un enlace en Instagram/WhatsApp se ve una previsualización atractiva.
- SEO básico para aparecer en buscadores.

### Panel de administración
- Login seguro para el equipo.
- Crear / editar / borrar Categorías y Subcategorías.
- Subida múltiple de fotos y vídeos con barra de progreso.
- Organizar contenido: reordenar, elegir portada, editar títulos.
- Borrar contenido (se elimina también del almacenamiento).

---

## 6. Estimación de costes (primer año, ~100–500 GB)

| Concepto | Coste/mes |
|----------|-----------|
| Cloudflare Pages (hosting web) | **0 €** |
| Cloudflare R2  ~500 GB de fotos | ~7 € |
| Cloudflare Stream  almacenamiento (~50 h de vídeo) | ~14 € |
| Cloudflare Stream  entrega (tráfico moderado) | ~3–10 € |
| Supabase (plan gratuito al inicio) | 0 € (Pro ~23 € si crece) |
| **Total estimado al arrancar** | **≈ 25–35 €/mes** |

**Aparte:** dominio (~10 €/año).

> Nota: el coste de entrega de vídeo (Stream) sube con el número de visualizaciones, pero de forma previsible y lineal. No hay sorpresas de egress gracias a R2.

### Cómo escala
- Si el volumen crece a varios TB, solo aumenta el coste de almacenamiento (lineal y barato en R2).
- Si las visitas crecen mucho, se puede activar el plan Pro de Supabase y ajustar Stream; sigue sin haber cargos sorpresa.

---

## 7. Plan de construcción por fases

| Fase | Contenido | Resultado |
|------|-----------|-----------|
| **0  Setup** | Cuentas Cloudflare + Supabase, dominio, esqueleto Next.js con diseño carbón oscuro | Proyecto base funcionando |
| **1  Estructura** | Modelo de datos + admin de Categorías/Subcategorías | El cliente puede crear secciones |
| **2  Subidas** | Subida directa a R2 (fotos) y Stream (vídeos), múltiple y con progreso | El cliente puede subir contenido |
| **3  Galería pública** | Navegación, grid de fotos, lightbox, reproductor de vídeo | La web es visitable |
| **4  Pulido** | SEO, Open Graph, portadas, orden manual, responsive, accesibilidad | Lista para producción |

---

## 8. Lo que necesitamos del cliente

1. **Cuenta de Cloudflare** (para Pages, R2 y Stream)  o autorización para crearla.
2. **Cuenta de Supabase**  o autorización para crearla.
3. **Dominio** deseado (ej. `sn-production.at`) y acceso para configurar DNS.
4. **Identidad visual:** logotipo, colores de acento sobre el fondo oscuro, tipografía si la hay.
5. **Contenido inicial** de ejemplo (algunas fotos/vídeos) para montar y probar las galerías.
6. **Lista de secciones iniciales** (Sport, Party, …) y subsecciones conocidas.

---

## 9. Riesgos y consideraciones

- **Costes de entrega de vídeo:** crecen con las visualizaciones. Mitigación: precio plano y previsible de Stream; sin egress en R2.
- **Derechos de imagen:** asegurar consentimiento para publicar fotos/vídeos de personas (eventos deportivos, fiestas).
- **Copias de seguridad:** R2 es duradero, pero conviene mantener copia maestra de los originales en el almacenamiento local del cliente.
- **Crecimiento del archivo histórico:** si en años se acumulan muchos TB, considerar políticas de archivado para el contenido antiguo.

---

## 10. Próximos pasos

1. Aprobación de este plan por parte del cliente.
2. Creación de cuentas (Cloudflare, Supabase) y compra/configuración del dominio.
3. Inicio de **Fase 0**: scaffold del proyecto con el diseño carbón oscuro.
