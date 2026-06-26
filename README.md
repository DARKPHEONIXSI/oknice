# On Ice — Aurora Frost Edition (Frontend)

A React frontend for a figure-skating journal & shop with a glassmorphism Aurora Frost theme.

## Tech Stack
- React 19
- React Router 7
- Tailwind CSS 3 + shadcn/ui (Radix primitives)
- Lucide React icons
- CRACO build wrapper

## Pages
- `/` Journal (home with hero + blog feed)
- `/post/:id` Post detail
- `/gallery` Gallery with filter + lightbox
- `/techniques` Interactive technique guide
- `/shop` Shop, `/shop/:id` Product detail
- `/checkout` and `/order-success`
- `/rules` ISU Rules accordion
- `/contact` Contact form
- `/profile` Skater profile

All data is mocked in `src/mock.js`.

## Setup

```bash
# 1. Install dependencies (use yarn)
yarn install

# 2. Start dev server
yarn start
# Opens at http://localhost:3000

# 3. Build for production
yarn build
```

## Project Structure

```
src/
├── App.js                  # Router + layout
├── App.css                 # Aurora Frost theme (glassmorphism, gradients)
├── index.css               # Tailwind + Google Fonts (Cormorant Garamond, Inter)
├── mock.js                 # All mock data (posts, gallery, products, techniques, rules)
├── components/
│   ├── Layout/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   └── ui/                 # shadcn primitives (optional, included for future use)
└── pages/
    ├── Home.jsx
    ├── PostDetail.jsx
    ├── Gallery.jsx
    ├── Techniques.jsx
    ├── Shop.jsx
    ├── Product.jsx
    ├── Checkout.jsx
    ├── OrderSuccess.jsx
    ├── ISURules.jsx
    ├── Contact.jsx
    └── Profile.jsx
```

## Environment
If you connect a backend later, set `REACT_APP_BACKEND_URL` in a `.env` file at the project root.

## Notes
- The app currently has NO backend wired in. All content lives in `src/mock.js`.
- Replace mock data with real API calls when integrating a backend.
- Fonts are loaded via Google Fonts in `src/index.css`.
