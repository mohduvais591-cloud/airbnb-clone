// External Module
const express = require('express');
const userRouter = express.Router();

// Local Module
const homesController = require('../controllers/homes');

userRouter.get('/', homesController.getHomes);
userRouter.get('/homes', homesController.getHomes);
userRouter.get('/homes/:homeId', homesController.getHomeDetails);

userRouter.get('/favourites', homesController.getFavourites);
userRouter.post('/favourites', homesController.postAddToFavourite);
userRouter.post('/favourites/delete/:homeId', homesController.postRemoveFromFavourite);

userRouter.get('/bookings', homesController.getBookings);
userRouter.post('/bookings', homesController.postCreateBooking);
userRouter.post('/bookings/delete/:bookingId', homesController.postCancelBooking);

module.exports = userRouter;
