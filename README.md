# Airbnb Clone (Node.js + Express + EJS + Tailwind CSS)

A full-featured Airbnb clone built with **Node.js**, **Express.js**, **EJS**, and **Tailwind CSS**, using JSON file persistence (`data/homes.json`, `data/favourites.json`, `data/bookings.json`).

## Live Link

- **Local Server (when running locally):** http://localhost:3000
- **Public Live Deployment:** *Not deployed yet — deploy this Express app to a Node.js host (such as Render, Railway, or Fly.io) and replace this line with your public URL.*

## Features

### Guest / User Features
- **Browse & Search Homes (`/` & `/homes`)**: View registered properties in a responsive card grid and search by house name or location.
- **Home Details (`/homes/:homeId`)**: View property photos, ratings, location, nightly rate, and full description.
- **Favourites (`/favourites`)**: Save favourite homes and remove them anytime.
- **Bookings (`/bookings`)**: Reserve a stay with guest name, check-in/check-out dates, guest count, automatic total price calculation, and booking cancellation.

### Host Features
- **Add Home (`/host/add-home`)**: Register new listings with house name, price per night, location, rating, photo URL, and description.
- **Manage Host Homes (`/host/host-home-list`)**: View all listed properties with options to edit or delete.
- **Edit & Delete Homes (`/host/edit-home/:homeId`, `/host/delete-home/:homeId`)**: Update property details or remove listings (automatically cleaning up associated favourites and bookings).

## Tech Stack

- **Backend:** Node.js, Express.js
- **Templating:** EJS (`views/` & `views/partials/`)
- **Styling:** Tailwind CSS v3 (`views/input.css` -> `public/output.css`)
- **Persistence:** File-based JSON storage in `data/`

## Project Structure

```text
├── app.js                  # Express app entry point
├── controllers/            # Request handlers (homes.js, errors.js)
├── models/                 # Data models (home.js, favourite.js, booking.js)
├── routes/                 # Express routers (userRouter.js, hostRouter.js)
├── views/                  # EJS templates and partials
├── public/                 # Static assets and compiled CSS (output.css)
├── data/                   # JSON data files (homes.json, favourites.json, bookings.json)
└── utils/                  # Utility helpers (pathUtil.js)
```

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/mohduvais591-cloud/airbnb-clone.git
   cd airbnb-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build Tailwind CSS** (optional if you modify views)
   ```bash
   npx tailwindcss -i ./views/input.css -o ./public/output.css
   ```

4. **Start the server**
   ```bash
   node app.js
   ```

5. Open http://localhost:3000 in your browser.

## License

See [LICENSE](LICENSE).
