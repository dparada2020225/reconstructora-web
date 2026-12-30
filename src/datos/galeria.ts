import type { ImageMetadata } from 'astro';
import ambar from '../imagenes/luces-ambar.jpg';
import flor from '../imagenes/flor-de-mi-tierra.jpg';
import galera from '../imagenes/galera-tres-camionetas.jpg';
import interior from '../imagenes/interior-paqueteras.jpg';
import atras from '../imagenes/pintura-atras.jpg';
import frente from '../imagenes/pintura-frente.jpg';

export interface Foto {
  readonly id: string;
  readonly imagen: ImageMetadata;
  readonly alt: string;
  readonly pie: string;
}

export const fotos: readonly Foto[] = [
  { id: 'ambar', imagen: ambar, alt: 'Trompa blanca y corinta con silvines y luces LED ámbar encendidas dentro del taller', pie: 'Luces ámbar, visera y bomper cromado' },
  { id: 'atras', imagen: atras, alt: 'Parte trasera de una camioneta amarilla con rojo recién pintada, con escaleras cromadas', pie: 'Pintura y escaleras cromadas' },
  { id: 'flor', imagen: flor, alt: 'Frente de la camioneta Flor de mi Tierra con persiana cromada, bocinas de aire y ojos pintados en el parabrisas', pie: 'Flor de mi Tierra, terminada' },
  { id: 'frente', imagen: frente, alt: 'Camioneta amarilla y roja en proceso, con el parabrisas cubierto de papel periódico para pintar', pie: 'La misma amarilla, todavía sin persiana' },
  { id: 'interior', imagen: interior, alt: 'Interior de un bus con paqueteras negras, pasamanos y postes de acero', pie: 'Paqueteras, pasamanos y postes' },
  { id: 'galera', imagen: galera, alt: 'Tres camionetas estacionadas en la entrada de la galera del taller', pie: 'Tres camionetas en la galera' },
];
