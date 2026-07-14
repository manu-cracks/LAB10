import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '10s', target: 5 },   // Inicio normal con carga mínima
    { duration: '5s', target: 100 },  // PICO SÚBITO: de 5 a 100 usuarios en 5 segundos
    { duration: '10s', target: 100 }, // Mantener el pico extremo por 10 segundos
    { duration: '5s', target: 5 },    // Caída veloz de usuarios
    { duration: '10s', target: 0 },   // Recuperación y vuelta al reposo
  ],
  thresholds: {
    'http_req_duration': ['p(95)<2000'], // CORREGIDO: Sintaxis oficial usando p(95)
    'http_req_failed': ['rate<0.15'],    // Toleramos hasta un 15% de fallos bajo impacto súbito
  },
};

export default function () {
  // Petición al recurso de reservas del Lab 06 (Restful-Booker)
  const res = http.get('https://restful-booker.herokuapp.com/booking');
  check(res, {
    'status 200': (r) => r.status === 200,
    'body tiene datos': (r) => Array.isArray(JSON.parse(r.body)),
  });

  sleep(0.5); // Pausa corta simulando usuarios impacientes
}