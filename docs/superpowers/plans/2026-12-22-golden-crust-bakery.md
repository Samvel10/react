# Golden Crust Bakery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished, responsive frontend-only bakery e-commerce SPA with working catalog, product details, favorites, cart, local demo authentication, checkout, and order confirmation flows.

**Architecture:** Use a Vite React SPA with React Router for pages, Redux Toolkit for cart and favorites shared state, and an `AuthContext` for local demo account/session behavior. Product data stays in a small local module; browser persistence is handled through focused LocalStorage helpers and Redux slice hydration. The visual system is built with a single global stylesheet plus small page/component styles so the UI remains easy for a React student to explain.

**Tech Stack:** React, JavaScript, Vite, React Router DOM, Redux Toolkit, React Redux, Vitest, CSS, LocalStorage.

**Spec:** User-provided Golden Crust Bakery frontend requirements in the current conversation.

## Global Constraints

- Frontend-only; no backend, database, API server, Firebase, Supabase, or external authentication service.
- Use JavaScript, Vite, React Router DOM, Redux Toolkit, React Redux, React Hooks, CSS, and LocalStorage.
- Use clean, understandable components appropriate for a college React project.
- Keep authentication explicitly limited to a local educational demo; do not imply secure password storage.
- All routes, navigation links, buttons, search, filters, cart controls, favorites, forms, and checkout actions must be functional.
- Responsive layout must work across desktop, tablet, and mobile without horizontal overflow.

## Review Focus

- Refresh persistence: cart, favorites, registered demo accounts, and logged-in session should survive reloads.
- Protected navigation: checkout and account actions should redirect unauthenticated users to login and return them to the intended flow.
- Empty and invalid states: empty cart/favorites and invalid login/register/checkout fields should have clear, usable feedback.
- Derived totals: quantity changes, removal, and clear-cart actions should update totals immediately and never create negative quantities.
- Responsive interaction: mobile navigation, product grids, forms, and controls should remain usable at narrow widths.

## Design

### Approaches considered

1. **Single-page component with conditional sections** — quickest to start, but weak for the required dynamic product route and browser navigation.
2. **React Router pages with Redux and context** — separates the required flows cleanly, keeps shared state explicit, and remains simple enough for a student project. **Recommended and selected.**
3. **External component/UI framework** — could speed up styling, but adds visual defaults and dependency weight that work against the custom bakery identity.

### Selected design

- Warm cream background, dark cocoa text, gold accent, editorial serif display type paired with a clean sans-serif body, rounded product cards, and image-forward product presentation.
- Shared shell: sticky header with active `NavLink` states and cart/favorites count badges, route outlet, and a compact footer.
- Pages: `Home`, `Shop`, `ProductDetails`, `Favorites`, `Cart`, `Checkout`, `OrderSuccess`, `Login`, `Register`, and `Account`.
- State: `cartSlice` stores line items and quantity operations; `favoritesSlice` stores product IDs; both hydrate and persist via LocalStorage. `AuthContext` stores demo accounts and current session.
- Product data: 15 curated bakery products with remote Unsplash image URLs, category, price, description, and featured/popular flags.

## File Map

- Create: `package.json`, `vite.config.js`, `index.html`
- Create: `src/main.jsx`, `src/App.jsx`
- Create: `src/data/products.js`, `src/utils/storage.js`, `src/utils/formatters.js`, `src/utils/validation.js`
- Create: `src/app/store.js`, `src/features/cart/cartSlice.js`, `src/features/favorites/favoritesSlice.js`
- Create: `src/context/AuthContext.jsx`
- Create: `src/components/Layout.jsx`, `src/components/Header.jsx`, `src/components/Footer.jsx`, `src/components/ProductCard.jsx`, `src/components/ProductGrid.jsx`, `src/components/QuantityControl.jsx`, `src/components/ProtectedRoute.jsx`, `src/components/EmptyState.jsx`
- Create: `src/pages/Home.jsx`, `src/pages/Shop.jsx`, `src/pages/ProductDetails.jsx`, `src/pages/Favorites.jsx`, `src/pages/Cart.jsx`, `src/pages/Checkout.jsx`, `src/pages/OrderSuccess.jsx`, `src/pages/Login.jsx`, `src/pages/Register.jsx`, `src/pages/Account.jsx`, `src/pages/NotFound.jsx`
- Create: `src/styles/index.css`
- Create: `src/test/setup.js`, `src/utils/validation.test.js`, `src/features/cart/cartSlice.test.js`
- Modify: `README.md`, `.gitignore`

## Task 1: Scaffold and state foundations

- [ ] Create Vite package manifest and install runtime/test dependencies.
- [ ] Add product data, storage helpers, formatters, validation helpers, Redux store, cart slice, favorites slice, auth context, and entry point.
- [ ] Write failing unit tests for validation and cart reducers; run them RED.
- [ ] Implement the minimal helpers/slices; run unit tests GREEN.
- [ ] Commit the foundation.

## Task 2: Shared shell and catalog experience

- [ ] Create layout, header, footer, product card/grid, quantity control, empty state, home, shop, product details, not-found, and global styles.
- [ ] Add the complete route table and active navigation.
- [ ] Run the unit suite and Vite build; fix failures.
- [ ] Commit the catalog experience.

## Task 3: Favorites, cart, account, checkout, and order flow

- [ ] Create favorites, cart, checkout, order success, login, register, account, and protected route pages.
- [ ] Wire form validation, local authentication, route protection, checkout order generation, and clear-cart behavior.
- [ ] Run unit tests and production build; fix failures.
- [ ] Commit the complete user flows.

## Task 4: Browser verification and delivery

- [ ] Start the Vite dev server and verify main navigation and user flows in a browser when available.
- [ ] Run the final production build and inspect the working tree.
- [ ] Update README with run instructions and implemented routes.
- [ ] Push the feature branch to GitHub and report the branch and verification results.
