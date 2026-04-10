# LuxeStay — Hotel Menu System (React)

A mobile-first hotel menu app built with React + Vite 6.2 + Tailwind CSS + Redux Toolkit.

## Tech Stack
| Tool | Version |
|---|---|
| React | 19 |
| Vite | 6.2 |
| Tailwind CSS | 3.4 |
| Redux Toolkit | 2.3 |
| React Redux | 9.2 |
| Axios | 1.7 |
| React Toastify | 10 |
| React Router DOM | 7 |

## Folder Structure
```
src/
├── app/
│   └── store.js              # Redux store
├── components/
│   ├── common/
│   │   ├── CategoryBanner.jsx
│   │   ├── MenuItemCard.jsx
│   │   └── Spinner.jsx
│   └── layout/
│       ├── TopBar.jsx
│       └── BottomNav.jsx
├── data/
│   └── menuData.js           # All static menu data
├── features/
│   ├── app/
│   │   └── appSlice.js       # Room, active tab, scan state
│   ├── cart/
│   │   └── cartSlice.js      # Cart CRUD + localStorage sync
│   ├── menu/
│   │   └── menuSlice.js      # Categories + items (async fetch)
│   ├── order/
│   │   └── orderSlice.js     # Place order (async)
│   └── roomService/
│       └── roomServiceSlice.js
├── hooks/
│   ├── useApp.js             # App-level navigation hook
│   └── useCart.js            # Cart actions + toast hook
├── pages/
│   ├── LandingPage.jsx
│   ├── ScanPage.jsx
│   ├── HomePage.jsx
│   ├── DiningPage.jsx
│   ├── MenuPage.jsx
│   ├── RoomServicePage.jsx
│   ├── CartPage.jsx
│   └── InfoPage.jsx
├── utils/
│   └── axios.js              # Axios instance + all API calls
├── App.jsx
├── index.css
└── main.jsx
```

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Notes
- All API calls are simulated via `src/utils/axios.js` with static data + delays.
- Replace simulation functions with real `axiosInstance.get/post` calls when backend is ready.
- No Redux Thunk used — only RTK's built-in `createAsyncThunk`.
- Mobile-only layout (max-width: 480px).
