const Home = require('../models/home');
const Favourite = require('../models/favourite');
const Booking = require('../models/booking');

// Host: Render Add Home form
exports.getAddHome = (req, res, next) => {
  res.render('addHome', {
    pageTitle: 'Add Home to airbnb',
    currentPage: 'addHome',
    editing: false,
    home: null,
  });
};

// Host: Handle Add Home form submission
exports.postAddHome = (req, res, next) => {
  const { houseName, price, location, rating, photoUrl, description } = req.body;
  const home = new Home(houseName, price, location, rating, photoUrl, description);
  home.save(() => {
    res.render('homeAdded', {
      pageTitle: 'Home Added Successfully',
      currentPage: 'addHome',
    });
  });
};

// Host: List all host homes for management (edit/delete)
exports.getHostHomes = (req, res, next) => {
  Home.fetchAll((registeredHomes) => {
    res.render('host-home-list', {
      registeredHomes,
      pageTitle: 'Host Homes List',
      currentPage: 'host-homes',
    });
  });
};

// Host: Render Edit Home form
exports.getEditHome = (req, res, next) => {
  const homeId = req.params.homeId;
  const editing = req.query.editing === 'true';
  Home.findById(homeId, (home) => {
    if (!home) {
      return res.redirect('/host/host-home-list');
    }
    res.render('addHome', {
      home,
      pageTitle: 'Edit Your Home',
      currentPage: 'host-homes',
      editing: editing !== false,
    });
  });
};

// Host: Handle Edit Home submission
exports.postEditHome = (req, res, next) => {
  const { id, houseName, price, location, rating, photoUrl, description } = req.body;
  const home = new Home(houseName, price, location, rating, photoUrl, description, id);
  home.save(() => {
    res.redirect('/host/host-home-list');
  });
};

// Host: Delete a home
exports.postDeleteHome = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.deleteById(homeId, () => {
    Favourite.deleteById(homeId, () => {
      Booking.deleteByHomeId(homeId, () => {
        res.redirect('/host/host-home-list');
      });
    });
  });
};

// User: List all homes (with optional search query)
exports.getHomes = (req, res, next) => {
  const searchQuery = (req.query.search || '').trim().toLowerCase();
  Home.fetchAll((registeredHomes) => {
    const filteredHomes = searchQuery
      ? registeredHomes.filter(
          (home) =>
            (home.houseName && home.houseName.toLowerCase().includes(searchQuery)) ||
            (home.location && home.location.toLowerCase().includes(searchQuery))
        )
      : registeredHomes;

    Favourite.getFavourites((favourites) => {
      res.render('home', {
        registeredHomes: filteredHomes,
        favourites,
        searchQuery: req.query.search || '',
        pageTitle: 'airbnb Home',
        currentPage: 'home',
      });
    });
  });
};

// User: Home details page
exports.getHomeDetails = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.findById(homeId, (home) => {
    if (!home) {
      return res.status(404).render('404', {
        pageTitle: 'Home Not Found',
        currentPage: '404',
      });
    }
    Favourite.getFavourites((favourites) => {
      res.render('home-detail', {
        home,
        isFavourite: favourites.includes(home.id),
        pageTitle: `${home.houseName} - airbnb`,
        currentPage: 'home',
      });
    });
  });
};

// User: Favourites list
exports.getFavourites = (req, res, next) => {
  Favourite.getFavourites((favourites) => {
    Home.fetchAll((registeredHomes) => {
      const favouriteHomes = registeredHomes.filter((home) =>
        favourites.includes(home.id)
      );
      res.render('favourite-list', {
        favouriteHomes,
        pageTitle: 'My Favourites',
        currentPage: 'favourites',
      });
    });
  });
};

// User: Add home to favourites
exports.postAddToFavourite = (req, res, next) => {
  const homeId = req.body.id;
  Favourite.addToFavourite(homeId, () => {
    res.redirect('/favourites');
  });
};

// User: Remove home from favourites
exports.postRemoveFromFavourite = (req, res, next) => {
  const homeId = req.params.homeId;
  Favourite.deleteById(homeId, () => {
    res.redirect('/favourites');
  });
};

// User: Bookings list
exports.getBookings = (req, res, next) => {
  Booking.fetchAll((bookings) => {
    Home.fetchAll((homes) => {
      const enrichedBookings = bookings
        .map((booking) => {
          const home = homes.find((h) => h.id === booking.homeId);
          return { ...booking, home };
        })
        .filter((b) => b.home);
      res.render('bookings', {
        bookings: enrichedBookings,
        pageTitle: 'My Bookings',
        currentPage: 'bookings',
      });
    });
  });
};

// User: Create a booking
exports.postCreateBooking = (req, res, next) => {
  const { homeId, guestName, checkIn, checkOut, guests } = req.body;
  Home.findById(homeId, (home) => {
    if (!home) {
      return res.redirect('/');
    }
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const nights = Number.isFinite(diffDays) && diffDays > 0 ? diffDays : 1;
    const pricePerNight = Number(home.price) || 0;
    const totalPrice = nights * pricePerNight;

    const booking = new Booking(
      homeId,
      guestName || 'Guest',
      checkIn,
      checkOut,
      Number(guests) || 1,
      totalPrice
    );
    booking.save(() => {
      res.redirect('/bookings');
    });
  });
};

// User: Cancel a booking
exports.postCancelBooking = (req, res, next) => {
  const bookingId = req.params.bookingId;
  Booking.deleteById(bookingId, () => {
    res.redirect('/bookings');
  });
};
