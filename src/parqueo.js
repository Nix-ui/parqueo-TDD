class Ticket{
  diaIngreso;
  espacio;
  vehiculo;
  parquimetro;
  perdido;
  constructor(espacio, vehiculo, diaIngreso, parquimetro) {
    this.diaIngreso = diaIngreso;
    this.espacio = espacio;
    this.vehiculo = vehiculo;
    this.parquimetro = parquimetro;
    this.perdido = false;
  }
  static toMinutes(ingreso,salida,diaInicio,diaFin) {
    const inicio = Math.max(ingreso.getTime(),diaInicio.getTime());
    const fin = Math.min(salida.getTime(),diaFin.getTime());
    return Math.max(0,(fin - inicio) / (1000 * 60));
  }
  static toDate(dia, hora) {
    const [year, month, day] = dia.split('-').map(Number);
    const [h, m] = hora.split(':').map(Number);
    return new Date(year, month - 1, day, h, m);
  }
}
class Parqueo {
  tickets = new Map();
  tarifaDia = 10;
  tarifaNoche = 6;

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
    // Período nocturno 1: desde 00:00 hasta 06:00 del mismo día
    const inicioNoche1 = new Date(ingreso.getFullYear(), ingreso.getMonth(), ingreso.getDate(), 0, 0, 0);
    const finNoche1 = new Date(ingreso.getFullYear(), ingreso.getMonth(), ingreso.getDate(), 6, 0, 0);

    // Período nocturno 2: desde 22:00 hasta 23:59:59 del mismo día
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

  calcularPrecio(ticket,diaSalida, horaSalida) {
    if (ticket.perdido) return{
      total: 80,
      detalle: 'Ticket Extraviado'
    }
    console.log(diaSalida,ticket.diaIngreso)
    const ingreso = Ticket.toDate(ticket.diaIngreso, ticket.parquimetro);
    const salida = Ticket.toDate(diaSalida, horaSalida);
    if(ingreso >= salida)return {
      error:true,
      detalle: 'La hora de salida debe ser posterior a la hora de ingreso'
    }
    if(ingreso.toDateString() === salida.toDateString()) {
      console.log('entro');
      console.log(ingreso,salida);
      console.log(ingreso.toDateString(),salida.toDateString());
      const monto = this.calcularDia(ingreso, salida);
      return {
        total: monto,
        detalle: [{
          dia: ingreso.toDateString(),
          monto: monto
        }]
      }
    }
    
    let actual = new Date(ingreso);
    let detalles = [];
    let total = 0;
    
    while(actual.toDateString() !== salida.toDateString()){
      const finDia = new Date(actual.getFullYear(),actual.getMonth(),actual.getDate(),23,59,59,999);
      const monto = this.calcularDia(actual, finDia);
      detalles.push({
        dia: actual.toDateString(),
        monto: monto
      })
      total += monto;
      // Avanzar al siguiente día
      actual = new Date(actual.getFullYear(), actual.getMonth(), actual.getDate() + 1, 0, 0, 0);
    }
    
    // Calcular el último día (día de salida)
    const montoFinal = this.calcularDia(actual,salida);
    detalles.push({
      dia: actual.toDateString(),
      monto: montoFinal
    })
    total += montoFinal;
    
    return {
      total: total,
      detalle: detalles
    }
  }
  eliminarTicket(espacio) {
    this.tickets.delete(espacio);
  }
}


export { Parqueo,Ticket };