// Menú desplegable
const btnMenu = document.getElementById('btn-menu');
const menu = document.getElementById('menu');
if (btnMenu) btnMenu.addEventListener('click', () => menu.classList.toggle('abierto'));

// Tema claro y oscuro
const btnTema = document.getElementById('btn-tema');
if (localStorage.getItem('tema') === 'oscuro') document.body.classList.add('oscuro');
if (btnTema) {
  btnTema.addEventListener('click', () => {
    document.body.classList.toggle('oscuro');
    localStorage.setItem('tema', document.body.classList.contains('oscuro') ? 'oscuro' : 'claro');
  });
}

//Acordeon 
document.querySelectorAll('.acordeon-btn').forEach(btn => {
  btn.addEventListener('click', () => btn.nextElementSibling.classList.toggle('abierto'));
});

// 4. Slideshow
const diapositivas = document.querySelectorAll('.diapositiva');
const puntos = document.querySelectorAll('.punto');
let actual = 0;
function mostrar(n) {
  if (!diapositivas.length) return;
  actual = (n + diapositivas.length) % diapositivas.length;
  diapositivas.forEach((d, i) => d.classList.toggle('activa', i === actual));
  puntos.forEach((p, i) => p.classList.toggle('activo', i === actual));
}
if (diapositivas.length) {
  document.getElementById('anterior').addEventListener('click', () => mostrar(actual - 1));
  document.getElementById('siguiente').addEventListener('click', () => mostrar(actual + 1));
  puntos.forEach((p, i) => p.addEventListener('click', () => mostrar(i)));
  setInterval(() => mostrar(actual + 1), 5000);
  mostrar(0);
}

//validación de formulario
const form = document.getElementById('form-contacto');
if (form) {
  const campos = {
    nombre:  v => v.trim().length >= 3 || 'Escribe tu nombre (mínimo 3 letras).',
    correo:  v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Ingresa un correo válido.',
    asunto:  v => v.trim().length >= 4 || 'El asunto debe tener al menos 4 caracteres.',
    mensaje: v => v.trim().length >= 10 || 'El mensaje debe tener al menos 10 caracteres.'
  };
  function validar(id) {
    const input = document.getElementById(id);
    const resultado = campos[id](input.value);
    const ok = resultado === true;
    input.classList.toggle('error', !ok);
    document.getElementById('error-' + id).textContent = ok ? '' : resultado;
    return ok;
  }
  Object.keys(campos).forEach(id =>
    document.getElementById(id).addEventListener('input', () => validar(id)));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const todoOk = Object.keys(campos).map(validar).every(Boolean);
    if (todoOk) {
      document.getElementById('exito').style.display = 'block';
      form.reset();
    }
  });
}