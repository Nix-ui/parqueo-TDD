import { registrar } from './parqueo';


describe('Parqueo',()=>{
  it('Deberia registrar Suzuki con entrada 10:00 en el espacio 1',()=>{
    expect(registrar(1, 'Suzuki', '10:00')).toEqual({espacio: 1, vehiculo: 'Suzuki', parquimetro: '10:00'});
  });
  it("Deberia registrar un vehiculo cualquiera en cualquier parquimetro, en cualquier espacio",()=>{
    expect(registrar(6,"BMW","15:00")).toEqual({espacio: 6, vehiculo: "BMW", parquimetro: "15:00"});
  });
});