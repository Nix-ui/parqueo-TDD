
const parqueoForm = document.querySelector('#parqueo-form');
const ticketsDiv = document.querySelector('#tickets-div');
const retirarForm = document.querySelector('#retirar-form');
const retirarView = document.querySelector('#retirar-view');

const espacioDeEstacionamientoInput = document.querySelector('#espacio-de-estacionamiento');
const vehiculoInput = document.querySelector('#vehiculo');
const diaIngreso = document.querySelector('#dia-ingreso');
const diaSalida = document.querySelector('#dia-salida');
const parquimetroInput = document.querySelector('#parquimetro');
const registrar = document.querySelector('#registrar-button');
const ticketsTable = ticketsDiv.querySelector('table');
const selectTicket = retirarForm.querySelector('#select-ticket');
const retirarButton = retirarForm.querySelector('#retirar-button');

parqueoForm.addEventListener('submit', (event) => {
  event.preventDefault();
});

retirarView.addEventListener('change', () => {
  retirarForm.classList.toggle('hidden');
});