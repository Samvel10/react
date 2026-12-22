# Armenian and English Translation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a complete English/Armenian language experience to Golden Crust Bakery with a persistent language switch and translated UI/product content across every route.

**Architecture:** Add a small `LanguageContext` with `useLanguage()` and a `t(key, values)` translator backed by one English and one Eastern Armenian dictionary. Product data will remain structurally stable and receive localized display fields through a helper, while filtering continues to use stable English category keys. The header language switch will update the document language, persist the choice in LocalStorage, and re-render all screens without duplicating pages.

**Tech Stack:** React Context, React Hooks, JavaScript, LocalStorage, Vitest, existing Vite/React/Redux application.

**Spec:** User request: “add full translation for armenian also must be engleash”.

## Global Constraints

- English must remain available and be the default language.
- Armenian must use Eastern Armenian, reformed orthography, natural wording, and Armenian punctuation.
- Translate all visible navigation, labels, buttons, headings, descriptions, validation messages, empty states, account copy, checkout copy, footer copy, product names, categories, and product descriptions.
- Persist the selected language in LocalStorage and update the document language attribute.
- Do not duplicate route components or add an external i18n dependency for this small educational project.

## Review Focus

- Refresh persistence: selected language remains active after a reload.
- Coverage: no user-visible English-only copy remains when Armenian is selected, including product cards and validation errors.
- Dynamic values: prices, quantities, names, order numbers, and user names remain correct inside translated sentences.
- Stable behavior: search, sorting, category filtering, cart, favorites, authentication, and checkout continue to work in both languages.
- Typography/layout: Armenian strings should wrap naturally without horizontal overflow or broken controls.

## Design

### Approaches considered

1. Duplicate every page into English and Armenian components — clear at first, but doubles maintenance and risks behavior drift.
2. Add a small local dictionary and language context — keeps one component tree, is understandable to a React student, and supports the required persistence. **Selected.**
3. Add a full third-party i18n framework — powerful but unnecessary dependency weight for a two-language frontend-only college project.

### Selected design

- `src/i18n/translations.js` contains `en` and `hy` dictionaries plus product/category translations.
- `src/context/LanguageContext.jsx` exposes `{ language, setLanguage, toggleLanguage, t, localizeProduct, categoryLabel }` and persists `golden-crust-language`.
- `src/components/LanguageSwitch.jsx` is placed in the header and shows `EN` / `ՀԱՅ`.
- Components and pages call `t()` for all visible copy; product cards/details call `localizeProduct()` for data-driven text.
- Validation helpers return stable error keys; login/register/checkout pages translate those keys, so errors work in both languages.

## Files

- Create: `src/i18n/translations.js`, `src/context/LanguageContext.jsx`, `src/components/LanguageSwitch.jsx`, `src/i18n/translations.test.js`
- Modify: `src/main.jsx`, `src/components/Header.jsx`, `src/components/Footer.jsx`, `src/components/ProductCard.jsx`, `src/components/ProductGrid.jsx`, `src/components/EmptyState.jsx`, `src/pages/*.jsx`, `src/utils/validation.js`, `src/utils/validation.test.js`, `src/styles/index.css`, `README.md`, `docs/SETUP_LOG.md`

## Task 1: Translation foundation

- [ ] Write failing tests for English/Armenian lookup and localized product fields.
- [ ] Implement dictionaries, language context, product/category localization, and language switch.
- [ ] Update validation helpers to return stable error keys while retaining behavior.
- [ ] Run translation and existing tests; commit the foundation.

## Task 2: Localize all screens

- [ ] Replace hardcoded visible copy in shared components and every page with `t()` calls.
- [ ] Translate product cards, filters, dynamic details, forms, errors, empty states, account, checkout, and order success.
- [ ] Add Armenian typography/layout adjustments and connect the provider in `main.jsx`.
- [ ] Run tests and production build; commit the completed bilingual UI.

## Task 3: Verify and publish

- [ ] Check the final build and working tree.
- [ ] Update README with bilingual behavior and language persistence.
- [ ] Push the new feature branch to GitHub.
