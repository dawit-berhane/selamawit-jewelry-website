# Selamawit Gold & Diamonds — website prototype

A showroom catalog site (no online checkout). Customers browse diamonds and gold,
then call, WhatsApp or visit the shop.

## Preview on your computer

**Option A (quickest):** double-click `index.html` to open it in your browser.

**Option B (recommended, behaves like the real site):** open a terminal in this folder and run

```
python3 -m http.server 8000
```

(on Windows: `python -m http.server 8000`), then open http://localhost:8000.
Press `Ctrl + C` in the terminal to stop it.

## Pages

| File | Page |
|------|------|
| `index.html` | Home |
| `catalog.html` | Diamonds / Gold catalog with filters (`?c=diamond` or `?c=gold`) |
| `product.html` | Product detail (`?id=d-101`) |
| `visit.html` | Visit us: address, hours, map, about |
| `contact.html` | Contact form that opens WhatsApp with the message filled in |

## Where to edit things

- **Shop details** (phone, WhatsApp, address, hours, map, social links): `js/config.js`
- **Products**: `js/products.js`. Each piece has a name, collection (`diamond` or `gold`),
  type, price (`null` shows "Call for price") and details.
- **Photos**: put image files in `images/` and list them on the product, e.g.
  `images: ["images/d-101-front.jpg", "images/d-101-side.jpg"]`.
  Square photos (1200×1200) look best. Without photos a placeholder drawing is shown.
- **Text and translations**: `js/i18n.js`. English is complete; Amharic (`am`) and
  Tigrinya (`ti`) currently translate only the menu and fall back to English elsewhere.
- **Colors and fonts**: top of `css/style.css`.
- **Logo**: `images/logo.png` (cropped from your logo photo). Real photos already used: `diamond-heart-set.jpg`, `gold-greek-key-bangle.jpg`, `traditional-gold-set.jpg`.
