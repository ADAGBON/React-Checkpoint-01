# React Checkpoint 01 — Product Card

A GoMyCode React fundamentals checkpoint that demonstrates JSX, component composition, and React Bootstrap styling.

## What It Does

Displays a product card built from four isolated React components, followed by a personalised greeting that conditionally renders an avatar image.

## Project Structure

```
src/
├── index.js              Entry point — mounts the React app
├── App.js                Root component — assembles the card and greeting
├── App.css               Custom styles (glassmorphism + gold accents)
├── product.js            Product data object (name, price, description, image)
└── components/
    ├── Name.js           Displays the product name
    ├── Price.js          Displays the product price
    ├── Description.js    Displays the product description
    └── Image.js          Displays the product image
```

## Getting Started

**Prerequisites:** Node.js 14+

```bash
# Install dependencies
npm install

# Start the development server
npm start
```

The app will open at `http://localhost:3000`.

## Concepts Covered

- Creating a React app and defining a root component in `App.js`
- Exporting and importing a JSON data object across multiple files
- Building single-responsibility components (`Name`, `Price`, `Description`, `Image`)
- Composing components inside a parent (`App.js`)
- Conditional rendering — greeting message and avatar only appear when `firstName` is set
- Styling with React Bootstrap and custom CSS

## Conditional Greeting

In `App.js`, a `firstName` variable controls the greeting displayed below the card:

```js
const firstName = "Lawrence";
// → "Hello, Lawrence!" + avatar image

const firstName = "";
// → "Hello, there!" (no image)
```

## Tech Stack

| Package | Purpose |
|---|---|
| React 19 | UI library |
| react-scripts | Dev server and build tooling |
| react-bootstrap | Bootstrap components for React |
| bootstrap | Base CSS styles |

## Author

Lawrence Adagbon — GoMyCode
