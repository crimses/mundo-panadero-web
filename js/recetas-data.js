/**
 * Recetas. El Mundo del Panadero.
 * Los TÍTULOS son reales (tomados de recetas.html del sitio vigente).
 * El desarrollo (ingredientes/pasos) es contenido editorial genérico de panadería
 * a completar o reemplazar por el cliente con su receta oficial si la tuviera.
 */

const RECETAS = [
  {
    slug: 'pan-doble-salvado',
    titulo: 'Pan Doble Salvado',
    bajada: 'Pan de salvado con miga tupida y corteza rústica, ideal para la venta diaria de mostrador.',
    imagen: '/assets/img/recetas/pan-doble-salvado.webp',
    rendimiento: '8 piezas de 400 g aprox.',
    ingredientes: [
      'Harina 000: 1 kg',
      'Salvado de trigo: 250 g',
      'Levadura Fresca Virgen (cód. 101): 30 g',
      'Sal: 20 g',
      'Agua: 650 ml',
      'Aditivo Fórmula Uno (cód. 301): 10 g',
      'Margarina Golf (cód. 402): 20 g',
    ],
    pasos: [
      'Disolver la levadura en el agua tibia.',
      'Mezclar harina, salvado, sal y aditivo en la amasadora.',
      'Incorporar el agua con levadura y amasar 10 minutos hasta desarrollar la masa.',
      'Agregar la margarina y amasar 3 minutos más.',
      'Dejar levar en bloque 20 minutos.',
      'Dividir, bollar y dar forma a las piezas.',
      'Leudo final de 45 a 60 minutos.',
      'Hornear a 220 °C durante 25 a 30 minutos con vapor inicial.',
    ],
  },
  {
    slug: 'panes-saborizados',
    titulo: 'Panes Saborizados',
    bajada: 'Una base neutra que se adapta a hierbas, semillas o especias según la línea de producto.',
    imagen: '/assets/img/recetas/panes-saborizados.webp',
    rendimiento: '10 piezas de 300 g aprox.',
    ingredientes: [
      'Harina 000: 1 kg',
      'Levadura Instantánea Mauripan (cód. 102): 20 g',
      'Sal: 18 g',
      'Agua: 600 ml',
      'Aceite de Girasol Don Hugo (cód. 851): 40 ml',
      'Saborizante a elección: Kolaroma Café, Kolaroma Chocolate u otra esencia de la línea (cód. 608-614)',
    ],
    pasos: [
      'Amasar harina, levadura, sal y agua hasta formar una masa lisa.',
      'Incorporar el aceite y amasar 2 minutos más.',
      'Dividir la masa en partes iguales según la cantidad de sabores a elaborar.',
      'Añadir el saborizante elegido a cada porción y amasar hasta integrar.',
      'Bollar, dar forma y dejar leudar 40 minutos.',
      'Hornear a 200 °C durante 20 a 25 minutos.',
    ],
  },
  {
    slug: 'pan-de-queso',
    titulo: 'Pan de Queso',
    bajada: 'Pan blando de miga cerrada con queso incorporado, pensado para premezcla de producción rápida.',
    imagen: '/assets/img/recetas/pan-de-queso.webp',
    rendimiento: '12 piezas de 150 g aprox.',
    ingredientes: [
      'Premezcla Pan de Queso (cód. 715): 2 kg',
      'Agua: según indicación de la premezcla',
      'Levadura Fresca Virgen (cód. 101): 40 g',
      'Queso rallado a elección: 200 g',
    ],
    pasos: [
      'Hidratar la levadura en el agua indicada por la premezcla.',
      'Mezclar la premezcla con el agua y la levadura hasta formar una masa homogénea.',
      'Amasar 8 minutos e incorporar el queso rallado en los últimos 2 minutos.',
      'Dividir en bollos y disponer en placa.',
      'Leudar 30 minutos.',
      'Hornear a 200 °C durante 18 a 22 minutos, hasta dorar.',
    ],
  },
];

if (typeof window !== 'undefined') {
  window.RECETAS = RECETAS;
}
