---

# ⚡ Laboratorio 10 - Pruebas de Rendimiento y Carga con k6
## Simulación de Concurrencia y Resistencia de APIs en la Nube

Este módulo complementa el ecosistema de aseguramiento de la calidad mediante la ejecución de **Pruebas de Rendimiento, Carga y Estrés** utilizando **Grafana k6**. El objetivo es validar la estabilidad, velocidad de respuesta y límites operativos de nuestras arquitecturas de servicios ante escenarios de alta concurrencia.

### 📂 Guía de Ejecución e Informe Detallado
> 🚀 **Acceso a Evidencias e Informe Completo:** El análisis cuantitativo detallado, la guía paso a paso de instalación sobre Fedora, las capturas de pantalla de la terminal y las recomendaciones de infraestructura se encuentran consolidados en el siguiente enlace:
>
> 📁 **[Haz clic aquí para abrir el Informe Técnico de Rendimiento k6 (Manuel Ore)](https://docs.google.com/document/d/1OCd3zG2lp3n8dOy9oefz5A3QaFDtgch8BpUSnBvp_Oo/edit?usp=sharing)**

### 🔍 Resumen de los Escenarios Evaluados

A diferencia de las pruebas funcionales tradicionales, en este laboratorio evaluamos el comportamiento del sistema simulando múltiples usuarios concurrentes bajo tres perfiles de carga críticos:

1. **Load Test (Prueba de Carga Estándar):**
   * **Objetivo:** Verificar que el sistema opera de manera óptima bajo condiciones normales de tráfico.
   * **Simulación:** 10 usuarios virtuales (VUs) concurrentes durante 30 segundos sobre el endpoint `GET /api/airports` de Airport Gap.
   * **Hallazgo clave:** Identificación de políticas de seguridad activas de *Rate Limiting* (`HTTP 429 Too Many Requests`) al saturar el canal público.

2. **Stress Test (Prueba de Estrés Incremental):**
   * **Objetivo:** Hallar el punto de ruptura o degradación del servidor bajo presión extrema.
   * **Simulación:** Escalado gradual de 0 a 50 usuarios virtuales en fases (*stages*) continuas sobre la API de Airport Gap.

3. **Spike Test (Prueba de Pico Súbito):**
   * **Objetivo:** Evaluar la resiliencia y el autoescalado ante incrementos masivos e instantáneos de tráfico.
   * **Simulación:** Inyección abrupta de 0 a 100 usuarios virtuales en solo 5 segundos sobre el endpoint de reservas de Restful-Booker.

---

### 🛠️ Comandos Rápidos de Ejecución (Local)

Si tienes **k6** instalado en tu sistema, puedes reproducir las pruebas locales ejecutando:

```bash
# Ejecutar y exportar la Prueba de Carga
k6 run --out json=docs/lab10/resultado-load.json --out csv=docs/lab10/resultado-load.csv tests/performance/load-test.js

# Ejecutar y exportar la Prueba de Estrés
k6 run --out json=docs/lab10/resultado-stress.json --out csv=docs/lab10/resultado-stress.csv tests/performance/stress-test.js

# Ejecutar y exportar la Prueba de Pico Súbito
k6 run --out json=docs/lab10/resultado-spike.json --out csv=docs/lab10/resultado-spike.csv tests/performance/spike-test.js