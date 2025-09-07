import { registrar } from './parqueo';


describe('Parqueo',()=>{
  it('Registrar Suzuki con entrada 10:00 en el espacio 1',()=>{
    expect(registrar(1, 'Suzuki', '10:00')).toEqual({espacio: 1, vehiculo: 'Suzuki', parquimetro: '10:00'});
  });
});