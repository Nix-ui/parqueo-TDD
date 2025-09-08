import { Parqueo, Ticket } from './parqueo';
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
const selectTicket = document.querySelector('#select-ticket');
const retirarButton = document.querySelector('#retirar-button');
const diaIngresoR = document.querySelector('#dia-ingreso-r');
const parquimetroR = document.querySelector('#parquimetro-r');
const ticketExtraviado = document.querySelector('#ticket-extraviado');
const hraSalida = document.querySelector('#parquimetro-s');
const resultadoDiv = document.querySelector('#resultado-div');

let parqueo = new Parqueo();

selectTicket.addEventListener("change", () => {
  console.log(parqueo.getTickets());
  let ticket = parqueo.getTickets().get(parseInt(selectTicket.value));
  if (ticket) {
    parquimetroR.value = ticket.parquimetro;
  }
});

parqueoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  ticketsDiv.classList.remove('hidden');
  const espacio = espacioDeEstacionamientoInput.value;
  const vehiculo = vehiculoInput.value;
  const parquimetro = parquimetroInput.value;
  const ticket = parqueo.registrar(parseInt(espacio), vehiculo, parquimetro);
  selectTicket.innerHTML += `<option value="${ticket.espacio}">${ticket.espacio} ${ticket.vehiculo}</option>`;
  parquimetroR.value = ticket.parquimetro;
  ticketsTable.innerHTML += `<tr><td>${ticket.espacio}</td><td>${ticket.vehiculo}</td><td>${ticket.parquimetro}</td></tr>`;
});

retirarView.addEventListener('change', () => {
  retirarForm.classList.toggle('hidden');
});

retirarForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const ticket = parqueo.getTickets().get(parseInt(selectTicket.value));
  const horaSalida = hraSalida.value;
  const precio = parqueo.calcularPrecio(ticket, horaSalida);
  const resultadoDiv = document.querySelector('#resultado-div');

  resultadoDiv.innerHTML = `El precio es de ${precio}`
})