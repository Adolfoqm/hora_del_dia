function actualizarHora() {
  const ahora = new Date();
  const hora = ahora.getHours();
  const minutos = ahora.getMinutes().toString().padStart(2, '0');
  const segundos = ahora.getSeconds().toString().padStart(2, '0');
  const textoHora = `${hora}:${minutos}:${segundos}`;
  document.getElementById('hora').textContent = `Hora actual: ${textoHora}`;

  const saludo = document.getElementById('saludo');
  const body = document.body;

  if (hora >= 6 && hora < 12) {
    saludo.textContent = '¡Buenos días!';
    body.className = 'morning';
  } else if (hora >= 12 && hora < 18) {
    saludo.textContent = '¡Buenas tardes!';
    body.className = 'afternoon';
  } else {
    saludo.textContent = '¡Buenas noches!';
    body.className = 'night';
  }
}

setInterval(actualizarHora, 1000);
actualizarHora();

document.getElementById('modoBtn').addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});
