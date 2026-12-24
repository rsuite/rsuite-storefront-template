export const colors = {
  Ember: '#e85725',
  Moss: '#707c48',
  Cobalt: '#3958c3',
  Oat: '#d0b796',
  Ink: '#343332',
  Rose: '#d78d84',
  Honey: '#dfa233',
  Mist: '#a5bcc2'
};
export type Color = keyof typeof colors;
export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  colors: Color[];
  material: string;
  size: string;
  story: string;
  stock: number;
};
export const products: Product[] = [
  {
    id: 'lamp',
    name: 'Halo table lamp',
    category: 'Lighting',
    price: 148,
    colors: ['Ember', 'Moss', 'Oat'],
    material: 'Powder-coated steel',
    size: '28 × 34 cm',
    story:
      'A spun metal shade casts a soft pool of light across a desk or bedside table. An inline dimmer lets you set the mood.',
    stock: 6
  },
  {
    id: 'chair',
    name: 'Cove lounge chair',
    category: 'Furniture',
    price: 580,
    colors: ['Moss', 'Rose', 'Oat'],
    material: 'Wool blend and oak',
    size: '78 × 74 × 72 cm',
    story:
      'A low seat with a gently curved back and solid oak feet. The removable cushion is wrapped in woven wool.',
    stock: 2
  },
  {
    id: 'jug',
    name: 'Loop pitcher',
    category: 'Tableware',
    price: 68,
    colors: ['Cobalt', 'Honey', 'Mist'],
    material: 'Glazed stoneware',
    size: '1.2 L · 22 cm high',
    story:
      'A round handle balances a tapered spout. Use it for water at the table or a few stems from the garden.',
    stock: 8
  },
  {
    id: 'clock',
    name: 'Index wall clock',
    category: 'Objects',
    price: 95,
    colors: ['Oat', 'Ink', 'Ember'],
    material: 'Aluminum and glass',
    size: '30 × 4 cm',
    story:
      'A quiet sweep movement, raised minute marks and a contrasting second hand keep time without the ticking.',
    stock: 4
  },
  {
    id: 'stool',
    name: 'Step stool',
    category: 'Furniture',
    price: 165,
    colors: ['Honey', 'Cobalt', 'Ink'],
    material: 'Painted beech',
    size: '36 × 46 cm',
    story:
      'A compact perch with a rounded edge. Move it from your entrance to the sofa as a side table.',
    stock: 3
  },
  {
    id: 'vase',
    name: 'Arch vase',
    category: 'Objects',
    price: 89,
    colors: ['Rose', 'Oat', 'Moss'],
    material: 'Matte ceramic',
    size: '24 × 27 cm',
    story:
      'A sculptural arch with a narrow opening on each side. Pair two stems of different heights.',
    stock: 5
  },
  {
    id: 'light',
    name: 'Orb pendant',
    category: 'Lighting',
    price: 215,
    colors: ['Ink', 'Ember', 'Mist'],
    material: 'Opal glass and steel',
    size: '32 cm · 2 m cord',
    story:
      'A frosted globe diffuses light evenly. Adjust the woven cable to hang it above a dining table or counter.',
    stock: 5
  },
  {
    id: 'cup',
    name: 'Dawn mug set',
    category: 'Tableware',
    price: 54,
    colors: ['Mist', 'Moss', 'Rose'],
    material: 'Glazed ceramic',
    size: '2 × 300 ml',
    story:
      'Two stackable mugs with oversized handles and a satin glaze. Dishwasher safe for everyday use.',
    stock: 7
  }
];
export type Line = { id: string; color: Color; qty: number };
export type Order = {
  id: number;
  date: number;
  lines: Line[];
  method: 'Pickup' | 'Delivery';
  shipping: number;
};
export type Shop = { bag: Line[]; saved: string[]; orders: Order[] };
export const initial = (): Shop => ({ bag: [], saved: [], orders: [] });
export const product = (id: string) => products.find(p => p.id === id)!;
export const same = (a: Line, b: Line) => a.id === b.id && a.color === b.color;
export const subtotal = (items: Line[]) =>
  items.reduce((sum, l) => sum + l.qty * product(l.id).price, 0);
export const freeDelivery = 250;
export const delivery = (sum: number) => (sum >= freeDelivery ? 0 : 15);
export const available = (shop: Shop, line: Line) =>
  product(line.id).stock -
  shop.orders
    .flatMap(o => o.lines)
    .filter(l => same(l, line))
    .reduce((n, l) => n + l.qty, 0);
export function update(shop: Shop, line: Line): Shop {
  if (
    !Number.isInteger(line.qty) ||
    line.qty < 0 ||
    line.qty > available(shop, line) ||
    !product(line.id).colors.includes(line.color)
  )
    return shop;
  const rest = shop.bag.filter(l => !same(l, line));
  return {
    ...shop,
    bag: !line.qty
      ? rest
      : rest.length === shop.bag.length
        ? [...rest, line]
        : shop.bag.map(l => (same(l, line) ? line : l))
  };
}
export function checkout(shop: Shop, method: Order['method']): Shop {
  if (!shop.bag.length || shop.bag.some(l => l.qty > available(shop, l) || l.qty < 1)) return shop;
  const order = {
    id: 1001 + shop.orders.length,
    lines: shop.bag,
    method,
    date: Date.now(),
    shipping: method === 'Pickup' ? 0 : delivery(subtotal(shop.bag))
  };
  return { ...shop, orders: [order, ...shop.orders], bag: [] };
}
