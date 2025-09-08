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
class Parqueo {
  tickets = new Map();

  registrar(espacio, vehiculo, parquimetro) {
    this.tickets.set(espacio, new Ticket(espacio, vehiculo, parquimetro));
    return this.tickets.get(espacio);
  }

  getTickets() {
    return this.tickets;
  }

  calculateDay(hraIngreso, hraSalida) {
    let minutes = Ticket.toMinutes(hraSalida) - Ticket.toMinutes(hraIngreso);
    if (minutes < 0) minutes += Ticket.toMinutes("24:00");
    const horas = Math.ceil(minutes / 60);
    return horas * 10;
  }

  calculateNight(hraIngreso, hraSalida) {
    let minutes = Ticket.toMinutes(hraSalida) - Ticket.toMinutes(hraIngreso);
    if (minutes < 0) minutes += Ticket.toMinutes("24:00");
    const horas = Math.ceil(minutes / 60);
    return horas * 6;
  }

  calculateMix(hraIngreso, hraSalida) {
    if (this.isNight(hraIngreso) && this.isDay(hraSalida)) {
      return (
        this.calculateNight(hraIngreso, "06:00") +
        this.calculateDay("06:00", hraSalida)
      );
    }
    // Si entra de día y sale de noche
    if (this.isDay(hraIngreso) && this.isNight(hraSalida)) {
      return (
        this.calculateDay(hraIngreso, "22:00") +
        this.calculateNight("22:00", hraSalida)
      );
    }
    return 0;
  }

  isDay(hra) {
    return (
      Ticket.toMinutes(hra) >= Ticket.toMinutes("06:00") &&
      Ticket.toMinutes(hra) < Ticket.toMinutes("22:00")
    );
  }

  isNight(hra) {
    return (
      Ticket.toMinutes(hra) >= Ticket.toMinutes("22:00") ||
      Ticket.toMinutes(hra) < Ticket.toMinutes("06:00")
    );
  }

  isMixed(hraIngreso, hraSalida) {
    return (
      (this.isDay(hraIngreso) && this.isNight(hraSalida)) ||
      (this.isNight(hraIngreso) && this.isDay(hraSalida))
    );
  }

  calcularPrecio(ticket, horaSalida) {
    return this.isMixed(ticket.parquimetro, horaSalida)? this.calculateMix(ticket.parquimetro, horaSalida):
      this.isDay(ticket.parquimetro) && this.isDay(horaSalida)? this.calculateDay(ticket.parquimetro, horaSalida):
      this.isNight(ticket.parquimetro) && this.isNight(horaSalida)? this.calculateNight(ticket.parquimetro, horaSalida): 0;
  }
  eliminarTicket(espacio) {
    this.tickets.delete(espacio);
  }
}


export { Parqueo,Ticket };
