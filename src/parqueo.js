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
    this.tickets.set(this.tickets.size+1, 
    new Ticket(espacio, vehiculo, parquimetro));
    return this.tickets.get(this.tickets.size);
  }
  getTickets(){
    return this.tickets;
  }
}

export { Parqueo,Ticket };
