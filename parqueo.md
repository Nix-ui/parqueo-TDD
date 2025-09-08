# Parqueo
> ## Paso 1  Lista de funcionalidades

* Registrar y mostrar los vehiculos en el parqueo
  * El espacio que usa en el parqueo
  * El vehiculo parqueado
  * El parquimetro con la hora de ingreso
  * Se crea y muestra el ticket nuevo
  * Numero de tickets emitidos
* Registrar, cobrar y  mostrar el retiro de un vehiculo y el total del parquimetro
  * Todo vehiculo debe ser retirado con un ticket
    * Se tiene el ticket
      * Es de dia ( $> 6:00$)
        * Se cobra 10 bs por hora o fragmento
      * Es de  noche ( $>22:00$)
        * Se cobra 6 bs por hora o fragmento
    * No se tiene ticket
      * $+ \space 80\space bs$ al monto calculado
    * El monto maximo por dia es de $50 \space bs$
    * El monto final debe redondearse a 2 decimales
* Validar y mostrar el total desglosado por dias si el vehiculo se quedo mas de 1 dia 

> ## Paso 2 Plan de Pruebas

* [x] Registro y visualizacion del vehiculo y la generacion del ticket
  * $x = espacioDelGaraje, y=vehiculo,z=parquimetro$
    * [x] $f(x,y,z) \space \Longrightarrow ticket$
    * $T=numeroDeTicketsEmitidos$
      * [x] $T=T+1$
  * [x] $x=1;y=Auto("Mitsubishi");z=Parquimetro(13:00)$
    * [x] $f(x,y,z)=Ticket(1,Mitsubishi,13:00)$
* [x] Registro y visualizacion de la salida del vehiculo teniendo ticket
  * $x=Ticket;\space T=numeroDeTickets;$
    *  [x] $f(x) \space \Longrightarrow \space total(bs)$
       *  Dia($6:00 \eqslantgtr x > 22:00$)
          *  $10 \space \frac{bs}{hr}$
       *  Dia($22:00 \eqslantgtr x > 6:00$)
          *  $6 \space \frac{bs}{hr}$
    *  [x] $T = T -1$
    *  [ ]  maximo $50 \space bs$ dia
*  [ ] Registro y visualizacion de la salida del vehiculo sin ticket ticket
   *  $x=espacioDelGaraje;ticket(x) \in T$
      * [ ] $t=T(x)$
      * [ ]  $f(x) \space \Longrightarrow \space total(bs) +80$
* [ ] desglose por dia
  * [ ] cobransa y muestreo antes del tope
  * [ ] cobranza y muestreo despues del tope