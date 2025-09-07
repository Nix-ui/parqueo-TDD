class Ticket{
  espacio;
  vehiculo;
  parquimetro;
  constructor(espacio, vehiculo, parquimetro) {
    this.espacio = espacio;
    this.vehiculo = vehiculo;
    this.parquimetro = parquimetro;
  }
  static toMinutes(hora) {
    const [hours, minutes] = hora.split(':').map(Number);
    return parseInt(hours) * 60 + parseInt(minutes);
  }
}
class Parqueo{
  tickets =new Map();
  registrar(espacio, vehiculo, parquimetro) {
    this.tickets.set(espacio, 
    new Ticket(espacio, vehiculo, parquimetro));
    return this.tickets.get(espacio);
  }
  getTickets(){
    return this.tickets;
  }
  calcularPrecio(ticket, horaSalida){
    let minutos = (Ticket.toMinutes(horaSalida) - Ticket.toMinutes(ticket.parquimetro))
    minutos = minutos < 0 ? minutos +  Ticket.toMinutes("24:00"): minutos;
    const horas = Math.ceil((minutos/60).toPrecision(2));
    const isDay = Ticket.toMinutes(ticket.parquimetro) >= Ticket.toMinutes('06:00') && Ticket.toMinutes(ticket.parquimetro) < Ticket.toMinutes('22:00');
    return isDay ? horas * 10 : horas * 6;
  }
}

export { Parqueo,Ticket };
