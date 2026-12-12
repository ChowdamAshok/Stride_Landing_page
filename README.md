# STRIDE X — Interactive Sneaker Store

🚀 **Live Website:** [https://chowdamashok.github.io/Stride_Landing_page/](https://chowdamashok.github.io/Stride_Landing_page/)

A responsive sneaker storefront built with vanilla HTML, CSS and JavaScript. It includes an immersive landing page, product collection, product details, size selection, wishlist, cart, coupon codes and a demo checkout flow.

## Highlights
- Transparent-background sneaker product cutouts used across the hero, product cards, product details and cart.
- Interactive product cards with pointer tilt, hover lift and quick-add size controls.
- Product detail gallery with selectable views, size selection and quantity controls.
- Shopping cart and wishlist persisted with `localStorage`.
- Search, category filters and price/rating sorting.
- Responsive navigation and reduced-motion accessibility support.

## Run locally
1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Start a local server (recommended):

   ```bash
   npx serve .
   ```

4. Open the local URL printed in the terminal.

You can also open `index.html` directly, but a local server is recommended for consistent asset loading.

## Project structure
```text
STRIDE-X/
├── index.html
├── style.css
├── pages.css
├── script.js
├── app.js
└── shoes/
    ├── velocity.png
    ├── inferno.png
    ├── volt.png
    ├── hyper.png
    ├── arctic.png
    ├── phantom.png
    ├── sunset.png
    └── mint.png
```

## Important demo limitations
This is a front-end demo. Cart and wishlist data are stored in the browser. Checkout validates the form and creates a local demo order; it does not connect to a backend, inventory service, email provider or real payment gateway. Product photos currently use a shared generated transparent sneaker cutout across the catalogue; replace each file in `shoes/` with its own transparent product photo to give every SKU a unique appearance.

## Technologies
- HTML5
- CSS3 (responsive layouts, transitions and animations)
- Vanilla JavaScript
- SVG and Canvas effects
- Browser `localStorage`
