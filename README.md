# Golden Crust Bakery

A polished frontend-only bakery shop built with React, Vite, Redux Toolkit, and plain CSS. Browse small-batch breads and pastries, save favorites, build a basket, create a local demo account, and simulate checkout.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite. Create a production build with `npm run build`, or run the unit tests with `npm test`.

## Pages

- `/` — bakery home page with featured and popular bakes
- `/shop` — searchable, filterable, sortable product catalog
- `/product/:id` — product details and quantity selection
- `/favorites` — saved products
- `/cart` — basket management and totals
- `/login` and `/register` — local educational demo authentication
- `/account` — current demo account and saved-state summary
- `/checkout` — validated frontend-only checkout form
- `/order-success` — simulated order confirmation

## Implementation notes

- Cart and favorites use Redux Toolkit slices and persist in LocalStorage.
- Demo accounts and the login session use LocalStorage through `AuthContext`.
- The interface is fully available in English and Eastern Armenian; use the `EN / ՀԱՅ` switch in the header. The selected language persists in LocalStorage.
- Armenian translations include navigation, product names/categories/descriptions, forms, validation, checkout, account screens, and empty states.
- No backend, database, API server, or external authentication provider is used.
- Authentication is only an educational browser demo; passwords are stored locally and are not securely protected.

## Repository

The source repository is available at [github.com/Samvel10/react](https://github.com/Samvel10/react).
