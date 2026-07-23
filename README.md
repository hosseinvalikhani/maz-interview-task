# MAZ Technical Task

This project is a modern frontend application built with Nuxt 4, Vue 3, Tailwind CSS 4, and TypeScript. It provides a product catalog where users can browse products and view detailed information for each item. The application is powered by the Fake Store API and demonstrates a scalable frontend architecture with reusable UI components, type-safe development, skeleton loading states, and error handling. The project follows a component-based architecture and uses composables to keep API logic maintainable.

## Features

### Core Functionality

- **Products Page**: Browse products in a responsive grid layout.
- **Product Details**: View detailed product information, including the title, image, description, category, price, rating, and count.
- **Search & Filter**: Search products by title and filter them by category. The search button is disabled when the search input is empty.
- **Sorting Options**: Sort products by rating or count in ascending or descending order.

### User Experience

- **Initial Page Loader**: Displays a circular loading animation during the initial application load to provide visual feedback while the app is initializing.
- **Skeleton Loading**: Displays skeleton placeholders while product data is being fetched.
- **Error Handling**: Provides clear error states with retry functionality when data cannot be loaded.
- **Responsive Design**: Delivers a fully responsive layout optimized for mobile, tablet, and desktop devices.

### Technical Features

- **Type Safety**: Built with TypeScript for improved reliability and maintainability.
- **Composable Architecture**: Encapsulates API logic in reusable composables.
- **Request State Handling**: Manages loading, success, empty, and error states throughout the application.
- **Image Optimization**: Uses Nuxt Image for optimized image loading.
- **Responsive Design**: Built with Tailwind CSS 4 using a mobile-first approach.

## Project Structure

```text
.
├── app
│   ├── assets
│   │   └── css
│   │       └── main.css              # Global styles and Tailwind CSS entry
│   ├── components
│   │   ├── base                      # Reusable base UI components
│   │   ├── icons                     # SVG icon components
│   │   └── layout                    # Shared layout components
│   ├── composables                   # Reusable composables and API logic
│   ├── data                          # Static data and constants
│   ├── layouts                       # Nuxt layouts
│   ├── pages                         # File-based application routes
│   │   ├── Products                  # Product-related pages
│   │   │   ├── [id]
|   │   │   │   └── index.vue           # Product details page (/Products/:id)
|   │   │   └── index.vue               # Product listing page (/Products)
│   │   └── index.vue                 # Home page
│   ├── types                         # TypeScript type definitions
│   ├── app.vue                       # Root application component
│   └── error.vue                     # Custom error page
├── public                            # Static assets
├── nuxt.config.ts                    # Nuxt configuration
├── package.json                      # Project dependencies and scripts
├── tsconfig.json                     # TypeScript configuration
└── README.md                         # Project documentation
```

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/hosseinvalikhani/maz-interview-task.git
cd maz-interview-task
```

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

## Notes & Assumptions

- **API Limitation:** The Fake Store API does not provide product quantity. Wherever the application displays a product count, it refers to the review count (`rating.count`) returned by the API.
- **Mobile Design:** Some screens did not include dedicated mobile designs. Responsive layouts for these screens were implemented based on frontend best practices and development experience.
- **Font Availability:** The Yekan Bakh font was not available during development. Minor spacing adjustments were made where necessary to maintain a consistent layout.

## Potential Improvements

- Image Magnifier on Product Details
- Mobile Menu Implementation
- Yekan Bakh Font Integration
