const API = 'https://jsonplaceholder.typicode.com/users';
const especialidades = ['Fuerza', 'Funcional', 'Cardio', 'Movilidad', 'Hipertrofia'];

const boton = document.querySelector('#cargar');
const estado = document.querySelector('#estado');
const tarjetas = document.querySelector('#tarjetas');

// textContent evita inyectar HTML proveniente de la API
const crear = (etiqueta, texto) => {
  const elemento = document.createElement(etiqueta);
  elemento.textContent = texto;
  return elemento;
};

const crearTarjeta = ({ name, email }, indice) => {
  const tarjeta = document.createElement('article');
  tarjeta.className = 'tarjeta';
  const correo = crear('a', email);
  correo.href = `mailto:${email}`;
  const contacto = document.createElement('p');
  contacto.append(correo);
  tarjeta.append(
    crear('h3', name),
    crear('p', `Especialidad: ${especialidades[indice % especialidades.length]}`),
    contacto
  );
  return tarjeta;
};

boton.addEventListener('click', async () => {
  boton.disabled = true;
  estado.textContent = 'Cargando entrenadores…';
  try {
    const respuesta = await fetch(API);
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    const usuarios = await respuesta.json();
    tarjetas.replaceChildren(...usuarios.slice(0, 6).map(crearTarjeta));
    estado.textContent = `Se cargaron ${tarjetas.children.length} entrenadores.`;
  } catch (error) {
    console.error(error);
    estado.textContent = 'No se pudo cargar la lista. Revisa tu conexión y vuelve a pulsar el botón.';
  } finally {
    boton.disabled = false;
  }
});

const formulario = document.querySelector('#formulario');
// submit solo se dispara si la validación nativa fue correcta
formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const nombre = new FormData(formulario).get('nombre');
  document.querySelector('#confirmacion').textContent =
    `Gracias, ${nombre}. Tu inscripción de prueba está completa (no se envió a ningún servidor).`;
  formulario.reset();
});
