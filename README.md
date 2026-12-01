# 📱 Mobile Vend

**A second-hand mobile phone marketplace.** Sellers list their used phones, buyers browse by brand, book a phone and pay online, and admins keep the marketplace clean.

[![Deploy to GitHub Pages](https://github.com/Mashud05052001/Mobile_resale_client_side/actions/workflows/deploy.yml/badge.svg)](https://github.com/Mashud05052001/Mobile_resale_client_side/actions/workflows/deploy.yml)

| | Link |
|---|---|
| 🌐 Live site (GitHub Pages) | https://mashud05052001.github.io/Mobile_resale_client_side/ |
| 🔥 Live site (Firebase) | https://mobile-vend-d2cd3.web.app/ |
| 🖥️ Server repository | https://github.com/Mashud05052001/Mobile_resale_server_side |

---

## Table of contents

- [Demo accounts](#demo-accounts)
- [Features](#features)
- [User roles](#user-roles)
- [Tech stack](#tech-stack)
- [Pages and routes](#pages-and-routes)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Available scripts](#available-scripts)
- [Deployment](#deployment)
- [Author](#author)

---

## Demo accounts

Try the live site with these ready-made accounts. All of them use the password **`MobileVend#2026`**.

| Role | Email | Name | What to try |
|---|---|---|---|
| 🛡️ Admin | `mv.admin@example.com` | Mobile Vend Admin | Verify sellers, manage buyers and sellers, handle reported items |
| 🏪 Seller (verified) | `mv.seller1@example.com` | Rahim Traders | Add, promote and delete phones; see your buyers |
| 🏪 Seller (verified) | `mv.seller2@example.com` | Karim Mobile House | Same as above |
| 🏪 Seller | `mv.seller3@example.com` | Nusrat Gadgets | An unverified seller (no verified badge) |
| 🛒 Buyer | `mv.buyer1@example.com` | Tanvir Ahmed | Book phones, use the wishlist, pay, report listings |
| 🛒 Buyer | `mv.buyer2@example.com` | Farhana Islam | Same as above |

**Test payment:** payments run in demo mode, so no real money is charged. Use card `4242 4242 4242 4242`, any future expiry date (e.g. `12/30`) and any 3-digit CVC.

> These are shared demo accounts on a public site, so their data may change as people try them.

---

## Features

**Browsing**
- Home page with an animated banner, **advertised (promoted) phones**, top brand categories, an FAQ and a complaint section
- Browse all phones, or filter them by brand category
- Product details page with image zoom, condition, original vs. selling price, usage time, location and the seller's info
- **Verified seller** badge on phones from sellers an admin has verified

**Accounts and security**
- Sign up and log in with email and password, **Google** or **GitHub** (Firebase Authentication)
- Password reset by email
- Choose to join as a **buyer** or a **seller** at sign-up
- JWT issued by the server and sent with every protected request
- Role-based private routes for buyers, sellers and admins

**Buying**
- Book a phone through a booking modal (your phone number and a meet-up location)
- **Wishlist** for saving phones for later
- **Report** a suspicious listing to the admins
- Online payment with **Stripe**, or a built-in **demo payment mode** (test card `4242 4242 4242 4242`) when Stripe isn't configured

**Selling**
- Add a product with a photo (resized in the browser and stored by the server), condition, prices, usage time and reason for selling
- Sort phones by price
- Manage your listings: see their sale status, delete them, or **advertise** them on the home page
- See the buyers who booked your phones

**Admin**
- View and delete buyers and sellers
- **Verify** sellers
- Review and remove reported items

---

## User roles

| Role | Can do |
|---|---|
| **Buyer** | Browse, book, wishlist, report and pay for phones; view their orders |
| **Seller** | Everything a visitor can, plus add, advertise and manage their own phones and see their buyers |
| **Admin** | Manage all buyers and sellers, verify sellers, handle reported items |

---

## Tech stack

| Area | Tools |
|---|---|
| Framework | [React 18](https://react.dev/) (Create React App) |
| Routing | [React Router v6](https://reactrouter.com/) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) + [daisyUI](https://daisyui.com/) |
| Data fetching | [TanStack React Query](https://tanstack.com/query), Axios, Fetch |
| Forms | [React Hook Form](https://react-hook-form.com/) |
| Authentication | [Firebase Auth](https://firebase.google.com/docs/auth) (email, Google, GitHub) + JWT |
| Payments | [Stripe](https://stripe.com/) (`@stripe/react-stripe-js`) |
| Image hosting | Images are stored in MongoDB by the server (`/images`) |
| UI extras | Lottie animations, React Icons, React Hot Toast, SweetAlert2, image zoom, typewriter effect, date-fns |
| Hosting | GitHub Pages (via GitHub Actions) and Firebase Hosting |

**Backend** (separate repo): Node.js, Express, MongoDB, JWT, Stripe, hosted on Vercel.

---

## Pages and routes

| Path | Page | Access |
|---|---|---|
| `/` | Home | Public |
| `/blogs` | Blogs | Public |
| `/authentications/login` | Login | Public |
| `/authentications/signup` | Sign up | Public |
| `/categories` | All phones | Public |
| `/categories/:id` | Phones in one brand category | Logged in |
| `/categories/singlePhone/:id` | Phone details | Logged in |
| `/dashboard/orders` | My orders | Logged in |
| `/dashboard/wishlist` | My wishlist | Logged in |
| `/dashboard/addProduct` | Add a product | Seller |
| `/dashboard/products` | My products | Seller |
| `/dashboard/buyers` | My buyers | Seller |
| `/dashboard/allSeller` | All sellers | Admin |
| `/dashboard/allBuyer` | All buyers | Admin |
| `/dashboard/reportedItems` | Reported items | Admin |

---

## Project structure

```
src/
├── Context/          # UserContext: Firebase auth state and auth helpers
├── CustomHook/       # useJwtToken, useRole, useAuser
├── Firebase/         # Firebase app initialisation
├── Outlet/           # Layouts: Main, Authentications, Categories, Dashboard
├── Pages/
│   ├── Authentication/   # Login, Signup
│   ├── Blogs/
│   ├── Categories/       # All products, single category, single product + booking modal
│   ├── Dashboard/        # Admin, Buyer and Seller pages, Stripe payment
│   └── Home/             # Banner, advertised items, categories, FAQ, complaints
├── Routes/           # Router + PrivateRouter, PrivateSeller, PrivateAdmin guards
├── Shared/           # Navbar, Footer, loaders, modals, error page, phone cards
└── media/            # Images and Lottie animation JSON
```

---

## Getting started

**Prerequisites:** Node.js 18 or newer and npm.

```bash
# 1. Clone the repository
git clone https://github.com/Mashud05052001/Mobile_resale_client_side.git
cd Mobile_resale_client_side

# 2. Install dependencies
#    (--legacy-peer-deps is needed because react-image-zooom declares a React 17 peer)
npm install --legacy-peer-deps

# 3. Copy .env.example to .env and fill it in (see below)

# 4. Start the development server
npm start
```

The app opens at http://localhost:3000.

---

## Environment variables

For local development, copy [.env.example](.env.example) to `.env` and fill it in:

```env
# Firebase (Project settings → General → Your apps → Web app config)
REACT_APP_apiKey=your_firebase_api_key
REACT_APP_authDomain=your_project.firebaseapp.com
REACT_APP_projectId=your_project_id
REACT_APP_storageBucket=your_project.appspot.com
REACT_APP_messagingSenderId=your_sender_id
REACT_APP_appId=your_app_id

# Backend API
REACT_APP_server_url=https://server-side-mobile-vend.vercel.app

# "demo" skips loading Stripe when the server runs in demo payment mode
REACT_APP_PAYMENT_MODE=demo

# Only for real Stripe payments: your Stripe publishable key
# REACT_APP_pk=pk_test_xxxxxxxxxxxxxxxx
```

`.env` is not committed. The GitHub Pages build reads the same values from **repository variables** (Settings → Secrets and variables → Actions → Variables), named in upper case, e.g. `REACT_APP_APIKEY`, `REACT_APP_SERVER_URL`.

> Everything prefixed with `REACT_APP_` is bundled into the browser build, so never put server secrets here.

---

## Available scripts

| Command | What it does |
|---|---|
| `npm start` | Runs the app in development mode |
| `npm run build` | Creates a production build in `build/` |
| `npm test` | Runs the test runner |

---

## Deployment

### GitHub Pages (automatic)

Every push to `main` runs the [Deploy to GitHub Pages](.github/workflows/deploy.yml) workflow, which:

1. Installs dependencies and builds the app with `PUBLIC_URL` set to the repository path
2. Copies `index.html` to `404.html` so links like `/dashboard/orders` work on refresh
3. Publishes the `build/` folder to GitHub Pages

You can also run it by hand from the **Actions** tab → **Deploy to GitHub Pages** → **Run workflow**.

For login to work on GitHub Pages, `mashud05052001.github.io` must be listed under **Firebase Console → Authentication → Settings → Authorized domains**.

### Firebase Hosting (manual)

```bash
npm install -g firebase-tools
firebase login
npm install --legacy-peer-deps
npm run build
firebase deploy
```

---

## Author

**Mashudur Rahman Mahi**

- [GitHub](https://github.com/Mashud05052001)
- [Facebook](https://www.facebook.com/profile.php?id=100011564174412)
- [Instagram](https://www.instagram.com/m_r_mahi_05_/)
