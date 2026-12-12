// Valida únicamente la dirección pública del servicio, no las credenciales.
const raw = typeof window.SEN_API_BASE === 'string' ? window.SEN_API_BASE.trim() : '';
let origin = '';
try {
  const url = new URL(raw);
  if (url.protocol === 'https:' && !url.username && !url.password && !url.search && !url.hash && url.pathname === '/') origin = url.origin;
} catch {}
if (origin) {
  window.SEN_API_BASE = origin;
  await import("./assets/index-CAE0BTK0.js");
} else {
  const main = document.createElement('main');
  main.className = 'loading';
  const title = document.createElement('h1');
  title.textContent = 'LLM-SEN · Preparación del acceso';
  const text = document.createElement('p');
  text.textContent = 'La coordinación está preparando el acceso a la plataforma. Los participantes podrán entrar cuando termine la configuración.';
  const detail = document.createElement('p');
  detail.textContent = 'Coordinación: completa la dirección HTTPS del servicio en config.js siguiendo README.md.';
  main.append(title, text, detail);
  document.getElementById('root').append(main);
}
