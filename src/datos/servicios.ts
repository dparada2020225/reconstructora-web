/** Sale de las secciones con las que el taller arma sus presupuestos. Sin precios: todo se cotiza. */
export interface Servicio {
  readonly nombre: string;
  readonly resumen: string;
  readonly trabajos: readonly string[];
}

export const servicios: readonly Servicio[] = [
  {
    nombre: 'Adentro',
    resumen: 'Lo que ve y toca el pasajero.',
    trabajos: ['Pintura interior', 'Arreglo de sillas', 'Piso y neolay', 'Pasamanos y postes', 'Paqueteras', 'Transformación de la puerta delantera', 'Vidrios'],
  },
  {
    nombre: 'Afuera',
    resumen: 'La carrocería, de los golpes al rótulo.',
    trabajos: ['Pintura en poliuretano', 'Rotulado', 'Abollones y golpes', 'Parrilla', 'Escaleras cromadas', 'Porta ruta', 'Resbaladero de carga'],
  },
  {
    nombre: 'Trompa',
    resumen: 'La cara de la camioneta.',
    trabajos: ['Trabajo de fibra', 'Persiana', 'Bomper', 'Silvines', 'Neblineras', 'Entradas de aire', 'Diadema con luz'],
  },
  {
    nombre: 'Lujos',
    resumen: 'Lo que la hace distinta en la ruta.',
    trabajos: ['Adornos cromados y niquelados', 'Bocinas de aire', 'Retrovisores con luz', 'Botes de lujo', 'Guarda fangos', 'Porta ruta electrónico', 'Audio y televisores'],
  },
  {
    nombre: 'Mecánica',
    resumen: 'Para que suba, baje y frene.',
    trabajos: ['Corte de carrocería y chasis', 'Cambio de posición del eje', 'Motor', 'Caja', 'Frenos', 'Tren delantero', 'Amortiguadores'],
  },
  {
    nombre: 'Sistema eléctrico',
    resumen: 'Instalación y reparación de todo lo que lleva corriente.',
    trabajos: ['Luces LED', 'Pidevías', 'Switches y relés', 'Limpiabrisas', 'Tomacorrientes', 'Inversor de 12 a 110 voltios', 'Cajón de batería'],
  },
];
