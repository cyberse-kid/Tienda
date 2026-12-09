# 🃏 Tienda TCG

Tienda online de cartas coleccionables (**Pokémon TCG** y **Yu-Gi-Oh!**) hecha con **Angular 21**, **Signals** y **Tailwind CSS 4**.

> Proyecto en desarrollo: el catálogo usa datos de prueba (`mock-products.ts`) mientras se conecta la API backend.

## ✨ Funcionalidades

- **Catálogo** en grilla adaptativa, con tarjetas de producto (imagen, set, precio y stock).
- **Carrito** en un panel lateral: agregar, quitar y cambiar cantidades, con totales calculados en tiempo real.
- **Persistencia del carrito** en `localStorage`, para que no se pierda al recargar la página.
- **Precios en pesos chilenos** con un pipe propio (`clp-currency`).
- **Checkout** con la vista de la pasarela de pagos (pendiente de conectar con la API).

## 🛠️ Stack

| Área | Tecnología |
|---|---|
| Framework | Angular 21 (standalone components, sin `NgModule`) |
| Estado | Angular Signals (`signal`, `computed`, `effect`) |
| Estilos | Tailwind CSS 4 |
| Tests | Vitest |

## 📁 Estructura

```
tienda/src/app/
├── components/   # navbar, hero, catalog, product-card, cart-drawer
├── pages/        # home, checkout
├── services/     # cart, catalog, product
├── models/       # tipos de datos (Product, CartItem)
├── pipes/        # formato de moneda CLP
└── data/         # catálogo de prueba
```

## 🚀 Cómo correrlo

```bash
cd tienda
npm install
npm start        # abre http://localhost:4200
npm test         # corre los tests con Vitest
```

## 🗺️ Próximos pasos

- [ ] Conectar `ProductService` con la API real usando `HttpClient`.
- [ ] Login y registro con JWT, interceptor HTTP y guard en el checkout.
- [ ] Integración con la pasarela de pagos.

---

Hecho por [Nicolás Contreras](https://cyberse-kid.github.io/landing-page/).
