// External Module
const express = require('express');
const hostRouter = express.Router();

// Local Module
const homesController = require('../controllers/homes');

hostRouter.get('/add-home', homesController.getAddHome);
hostRouter.post('/add-home', homesController.postAddHome);

hostRouter.get('/host-home-list', homesController.getHostHomes);
hostRouter.get('/edit-home/:homeId', homesController.getEditHome);
hostRouter.post('/edit-home', homesController.postEditHome);
hostRouter.post('/delete-home/:homeId', homesController.postDeleteHome);

exports.hostRouter = hostRouter;
