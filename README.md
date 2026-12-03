# EasyBuy

EasyBuy is a simple online shopping project built with React and Vite. The frontend currently includes a product catalog, search and category filters, a shopping cart, demo sign-in and registration forms, and an order history.

## Run the frontend

```sh
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Current development phase

The first phase is a frontend prototype. Product data, cart contents, the demo user, and orders are held in React state in the browser, so they reset when the page is refreshed. Authentication and checkout are not secure or connected to a database yet. The later backend phases will replace this temporary state with Express APIs and MongoDB storage.

## Available checks

```sh
npm run lint
npm run build
```
