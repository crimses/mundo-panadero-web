/**
 * Catálogo de productos. El Mundo del Panadero.
 * Datos reales extraídos del sitio vigente (productos.html, noviembre 2026).
 * Para agregar o editar productos, sumar/modificar objetos en PRODUCTS.
 * Las imágenes siguen la convención /assets/img/productos/[categoria]-[producto].webp
 */

const CATEGORIES = [
  {
    slug: 'levaduras-mejoradores',
    name: 'Levaduras y mejoradores',
    short: 'El punto de partida de toda masa: leudado parejo y previsible.',
  },
  {
    slug: 'margarinas-grasas',
    name: 'Margarinas y grasas',
    short: 'Hojaldre, facturas y masas con la estructura que el oficio exige.',
  },
  {
    slug: 'saborizantes-colorantes',
    name: 'Saborizantes y colorantes',
    short: 'Esencias, kolaromas y colorantes para identidad de producto.',
  },
  {
    slug: 'rellenos-coberturas-premezclas',
    name: 'Rellenos, coberturas y premezclas',
    short: 'Cremas, baños y premezclas que aceleran la producción diaria.',
  },
  {
    slug: 'azucares-feculas',
    name: 'Azúcares y féculas',
    short: 'Bases secas de calidad pareja, lote a lote.',
  },
  {
    slug: 'dulce-de-leche-mermeladas',
    name: 'Dulce de leche y mermeladas',
    short: 'Rellenos dulces y brillos clásicos de pastelería y panadería.',
  },
  {
    slug: 'frutos-secos-varios',
    name: 'Frutos secos, decoración y varios',
    short: 'Frutas secas, decoración y complementos para cerrar cada receta.',
  },
];

function slugify(str) {
  return str
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function img(category, name) {
  return `/assets/img/productos/${category}-${slugify(name)}.webp`;
}

const RAW_PRODUCTS = [
  // Levaduras y mejoradores
  ['101', 'Levadura Fresca Virgen', '500 g', 'levaduras-mejoradores'],
  ['102', 'Levadura Instantánea Mauripan', '500 g', 'levaduras-mejoradores'],
  ['103', 'Levadura Prensada Familiar', 'cj/8 disp/20 pan/50 g', 'levaduras-mejoradores'],
  ['104', 'Levadura Fresca Leudex', '500 g', 'levaduras-mejoradores'],
  ['105', 'Mi Pan LSF Instantánea', 'cj/4 disp/50 sob/10 g', 'levaduras-mejoradores'],
  ['202', 'Extracto de Malta Hudson', '5 kg', 'levaduras-mejoradores'],
  ['204', 'Harina de Malta Maltarina', '10 kg', 'levaduras-mejoradores'],
  ['206', 'Extracto de Malta Hudson', '28 kg', 'levaduras-mejoradores'],
  ['301', 'Aditivo Fórmula Uno', '10 kg', 'levaduras-mejoradores'],
  ['302', 'Aditivo Max', '1,5 kg', 'levaduras-mejoradores'],
  ['303', 'Aditivo Plus 2000', '10 kg', 'levaduras-mejoradores'],
  ['304', 'Aditivo SB Directo', '10 kg', 'levaduras-mejoradores'],
  ['305', 'Aditivo SB Tablas', '10 kg', 'levaduras-mejoradores'],
  ['306', 'Aditivo Mejormiga', '10 kg', 'levaduras-mejoradores'],
  ['307', 'Aditivo Max Fórmula N', '1,5 kg', 'levaduras-mejoradores'],

  // Margarinas y grasas
  ['402', 'Margarina Golf', '10 kg', 'margarinas-grasas'],
  ['403', 'Margarina Premium Hojaldre 0% Trans', '5 kg', 'margarinas-grasas'],
  ['404', 'Margarina Premium Masas 0% Trans', '5 kg', 'margarinas-grasas'],
  ['407', 'Margarina Milhojas', '10 kg', 'margarinas-grasas'],
  ['408', 'Selecta Melange 0% Trans', '5 kg', 'margarinas-grasas'],
  ['409', 'Margarina MTK Hojaldre 0% Trans', '5 kg', 'margarinas-grasas'],
  ['410', 'Margarina MTK Masas 0% Trans', '5 kg', 'margarinas-grasas'],
  ['411', 'Margarina Paratapa', '10 kg', 'margarinas-grasas'],
  ['412', 'Margarina Super', '10 kg', 'margarinas-grasas'],
  ['417', 'Margarina MTK Hojaldre 0% Trans en Placa', '10 kg', 'margarinas-grasas'],
  ['501', 'Bizcochina 35', '20 kg', 'margarinas-grasas'],
  ['503', 'Libertina', '20 kg', 'margarinas-grasas'],
  ['504', 'Oleomargarina', '20 kg', 'margarinas-grasas'],
  ['505', 'Pastelgras', '20 kg', 'margarinas-grasas'],
  ['507', 'Delicrock LT1 0% Trans', '20 kg', 'margarinas-grasas'],
  ['508', 'Mr Chock', '20 kg', 'margarinas-grasas'],
  ['914', 'Manteca Vacalin', '5 kg', 'margarinas-grasas'],

  // Saborizantes y colorantes
  ['601', 'Colorante Amarillo', '2 L', 'saborizantes-colorantes'],
  ['602', 'Esencia Línea de Plata Coco Flor', '2 L', 'saborizantes-colorantes'],
  ['603', 'Esencia Limón Premium Flor', '2 L', 'saborizantes-colorantes'],
  ['604', 'Esencia Manteca Premium Flor', '2 L', 'saborizantes-colorantes'],
  ['605', 'Esencia Vainilla Premium Flor', '2 L', 'saborizantes-colorantes'],
  ['606', 'Esencia de Vainilla Premium Flor', '5 L', 'saborizantes-colorantes'],
  ['607', 'Esencia Línea de Plata Naranja Flor', '2 L', 'saborizantes-colorantes'],
  ['608', 'Kolaroma Café', '1 L', 'saborizantes-colorantes'],
  ['609', 'Kolaroma Chocolate', '1 L', 'saborizantes-colorantes'],
  ['610', 'Kolaroma Manteca', '1 L', 'saborizantes-colorantes'],
  ['611', 'Kolaroma Vainilla', '1 L', 'saborizantes-colorantes'],
  ['612', 'Kolaroma Frutilla', '1 L', 'saborizantes-colorantes'],
  ['613', 'Kolaroma Limón', '1 L', 'saborizantes-colorantes'],
  ['614', 'Kolaroma Naranja', '1 L', 'saborizantes-colorantes'],
  ['615', 'Esencia Línea de Plata Pan Dulce', '2 L', 'saborizantes-colorantes'],
  ['838', 'Esencia de Almendra Línea de Plata', '2 L', 'saborizantes-colorantes'],
  ['839', 'Colorante Caramelo', '5 L', 'saborizantes-colorantes'],

  // Rellenos, coberturas y premezclas
  ['688', 'Baño Alfajorero Blanco', '3 kg', 'rellenos-coberturas-premezclas'],
  ['699', 'Baño Alfajorero Semiamargo', '3 kg', 'rellenos-coberturas-premezclas'],
  ['700', 'Baño Chips Semiamargo', '1 kg', 'rellenos-coberturas-premezclas'],
  ['703', 'Crema Chantilly Premium', '3 kg', 'rellenos-coberturas-premezclas'],
  ['707', 'Crema Pastelera', '3 kg', 'rellenos-coberturas-premezclas'],
  ['708', 'Crema Vegetal Fleiscream', '1 L', 'rellenos-coberturas-premezclas'],
  ['709', 'Emulsionante', '2 kg', 'rellenos-coberturas-premezclas'],
  ['710', 'Emulsionante', '20 kg', 'rellenos-coberturas-premezclas'],
  ['711', 'Polvo de Hornear', '4 kg', 'rellenos-coberturas-premezclas'],
  ['712', 'Premezcla Bizcochuelo y Budín', '3 kg', 'rellenos-coberturas-premezclas'],
  ['713', 'Premezcla Medialunas y Facturas', '10 kg', 'rellenos-coberturas-premezclas'],
  ['714', 'Premezcla Panes Rústicos', '10 kg', 'rellenos-coberturas-premezclas'],
  ['715', 'Premezcla Pan de Queso', '2 kg', 'rellenos-coberturas-premezclas'],
  ['716', 'Premezcla Budín', '3 kg', 'rellenos-coberturas-premezclas'],
  ['717', 'Premezcla Brownies', '3 kg', 'rellenos-coberturas-premezclas'],
  ['718', 'Premezcla Ekilibrium', '3 kg', 'rellenos-coberturas-premezclas'],
  ['719', 'Premezcla Aktivo Cereal', '3 kg', 'rellenos-coberturas-premezclas'],
  ['720', 'Premezcla Muffins Vainilla', '3 kg', 'rellenos-coberturas-premezclas'],
  ['721', 'Premezcla Muffins Chocolate', '3 kg', 'rellenos-coberturas-premezclas'],
  ['722', 'Premezcla para Rosca', '3 kg', 'rellenos-coberturas-premezclas'],
  ['723', 'Premezcla Pan Dulce', '10 kg', 'rellenos-coberturas-premezclas'],
  ['724', 'Merengue', '3 kg', 'rellenos-coberturas-premezclas'],
  ['907', 'Relleno de Chocolate Ledevit', '4,5 L', 'rellenos-coberturas-premezclas'],
  ['908', 'Relleno Cobertura Chantilly Ledevit', '4,7 kg', 'rellenos-coberturas-premezclas'],
  ['909', 'Relleno de Cobertura Ledevit', '4,7 kg', 'rellenos-coberturas-premezclas'],
  ['911', 'Crema Paris Ledevit', '4 kg', 'rellenos-coberturas-premezclas'],

  // Azúcares y féculas
  ['803', 'Azúcar Impalpable Circe', '10 kg', 'azucares-feculas'],
  ['804', 'Azúcar Negra Circe', '10 kg', 'azucares-feculas'],
  ['816', 'Fécula de Maíz Circe', '10 kg', 'azucares-feculas'],
  ['817', 'Fondant Circe', '5 kg', 'azucares-feculas'],

  // Dulce de leche y mermeladas
  ['901', 'Dulce de Leche Josefina', '10 kg', 'dulce-de-leche-mermeladas'],
  ['902', 'Dulce de Leche El Mundo', '10 kg', 'dulce-de-leche-mermeladas'],
  ['903', 'Dulce de Leche Vacalin', '10 kg', 'dulce-de-leche-mermeladas'],
  ['798', 'Brillo en Frío Ledevit Neutro', '5 kg', 'dulce-de-leche-mermeladas'],
  ['799', 'Brillo en Frío Ledevit Frutilla', '5 kg', 'dulce-de-leche-mermeladas'],
  ['807', 'Brillo en Frío Pulpabril', '5 kg', 'dulce-de-leche-mermeladas'],
  ['800', 'Dulce de Batata Horneable Pulpabril', '10 kg', 'dulce-de-leche-mermeladas'],
  ['835', 'Jalea Fantasía Pulpabril', '13 kg', 'dulce-de-leche-mermeladas'],
  ['848', 'Jalea Fantasía Circe', '10 kg', 'dulce-de-leche-mermeladas'],
  ['836', 'Mermelada de Manzana Pulpabril', '10 kg', 'dulce-de-leche-mermeladas'],
  ['859', 'Mermelada de Frutilla Taxonera', '5 kg', 'dulce-de-leche-mermeladas'],
  ['865', 'Mermelada Frutos del Bosque Taxonera', '5 kg', 'dulce-de-leche-mermeladas'],
  ['843', 'Membrillo Bari', '10 kg', 'dulce-de-leche-mermeladas'],
  ['844', 'Membrillo Pulpabril', '10 kg', 'dulce-de-leche-mermeladas'],
  ['854', 'Membrillo en Cajón Pulpabril', '5 kg', 'dulce-de-leche-mermeladas'],
  ['853', 'Batata en Cajón Pulpabril', '5 kg', 'dulce-de-leche-mermeladas'],

  // Frutos secos, decoración y varios
  ['801', 'Almendras Peladas', 'por kg', 'frutos-secos-varios'],
  ['809', 'Castaña de Cajú', 'por kg', 'frutos-secos-varios'],
  ['813', 'Coco Rallado', 'por kg', 'frutos-secos-varios'],
  ['814', 'Crocante con Chocolate Argenfrut', '6 kg', 'frutos-secos-varios'],
  ['815', 'Crocante de Maní Argenfrut', '6 kg', 'frutos-secos-varios'],
  ['822', 'Granas Marrón', 'por kg', 'frutos-secos-varios'],
  ['821', 'Granas Multicolor', 'por kg', 'frutos-secos-varios'],
  ['823', 'Granela Circe', '5 kg', 'frutos-secos-varios'],
  ['847', 'Granela Taxonera', '5 kg', 'frutos-secos-varios'],
  ['826', 'Maní Fileteado', '5 kg', 'frutos-secos-varios'],
  ['827', 'Maní Grana', '5 kg', 'frutos-secos-varios'],
  ['829', 'Nuez Pelada Mitad', 'por kg', 'frutos-secos-varios'],
  ['831', 'Pasas de Uva Sin Semilla La Siesta', '10 kg', 'frutos-secos-varios'],
  ['824', 'Semiguín Rojas Taxonera', '5 kg', 'frutos-secos-varios'],
  ['811', 'Cereza Carletti', '3,1 kg', 'frutos-secos-varios'],
  ['840', 'Guindas Verdes Circe', '5 kg', 'frutos-secos-varios'],
  ['825', 'Higos en Almíbar Orieta', '5 kg', 'frutos-secos-varios'],
  ['818', 'Fruta Escurrida Orieta', '10 kg', 'frutos-secos-varios'],
  ['845', 'Fruta Escurrida Picardía', '10 kg', 'frutos-secos-varios'],
  ['828', 'Miel El Talar', '5 kg', 'frutos-secos-varios'],
  ['819', 'Gelatina Sin Sabor', 'por kg', 'frutos-secos-varios'],
  ['805', 'Bicarbonato de Amonio', '1 kg', 'frutos-secos-varios'],
  ['806', 'Bicarbonato de Sodio', '1 kg', 'frutos-secos-varios'],
  ['808', 'Cacao Amargo', '1 kg', 'frutos-secos-varios'],
  ['810', 'Caña', '1 L', 'frutos-secos-varios'],
  ['855', 'Propianato de Calcio', '1 kg', 'frutos-secos-varios'],
  ['1002', 'Desmoldante Taxonera', '5 kg', 'frutos-secos-varios'],
  ['851', 'Aceite de Girasol Don Hugo', '5 L', 'frutos-secos-varios'],
  ['833', 'Salsa de Tomate Oreste', '10 kg', 'frutos-secos-varios'],
  ['834', 'Tomate Triturado', '8 kg', 'frutos-secos-varios'],
  ['913', 'Mayonesa Hellmanns', 'bolsa 2900 cc', 'frutos-secos-varios'],
];

const PRODUCTS = RAW_PRODUCTS.map(([code, name, pack, category]) => ({
  code,
  name,
  pack,
  category,
  image: img(category, name),
}));

// Selección real para "Productos destacados" en home (una por familia, sin inventar nada).
const FEATURED_CODES = ['101', '408', '605', '715', '903', '829'];
const FEATURED_PRODUCTS = PRODUCTS.filter((p) => FEATURED_CODES.includes(p.code));

if (typeof window !== 'undefined') {
  window.CATEGORIES = CATEGORIES;
  window.PRODUCTS = PRODUCTS;
  window.FEATURED_PRODUCTS = FEATURED_PRODUCTS;
}
