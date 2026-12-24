import { useState } from 'react';
import {
  LuHeart,
  LuSun,
  LuMoon,
  LuShoppingBag,
  LuSearch,
  LuArrowUpRight,
  LuX
} from 'react-icons/lu';
import { Modal, Button, Input, SelectPicker } from 'rsuite';
import {
  products,
  colors,
  Color,
  Product,
  available,
  same,
  initial,
  update,
  freeDelivery
} from './model';
import { ObjectArt } from './ObjectArt';
import { useLocalData } from './storage';
import { Items, Summary, Purchase } from './Purchase';

const finishes = (Object.keys(colors) as Color[]).map(value => ({ label: value, value }));
function finish(value: Color) {
  return (
    <span className="finish">
      <i style={{ background: colors[value] }} />
      {value}
    </span>
  );
}
const categories = ['All', ...new Set(products.map(p => p.category))];
function Swatches({ p, value, pick }: { p: Product; value: Color; pick: (v: Color) => void }) {
  return (
    <div className="swatches">
      {p.colors.map(c => (
        <button
          key={c}
          style={{ background: colors[c] }}
          aria-pressed={value === c}
          title={c}
          aria-label={p.name + ' in ' + c}
          onClick={() => pick(c)}
        />
      ))}
    </div>
  );
}
export default function App({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  const { data: shop, setData: setShop, temporary } = useLocalData('forma-v1', initial);
  const [view, viewAs] = useState('Shop'),
    [category, filter] = useState('All'),
    [sort, sortBy] = useState('Featured');
  const [selected, show] = useState<Product | null>(null),
    [bag, open] = useState(false);
  const [choice, change] = useState<Record<string, Color>>({});
  const [search, searching] = useState(false),
    [query, find] = useState('');
  const [tone, setTone] = useState<Color | null>(null);
  const color = (p: Product) => tone ?? choice[p.id] ?? p.colors[0];
  const pick = (p: Product, c: Color) => {
    if (c !== tone) setTone(null);
    change({ ...choice, [p.id]: c });
  };
  function browse(page: string) {
    viewAs(page);
    filter('All');
    setTone(null);
    find('');
    searching(false);
    window.scrollTo(0, 0);
  }
  const count = shop.bag.reduce((n, l) => n + l.qty, 0);
  const listed = products.filter(
    p =>
      (view === 'Shop' || shop.saved.includes(p.id)) &&
      (!tone || p.colors.includes(tone)) &&
      (category === 'All' || p.category === category) &&
      [p.name, p.category, p.material, ...p.colors]
        .join(' ')
        .toLowerCase()
        .includes(query.toLowerCase().trim())
  );
  if (sort !== 'Featured')
    listed.sort((a, b) => (sort === 'Lowest price' ? a.price - b.price : b.price - a.price));
  function save(p: Product) {
    const active = shop.saved.includes(p.id);
    return (
      <button
        className="icon save"
        aria-label={'Save ' + p.name}
        aria-pressed={active}
        onClick={() =>
          setShop({
            ...shop,
            saved: active ? shop.saved.filter(id => id !== p.id) : [...shop.saved, p.id]
          })
        }
      >
        <LuHeart fill={active ? 'currentColor' : 'none'} />
      </button>
    );
  }
  const line = selected && { id: selected.id, color: color(selected), qty: 1 };
  const qty = line ? (shop.bag.find(l => same(l, line))?.qty ?? 0) : 0;
  const left = line ? available(shop, line) - qty : 0;
  return (
    <>
      {temporary && (
        <div className="warning">Storage unavailable. Changes last until you close this tab.</div>
      )}
      <header>
        <div className="wrap between">
          <button className="brand" onClick={() => browse('Shop')}>
            <img width="36" src="/mark.svg" alt="" />
            Forma
          </button>
          <nav>
            {['Shop', 'Saved', 'Orders'].map(page => (
              <button key={page} aria-pressed={page === view} onClick={() => browse(page)}>
                {page}
                {page === 'Saved' && shop.saved.length > 0 ? ' (' + shop.saved.length + ')' : ''}
              </button>
            ))}
          </nav>
          <div className="row actions">
            <button
              className="icon"
              aria-label="Search products"
              onClick={() => {
                if (view === 'Orders') viewAs('Shop');
                searching(!search);
                find('');
              }}
            >
              {search ? <LuX /> : <LuSearch />}
            </button>
            <button className="icon" aria-label="Toggle theme" onClick={toggle}>
              {dark ? <LuSun /> : <LuMoon />}
            </button>
            <button className="bag" aria-label="Shopping bag" onClick={() => open(true)}>
              <LuShoppingBag />
              <span>Bag</span> {count}
            </button>
          </div>
        </div>
      </header>
      <main className="wrap">
        <div className="title between">
          <h1>
            {view === 'Shop'
              ? 'Everyday objects'
              : view === 'Saved'
                ? 'Saved objects'
                : 'Your orders'}
            <sup>{view === 'Orders' ? shop.orders.length : listed.length}</sup>
          </h1>
          {view !== 'Orders' && <span>Free delivery on orders of ${freeDelivery}+</span>}
        </div>
        {view === 'Orders' ? (
          <div>
            {shop.orders.length === 0 && (
              <div className="empty">
                No orders yet.<button onClick={() => browse('Shop')}>Explore the collection</button>
              </div>
            )}
            {shop.orders.map(o => (
              <section className="order" key={o.id}>
                <div className="between">
                  <h3>Order #{o.id}</h3>
                  <span>
                    {o.method} · {new Date(o.date).toLocaleDateString()}
                  </span>
                </div>
                <Items lines={o.lines} />
                <Summary lines={o.lines} shipping={o.shipping} />
                <small>Demo order · No payment taken</small>
              </section>
            ))}
          </div>
        ) : (
          <>
            {search && (
              <Input
                autoFocus
                type="search"
                value={query}
                aria-label="Find products"
                placeholder="Find by name, material or color"
                onChange={find}
              />
            )}
            <div className="toolbar between">
              <div className="filters">
                {categories.map(c => (
                  <button key={c} aria-pressed={category === c} onClick={() => filter(c)}>
                    {c}
                  </button>
                ))}
              </div>
              <div className="shop-options">
                <SelectPicker<Color>
                  block
                  aria-label="Filter by color"
                  placeholder="All colors"
                  value={tone}
                  data={finishes}
                  searchable={false}
                  placement="autoVerticalStart"
                  renderOption={(_, item) => finish(item.value as Color)}
                  renderValue={finish}
                  onChange={setTone}
                />
                <SelectPicker<string>
                  block
                  aria-label="Sort products"
                  searchable={false}
                  cleanable={false}
                  placement="autoVerticalEnd"
                  value={sort}
                  data={['Featured', 'Lowest price', 'Highest price'].map(value => ({
                    label: value,
                    value
                  }))}
                  onChange={next => {
                    if (next) sortBy(next);
                  }}
                />
              </div>
            </div>
            <div className="grid">
              {listed.map(p => (
                <article key={p.id}>
                  <button className="object" aria-label={p.name} onClick={() => show(p)}>
                    <div className="image">
                      <ObjectArt id={p.id} color={color(p)} />
                      <LuArrowUpRight />
                      {available(shop, { id: p.id, color: color(p), qty: 1 }) === 0 && (
                        <span className="sold">Sold out · {color(p)}</span>
                      )}
                    </div>
                    <div className="between">
                      <b>{p.name}</b>
                      <span>${p.price}</span>
                    </div>
                  </button>
                  {save(p)}
                  <div className="between meta">
                    <span>{p.category}</span>
                    <Swatches p={p} value={color(p)} pick={c => pick(p, c)} />
                  </div>
                </article>
              ))}
            </div>
            {!listed.length && (
              <div className="empty">
                {view === 'Saved' && !shop.saved.length
                  ? 'Save an object with the heart on its card.'
                  : 'No objects match these filters.'}
                {view === 'Saved' && shop.saved.length ? (
                  <button onClick={() => browse('Saved')}>Clear filters</button>
                ) : (
                  <button onClick={() => browse('Shop')}>Show all objects</button>
                )}
              </div>
            )}
          </>
        )}
        <footer className="between">
          Forma Studio <span>Demo store · USD</span>
        </footer>
      </main>
      {selected && line && (
        <Modal open onClose={() => show(null)} size={850} className="details">
          <Modal.Header>
            <Modal.Title>Object details</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="detail">
              <div className="image">
                <ObjectArt {...line} />
                {save(selected)}
              </div>
              <div>
                <small>{selected.category}</small>
                <h2>{selected.name}</h2>
                <strong>${selected.price}</strong>
                <p>{selected.story}</p>
                <div className="between">
                  <b>Color · {line.color}</b>
                  <Swatches p={selected} value={line.color} pick={c => pick(selected, c)} />
                </div>
                <dl>
                  <dt>Material</dt>
                  <dd>{selected.material}</dd>
                  <dt>Size</dt>
                  <dd>{selected.size}</dd>
                </dl>
                <p>
                  {left > 0
                    ? left + ' available'
                    : qty
                      ? 'All available units in your bag'
                      : 'Sold out'}
                </p>
                <Button
                  block
                  appearance="primary"
                  disabled={left < 1}
                  onClick={() => {
                    setShop(update(shop, { ...line, qty: qty + 1 }));
                    show(null);
                    open(true);
                  }}
                >
                  Add to bag <LuShoppingBag />
                </Button>
              </div>
            </div>
          </Modal.Body>
        </Modal>
      )}
      {bag && (
        <Purchase
          shop={shop}
          setShop={setShop}
          close={orders => {
            open(false);
            if (orders) browse('Orders');
          }}
        />
      )}
    </>
  );
}
