import { Button, Drawer, Input, SegmentedControl, Progress } from 'rsuite';
import {
  LuTruck,
  LuStore,
  LuMinus,
  LuPlus,
  LuArrowRight,
  LuTrash2,
  LuCheck,
  LuArrowLeft
} from 'react-icons/lu';
import { useState } from 'react';
import {
  available,
  checkout,
  delivery,
  freeDelivery,
  Line,
  Order,
  product,
  Shop,
  subtotal,
  update
} from './model';
import { ObjectArt } from './ObjectArt';

export function Summary({ lines, shipping }: { lines: Line[]; shipping: number }) {
  const amount = subtotal(lines);
  return (
    <div className="summary">
      <div className="between">
        Subtotal<span>${amount}</span>
      </div>
      <div className="between">
        Shipping<span>{shipping ? '$' + shipping : 'Free'}</span>
      </div>
      <div className="between">
        <b>Total</b>
        <b>${amount + shipping}</b>
      </div>
    </div>
  );
}
export function Items({
  lines,
  edit
}: {
  lines: Line[];
  edit?: { shop: Shop; setShop: (s: Shop) => void };
}) {
  return (
    <>
      {lines.map(l => {
        const p = product(l.id);
        const change = (qty: number) => edit?.setShop(update(edit.shop, { ...l, qty }));
        return (
          <div className="line" key={l.id + l.color}>
            <div className="image">
              <ObjectArt {...l} />
            </div>
            <div className="info">
              <div className="between">
                <b>{p.name}</b>
                <b>${p.price * l.qty}</b>
              </div>
              <small>
                {l.color} · ${p.price} each
              </small>
              {edit ? (
                <div className="between">
                  <div className="quantity">
                    <button
                      aria-label={'Decrease ' + p.name}
                      disabled={l.qty === 1}
                      onClick={() => change(l.qty - 1)}
                    >
                      <LuMinus />
                    </button>
                    {l.qty}
                    <button
                      aria-label={'Increase ' + p.name}
                      disabled={l.qty >= available(edit.shop, l)}
                      onClick={() => change(l.qty + 1)}
                    >
                      <LuPlus />
                    </button>
                  </div>
                  <button
                    className="icon"
                    aria-label={'Remove ' + p.name}
                    onClick={() => change(0)}
                  >
                    <LuTrash2 />
                  </button>
                </div>
              ) : (
                <p>Qty {l.qty}</p>
              )}
            </div>
          </div>
        );
      })}
    </>
  );
}
export function Purchase({
  shop,
  setShop,
  close
}: {
  shop: Shop;
  setShop: (s: Shop) => void;
  close: (orders?: boolean) => void;
}) {
  const [step, go] = useState<'Bag' | 'Checkout' | 'Confirmed'>('Bag');
  const [method, ship] = useState<Order['method']>('Delivery');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const amount = subtotal(shop.bag);
  const cost = method === 'Pickup' ? 0 : delivery(amount);
  return (
    <Drawer open size={470} onClose={() => close()} backdrop="static" className="purchase">
      <Drawer.Header>
        <Drawer.Title>{step === 'Bag' ? 'Shopping bag' : step}</Drawer.Title>
      </Drawer.Header>
      <Drawer.Body>
        {step === 'Bag' ? (
          shop.bag.length ? (
            <>
              <Items lines={shop.bag} edit={{ shop, setShop }} />
              <div className="perk" role="status">
                {method === 'Pickup' ? (
                  'Free pickup at Forma Studio.'
                ) : (
                  <>
                    {cost
                      ? 'Add $' + (freeDelivery - amount) + ' for free delivery.'
                      : 'Your order qualifies for free delivery.'}
                    <Progress
                      aria-label="Free delivery progress"
                      percent={Math.min(100, (amount * 100) / freeDelivery)}
                      strokeWidth={5}
                      strokeColor="var(--accent)"
                      trailColor="var(--line)"
                      showInfo={false}
                    />
                  </>
                )}
              </div>
              <Summary lines={shop.bag} shipping={cost} />
              <Button block appearance="primary" onClick={() => go('Checkout')}>
                Checkout <LuArrowRight />
              </Button>
              <button className="secondary" onClick={() => close()}>
                Continue shopping
              </button>
            </>
          ) : (
            <div className="empty">
              Your bag is empty.<button onClick={() => close()}>Back to the shop</button>
            </div>
          )
        ) : step === 'Checkout' ? (
          <form
            onSubmit={e => {
              e.preventDefault();
              const next = checkout(shop, method);
              if (next !== shop) {
                setShop(next);
                go('Confirmed');
              }
            }}
          >
            <button type="button" onClick={() => go('Bag')}>
              <LuArrowLeft /> Edit bag
            </button>
            <h3>How would you like your order?</h3>
            <SegmentedControl
              block
              className="methods"
              aria-label="Fulfillment method"
              value={method}
              onChange={next => {
                if (next === 'Pickup' || next === 'Delivery') ship(next);
              }}
              data={[
                {
                  value: 'Delivery',
                  label: (
                    <>
                      <LuTruck /> Delivery
                    </>
                  )
                },
                {
                  value: 'Pickup',
                  label: (
                    <>
                      <LuStore /> Pickup
                    </>
                  )
                }
              ]}
            />
            <p className="hint">
              {method === 'Pickup'
                ? 'Collect at Forma Studio · 24 Oak Street, Portland, OR.'
                : 'Standard delivery in 3–5 business days.'}
            </p>
            <div className="address">
              <label>
                Full name
                <Input
                  value={name}
                  onChange={setName}
                  required
                  pattern=".*\S.*"
                  autoComplete="name"
                  placeholder="Alex Morgan"
                />
              </label>
              <label>
                Email
                <Input
                  value={email}
                  onChange={setEmail}
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="alex@example.com"
                />
              </label>
              {method === 'Delivery' && (
                <label>
                  Delivery address
                  <Input
                    value={address}
                    onChange={setAddress}
                    required
                    pattern=".*\S.*"
                    autoComplete="street-address"
                    placeholder="Street, city, state and ZIP"
                  />
                </label>
              )}
            </div>
            <Summary lines={shop.bag} shipping={cost} />
            <p className="hint">Demo only. Use sample details. No charges, emails or shipments.</p>
            <Button block type="submit" appearance="primary">
              Place demo order
            </Button>
          </form>
        ) : (
          <div className="confirmation">
            <LuCheck size={36} />
            <h2>Order #{shop.orders[0].id}</h2>
            <p>Demo order confirmed · {method}</p>
            <Items lines={shop.orders[0].lines} />
            <Summary lines={shop.orders[0].lines} shipping={shop.orders[0].shipping} />
            <Button block appearance="primary" onClick={() => close(true)}>
              View orders
            </Button>
          </div>
        )}
      </Drawer.Body>
    </Drawer>
  );
}
