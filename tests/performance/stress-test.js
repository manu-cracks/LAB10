import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 5 },  // FASE 1: Subida inicial controlada (Warm-up)
    { duration: '30s', target: 20 }, // FASE 2: Incremento a carga media
    { duration: '60s', target: 20 }, // FASE 3: Sostenido de carga media por 1 minuto
    { duration: '30s', target: 50 }, // FASE 4: Zona de estrés máximo (50 usuarios)
    { duration: '30s', target: 0 },  // FASE 5: Rampa de bajada y recuperación
  ],
  thresholds: {
    'http_req_duration': ['p(95)<1500'], // CORREGIDO: Sintaxis oficial usando p(95)
    'http_req_failed': ['rate<0.10'],   // Toleramos hasta un 10% de errores bajo presión
  },
};

export default function () {
  const res = http.get('https://airportgap.com/api/airports');
  check(res, {
    'status 200': (r) => r.status === 200,
    'responde en menos de 1500ms': (r) => r.timings.duration < 1500,
  });

  sleep(1);
}