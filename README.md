# Forma · React Suite storefront

A responsive homeware shop built with React Suite 6, React 18, TypeScript and Vite. The catalog includes eight products with three color options each. All illustrations render locally as SVG.

[Open the live demo](https://rsuite-storefront-template.netlify.app/)

![Forma catalog with lighting, furniture, tableware and objects](./preview.png)

## Start locally

Use Node.js 22.12 or later and npm. Choose **Use this template** on GitHub to start your own repository, or run the example locally.

```sh
git clone https://github.com/rsuite/rsuite-storefront-template.git
cd rsuite-storefront-template
npm ci
npm run dev
```

Open [localhost:3202](http://localhost:3202).

## Try a purchase

1. Search by material, filter by category and color or sort by price. Save an object with the heart and find it under **Saved**.
2. Open the Cove lounge chair and add both Moss units to your bag. The same chair in Rose has its own stock.
3. Choose delivery or pickup. Orders of $250 or more qualify for free shipping. Use fictional contact details. Try **Edit bag** and return to checkout. Your details remain in memory until you close the drawer. Place a demo order.
4. Return to **Orders** after reloading. Open the chair again to see the sold-out color and switch to an available finish.

## Adapt it

- [App.tsx](src/App.tsx) uses [SelectPicker](https://rsuitejs.com/components/select-picker/) for sorting and color filtering. Choose a color to preview it across matching products. Selecting a different swatch clears the color filter.
- [model.ts](src/model.ts) contains the catalog, stock per color, shipping and checkout rules. Prices use whole US dollars.
- [ObjectArt.tsx](src/ObjectArt.tsx) renders each item in the chosen finish. Swap this component for your product images.
- [Purchase.tsx](src/Purchase.tsx) handles the bag, checkout form and receipt. Edit the visual theme in [styles.css](src/styles.css).

The demo saves favorites, bag lines and orders under `forma-v1` in local storage. Contact and address fields stay in memory while the checkout drawer is open and are never included in saved orders. No payment, email or shipping services are connected. Before accepting real orders, validate prices and reserve inventory on your server and integrate a payment provider. Remove `forma-v1` and reload to reset the demo.

## Verify and build

```sh
npm test
npm run lint
npm run build
npm run preview
```

The build type-checks the app and generates a static site in `dist/` for hosting at the domain root.

[MIT license](LICENSE)
