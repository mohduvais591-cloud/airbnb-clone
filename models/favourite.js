const fs = require('fs');
const path = require('path');
const rootDir = require('../utils/pathUtil');

const favouriteDataPath = path.join(rootDir, 'data', 'favourites.json');

module.exports = class Favourite {
  static addToFavourite(homeId, callback) {
    Favourite.getFavourites((favourites) => {
      if (favourites.includes(homeId)) {
        return callback(null, true);
      }
      favourites.push(homeId);
      fs.mkdirSync(path.dirname(favouriteDataPath), { recursive: true });
      fs.writeFile(
        favouriteDataPath,
        JSON.stringify(favourites, null, 2),
        (err) => {
          callback(err, false);
        }
      );
    });
  }

  static getFavourites(callback) {
    fs.readFile(favouriteDataPath, 'utf8', (err, data) => {
      if (err || !data || !data.trim()) {
        return callback([]);
      }
      try {
        callback(JSON.parse(data));
      } catch (parseErr) {
        console.log('Error parsing favourites.json:', parseErr);
        callback([]);
      }
    });
  }

  static deleteById(delHomeId, callback) {
    Favourite.getFavourites((favourites) => {
      const updatedFavourites = favourites.filter((id) => id !== delHomeId);
      fs.mkdirSync(path.dirname(favouriteDataPath), { recursive: true });
      fs.writeFile(
        favouriteDataPath,
        JSON.stringify(updatedFavourites, null, 2),
        (err) => {
          if (callback) callback(err);
        }
      );
    });
  }
};
