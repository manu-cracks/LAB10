import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 10,             // 10 usuarios virtuales simultáneos
  duration: '30s',     // durante 30 segundos
  thresholds: {
    'http_req_duration': ['p(95)<1000'], // CORREGIDO: Sintaxis oficial de k6 para percentiles
    'http_req_failed': ['rate<0.05'],   // tasa de fallos menor al 5%
  },
};

export default function () {
  // Petición 1: Listar aeropuertos
  const res1 = http.get('https://airportgap.com/api/airports');
  check(res1, {
    'status 200 - Listar': (r) => r.status === 200,
    'tiempo aceptable Listar (<1000ms)': (r) => r.timings.duration < 1000,
  });

  sleep(1); 

  // Petición 2: Buscar aeropuerto JFK
  const res2 = http.get('https://airportgap.com/api/airports/JFK');
  check(res2, {
    'JFK status 200': (r) => r.status === 200,
    'JFK responde rápido (<1000ms)': (r) => r.timings.duration < 1000,
  });

  sleep(1);
}