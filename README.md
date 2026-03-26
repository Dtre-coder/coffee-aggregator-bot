# Coffee Aggregator Demo

Frontend demo in Drinkit/Flowwow style for coffee shops in Yekaterinburg.

## What is included

- Multi-page structure: map, 3 cafe menus, product page, favorites page.
- Interactive map with clickable pins (Leaflet + OpenStreetMap).
- Favorites with LocalStorage persistence after page reload.
- Product configuration: size, syrup, milk, dynamic total price.
- Demo order flow: modal "Заказ оформлен (демо)" without checkout.
- Mobile-friendly responsive layout with bottom navigation.

## Run locally

Open `index.html` directly in browser or start a simple static server:

```bash
cd /Users/zloy/coffee-aggregator-html
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Main files

- `index.html` - home map and cafe cards
- `cafe-simple.html`, `cafe-duo.html`, `cafe-drinkit.html` - cafe catalogs
- `product.html` - product customizer and demo order modal
- `favorites.html` - persisted favorites list
- `app.js` - app state and interactions
- `styles.css` - visual system and responsive layout
