import { Parqueo, Ticket } from './parqueo';
const parqueoForm = document.querySelector('#parqueo-form');
const ticketsDiv = document.querySelector('#tickets-div');
const precioForm = document.querySelector('#precio-form');
const retirarView = document.querySelector('#retirar-view');
const retirarForm = document.querySelector('#retirar-form');

const espacioDeEstacionamientoInput = document.querySelector('#espacio-de-estacionamiento');
const vehiculoInput = document.querySelector('#vehiculo');
const diaIngresoInput = document.querySelector('#dia-ingreso');
const diaSalidaInput = document.querySelector('#dia-salida');
const parquimetroInput = document.querySelector('#parquimetro');
const registrar = document.querySelector('#registrar-button');
const ticketsTable = ticketsDiv.querySelector('#tickets-table');
const selectTicket = document.querySelector('#select-ticket');
const retirarButton = document.querySelector('#retirar-button');
const diaIngresoR = document.querySelector('#dia-ingreso-r');
const parquimetroR = document.querySelector('#parquimetro-r');
const ticketExtraviado = document.querySelector('#ticket-extraviado');
const hraSalida = document.querySelector('#parquimetro-s');
const resultadoDiv = document.querySelector('#resultado-div');
const retirarTable = document.querySelector('#retirar-table');
const ticketRetirarDiv = document.querySelector('#ticket-retirar-div');
let parqueo = new Parqueo();

function clearPrecioForm() {
  selectTicket.value = '';
  diaIngresoR.value = '';
  parquimetroR.value = '';
  diaSalidaInput.value = '';
  hraSalida.value = '';
  ticketExtraviado.checked = false;
}
function createTicketTable(tickets){
  ticketsTable.innerHTML = '';
  tickets.forEach(ticket => {
    ticketsTable.innerHTML += `
      <tr>
        <td>${ticket.espacio}</td>
        <td>${ticket.vehiculo}</td>
        <td>${ticket.diaIngreso}</td>
        <td>${ticket.parquimetro}</td>
      </tr>
    `;
  });
}

function toIsoDate(date){
  const [day, month, year] = date.split('-').map(String);
  return `${year}-${month}-${day}`;
}

function toADDMMDate(date){
  const [year, month, day] = date.split('-').map(String);
  return `${day}-${month}-${year}`
}

selectTicket.addEventListener("change", () => {
  let ticket = parqueo.getTickets().get(parseInt(selectTicket.value));
  if (ticket) {
    parquimetroR.value = ticket.parquimetro;
    diaIngresoR.value = toIsoDate(ticket.diaIngreso);
    diaSalidaInput.setAttribute('min',toIsoDate(ticket.diaIngreso));
  }
});
function chargeSelectTicket(tickets) {
  selectTicket.innerHTML = '';
  tickets.forEach(ticket => {
    selectTicket.innerHTML += `<option value="${ticket.espacio}">${ticket.espacio} ${ticket.vehiculo}</option>`;
  });
}




parqueoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  ticketsDiv.classList.remove('hidden');
  const espacio = espacioDeEstacionamientoInput.value;
  const vehiculo = vehiculoInput.value;
  const parquimetro = parquimetroInput.value;
  const diaIngreso = toADDMMDate(diaIngresoInput.value);
  const ticket = parqueo.registrar(parseInt(espacio), vehiculo, diaIngreso, parquimetro);
  chargeSelectTicket(parqueo.getTickets());
  parquimetroR.value = ticket.parquimetro;
  diaIngresoR.value = toIsoDate(ticket.diaIngreso);
  diaSalidaInput.setAttribute('min',toIsoDate(ticket.diaIngreso));
  createTicketTable(parqueo.getTickets());
});

retirarView.addEventListener('change', () => {
  precioForm.classList.toggle('hidden');
});
function createRetirarTable(ticket,diaSalida ,horaSalida) {
  const details = parqueo.calcularPrecio(ticket, diaSalida, horaSalida);
  retirarTable.innerHTML = '';
  retirarTable.innerHTML += `
    <tr>
    <th>${ticket.espacio}</th>
    <th>${ticket.vehiculo}</th>
    <th>${ticket.diaIngreso}</th>
    <th>${ticket.parquimetro}</th>
    <th>${diaSalida}</th>
    <th>${horaSalida}</th>
    <th>${ticket.perdido}</th>
    <th>${JSON.stringify(details.detalle,null,2)}</th>
    <th>${details.total}</th>
    </tr>
  `
}
precioForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const ticket = parqueo.getTickets().get(parseInt(selectTicket.value));
  const diaSalida = toADDMMDate(diaSalidaInput.value);
  const horaSalida = hraSalida.value;
  const resultadoDiv = document.querySelector('#resultado-div');
  if(ticketExtraviado.checked){
    ticket.perdido = true;
  }
  ticketRetirarDiv.classList.remove('hidden');
  createRetirarTable(ticket, diaSalida, horaSalida);
  retirarForm.innerHTML = `<input type="submit" value="Retirar" id="retirar-button">`;
  retirarForm.classList.remove('hidden');
})

retirarForm.addEventListener('submit', (event) => {
  event.preventDefault();
  parqueo.eliminarTicket(parseInt(selectTicket.value));
  createTicketTable(parqueo.getTickets());
  chargeSelectTicket(parqueo.getTickets());
  retirarTable.innerHTML = '';
  retirarForm.classList.add('hidden');
  retirarView.checked = false;
  retirarForm.innerHTML = '';
  ticketRetirarDiv.classList.add('hidden');
  clearPrecioForm();
})