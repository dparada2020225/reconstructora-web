/** Datos del taller. Todo lo que cambia (teléfono, horario, dirección) se edita solo aquí. */
export const negocio = {
  nombre: 'Reconstructora Antigua Jr.',
  lema: 'El trabajo bien hecho',
  jefe: 'Nelson Parada',
  telefono: { visible: '5331-2311', internacional: '50253312311' },
  correo: 'reconstructora.antigua@gmail.com',
  // POR CONFIRMAR: según OpenStreetMap el pin cae en Alotenango, junto al límite con Ciudad Vieja.
  municipio: 'Ciudad Vieja',
  departamento: 'Sacatepéquez',
  coordenadas: { lat: 14.49474, lng: -90.800255 },
  mapa: 'https://maps.google.com/?q=14.494740,-90.800255',
  // POR CONFIRMAR: la ficha de Google muestra 6:00 a 18:30.
  horario: [
    { dias: 'Lunes a viernes', horas: '7:00 a. m. a 6:00 p. m.', schema: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], abre: '07:00', cierra: '18:00' },
    { dias: 'Sábado', horas: '7:00 a. m. a 2:00 p. m.', schema: ['Saturday'], abre: '07:00', cierra: '14:00' },
  ],
  redes: [
    { nombre: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100066796148784' },
    { nombre: 'TikTok', url: 'https://www.tiktok.com/@reconstructoraantiguajr' },
    // El usuario de Instagram sí está escrito así ("aatigua").
    { nombre: 'Instagram', url: 'https://www.instagram.com/reconstructoraaatiguajr/' },
  ],
  // Cuando exista la tienda, poner su dirección aquí y el enlace aparece solo.
  distribuidora: null as string | null,
} as const;

export function enlaceWhatsApp(mensaje: string): string {
  return `https://wa.me/${negocio.telefono.internacional}?text=${encodeURIComponent(mensaje)}`;
}

export const mensajeCotizar = 'Hola, quiero cotizar un trabajo para mi bus.';
