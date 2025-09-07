class Ticket{
  espacio;
  vehiculo;
  parquimetro;
  constructor(espacio, vehiculo, parquimetro) {
    this.espacio = espacio;
    this.vehiculo = vehiculo;
    this.parquimetro = parquimetro;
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
    return (parseInt(horaSalida) - parseInt(ticket.parquimetro) + 1).toPrecision(2)*10 ;
  }
}

export { Parqueo,Ticket };
