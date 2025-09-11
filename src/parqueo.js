class Ticket{
  diaIngreso;
  espacio;
  vehiculo;
  parquimetro;
  perdido = false;
  constructor(espacio, vehiculo, diaIngreso, parquimetro) {
    this.diaIngreso = diaIngreso;
    this.espacio = espacio;
    this.vehiculo = vehiculo;
    this.parquimetro = parquimetro;
  }
  static toMinutes(ingreso,salida,diaInicio,diaFin) {
    const inicio = Math.max(ingreso.getTime(),diaInicio.getTime());
    const fin = Math.min(salida.getTime(),diaFin.getTime());
    return Math.max(0,(fin - inicio) / (1000 * 60));
  }
  static toDate(dia, hora) {
    const [day, month, year] = dia.split('-').map(Number);
    const [h, m] = hora.split(':').map(Number);
    return new Date(year, month - 1, day, h, m);
  }
}
class Parqueo {
  tickets = new Map();
  tarifaDia = 10;
  tarifaNoche = 6;
  limitePorDia = 50;

  registrar(espacio, vehiculo, diaIngreso, parquimetro) {
    this.tickets.set(espacio, new Ticket(espacio, vehiculo, diaIngreso, parquimetro));
    return this.tickets.get(espacio);
  }
  marcarExtravio(espacio) {
    this.tickets.get(espacio).perdido = true;
  }
  getTickets() {
    return this.tickets;
  }

  calculateDay(ingreso, salida) {
    const inicioDia = new Date(ingreso.getFullYear(),ingreso.getMonth(),ingreso.getDate(),6,0,0);
    const finDia = new Date(ingreso.getFullYear(),ingreso.getMonth(),ingreso.getDate(),22,0,0);
    const minutes = Ticket.toMinutes(ingreso, salida, inicioDia, finDia);
    const horas = Math.ceil(minutes / 60);
    return horas * this.tarifaDia;
  }

  calculateNight(ingreso, salida) {
    const inicioNoche1 = new Date(ingreso.getFullYear(), ingreso.getMonth(), ingreso.getDate(), 0, 0, 0);
    const finNoche1 = new Date(ingreso.getFullYear(), ingreso.getMonth(), ingreso.getDate(), 6, 0, 0);
    
    const inicioNoche2 = new Date(ingreso.getFullYear(), ingreso.getMonth(), ingreso.getDate(), 22, 0, 0);
    const finNoche2 = new Date(ingreso.getFullYear(), ingreso.getMonth(), ingreso.getDate(), 23, 59, 59, 999);

    const minutesNoche1 = Ticket.toMinutes(ingreso, salida, inicioNoche1, finNoche1);
    const minutesNoche2 = Ticket.toMinutes(ingreso, salida, inicioNoche2, finNoche2);
    
    const totalMinutesNoche = minutesNoche1 + minutesNoche2;
    return totalMinutesNoche > 0 ? Math.ceil(totalMinutesNoche / 60) * this.tarifaNoche : 0;
  }

  calcularDia(ingreso,salida){
    return this.calculateDay(ingreso,salida)+this.calculateNight(ingreso,salida);
  }

  checkTotal(ticket,diaSalida, horaSalida) {
    if (ticket.perdido) return{
      total: 80,
      detalle: 'Ticket Extraviado'
    }
    
    const ingreso = Ticket.toDate(ticket.diaIngreso, ticket.parquimetro);
    const salida = Ticket.toDate(diaSalida, horaSalida);
    
    if(ingreso >= salida)return {
      error:true,
      detalle: 'La hora de salida debe ser posterior a la hora de ingreso'
    }
    
    if(ingreso.toDateString() === salida.toDateString()) {
      const monto = this.calcularDia(ingreso, salida);
      const montoLimitado = monto > this.limitePorDia ? this.limitePorDia : monto;
      return {
        total: montoLimitado,
        detalle: [{
          dia: ingreso.toDateString(),
          monto: montoLimitado
        }]
      }
    }
    
    let actual = new Date(ingreso);
    let detalles = [];
    let total = 0;
    
    while(actual.toDateString() !== salida.toDateString()){
      const finDia = new Date(actual.getFullYear(),actual.getMonth(),actual.getDate(),23,59,59,999);
      const monto = this.calcularDia(actual, finDia);
      const montoLimitado = monto > this.limitePorDia ? this.limitePorDia : monto;
      detalles.push({
        dia: actual.toDateString(),
        monto: montoLimitado
      })
      total += montoLimitado;
      actual = new Date(actual.getFullYear(), actual.getMonth(), actual.getDate() + 1, 0, 0, 0);
    }
    const montoFinal = this.calcularDia(actual,salida);
    const montoFinalLimitado = montoFinal > this.limitePorDia ? this.limitePorDia : montoFinal;
    detalles.push({
      dia: actual.toDateString(),
      monto: montoFinalLimitado
    })
    total += montoFinalLimitado;
    
    return {
      total: total,
      detalle: detalles
    }
  }
  calcularPrecio(ticket, diaSalida, horaSalida) {
    let result = this.checkTotal(ticket,diaSalida, horaSalida);
    return result;
  }
  eliminarTicket(espacio) {
    this.tickets.delete(espacio);
  }
}


export { Parqueo,Ticket };