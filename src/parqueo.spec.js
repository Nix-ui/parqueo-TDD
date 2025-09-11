import { Ticket, Parqueo } from './parqueo';


describe('Parqueo',()=>{
  it('Deberia registrar Suzuki con entrada 10:00 en el espacio 1',()=>{
    let parqueo = new Parqueo();
    expect(parqueo.registrar(1, 'Suzuki',"01-01-2020", '10:00')).toEqual(
      new Ticket(1, 'Suzuki',"01-01-2020", '10:00')
    );
  });
  it("Deberia registrar un vehiculo cualquiera en cualquier parquimetro, en cualquier espacio",()=>{
    let parqueo = new Parqueo();
    expect(parqueo.registrar(6,"BMW","01-01-2020","15:00")).toEqual(
      new Ticket(6,"BMW","01-01-2020","15:00"));
  });
  it("Deberia registrar y guardar un ticket en el parqueo",()=>{
    let parqueo = new Parqueo();
    parqueo.registrar(1,'Suzuki',"01-01-2020",'10:00');
    const expectedResult = new Map([
      [1,new Ticket(1,'Suzuki',"01-01-2020",'10:00')]
    ]);
    expect(parqueo.getTickets()).toEqual(expectedResult);
  })
  it("Deberia registrar y guardar mas de un ticket en el parqueo",()=>{
    let parqueo = new Parqueo();
    parqueo.registrar(1,'Suzuki',"01-01-2020",'10:00');
    parqueo.registrar(2,'Misubishi',"01-01-2020",'12:00');
    const expectedResult = new Map([
      [1,new Ticket(1,'Suzuki',"01-01-2020",'10:00')],
      [2,new Ticket(2,'Misubishi',"01-01-2020",'12:00')]
    ]);
    expect(parqueo.getTickets()).toEqual(expectedResult);
  });
  it("Deberia devolver el precio de un ticket de menos de 1hr",()=>{
    let parqueo = new Parqueo();
    let parque = parqueo.registrar(1,'Suzuki',"01-01-2020",'10:00');
    expect(parqueo.checkTotal(parque,"01-01-2020","10:20").total).toEqual(10);
  });
  it("Deberia devolver el precio de un ticket de mas de 1hr en la mañana",()=>{
    let parqueo = new Parqueo();
    let parque = parqueo.registrar(1,'Suzuki',"01-01-2020",'10:00');
    expect(parqueo.checkTotal(parque,"01-01-2020","12:20").total).toEqual(30);
  });
  it("Deberia devolver el precio de un ticket de de 1hr en la noche",()=>{
    let parqueo = new Parqueo();
    let parque = parqueo.registrar(1,'Suzuki',"01-01-2020",'22:00');
    expect(parqueo.checkTotal(parque,"01-01-2020","23:00").total).toEqual(6);
  });
  it("Deberia devolver el precio de un ticket que se quedo en la noche y se salio en la mañana",()=>{
    let parqueo = new Parqueo();
    let parque = parqueo.registrar(1,'Suzuki',"01-01-2020",'23:00');
    expect(parqueo.checkTotal(parque,"02-01-2020","01:00").total).toEqual(12);
  });
  it("Deberia devolver el precio de un ticket que ingreso antes de las 6:00 y se salio en la tarde",()=>{
    let parqueo = new Parqueo();
    let parque = parqueo.registrar(1,'Suzuki',"01-01-2020",'4:10');
    expect(parqueo.checkTotal(parque,"01-01-2020","9:40").total).toEqual(50);
  });
  it("Deberia eliminar un ticket del parqueo",()=>{
    let parqueo = new Parqueo();
    parqueo.registrar(1,'Suzuki',"01-01-2020",'10:00');
    parqueo.registrar(2,'Misubishi',"01-01-2020",'12:00');
    parqueo.eliminarTicket(1);
    const expectedResult = new Map([
      [2,new Ticket(2,'Misubishi',"01-01-2020",'12:00')]
    ]);
    expect(parqueo.getTickets()).toEqual(expectedResult);
  });
  it("Deberia registrar el dia de ingreso de un ticket",()=>{
    let parqueo = new Parqueo();
    let parque = parqueo.registrar(1,'Suzuki',"01-01-2020",'10:00');
    expect(parqueo.getTickets().get(1).diaIngreso).toEqual("01-01-2020");
  })
  it("deberia devolver 50bs como tope por dia",()=>{
    let parqueo = new Parqueo();
    let parque = parqueo.registrar(1,'Suzuki',"01-01-2020",'10:00');
    expect(parqueo.calcularPrecio(parque,"01-01-2020","19:00").total).toEqual(50);
  })
  it("deberia devolver 80bs si el ticket es perdido",()=>{
    let parqueo = new Parqueo();
    let parque = parqueo.registrar(1,'Suzuki',"01-01-2020",'10:00');
    parqueo.marcarExtravio(1);
    expect(parqueo.calcularPrecio(parque,"01-01-2020","19:00").total).toEqual(80);
  })
  it("Deberia desglosar los dias que se quedo y cuanto se le cobro",()=>{
    let parqueo = new Parqueo();
    let parque = parqueo.registrar(1,'Suzuki',"01-01-2020",'18:00');
    expect(parqueo.calcularPrecio(parque,"03-01-2020","19:00").detalle).toEqual([{dia:"Wed Jan 01 2020",monto:50},{dia:"Thu Jan 02 2020",monto:50},{dia:"Fri Jan 03 2020",monto:50}]);
  })
  it("Deberia desglosar los dias que se quedo y cuanto se le cobro siendo un dia no llegado al tope",()=>{
    let parqueo = new Parqueo();
    let parque = parqueo.registrar(1,'Suzuki',"01-01-2020",'18:00');
    expect(parqueo.calcularPrecio(parque,"02-01-2020","4:00").detalle).toEqual([{dia:"Wed Jan 01 2020",monto:50},{dia:"Thu Jan 02 2020",monto:24}]);
  })
});