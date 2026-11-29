const fs = require('fs');
const path = require('path');
const rootDir = require('../utils/pathUtil');

const homeDataPath = path.join(rootDir, 'data', 'homes.json');
const DEFAULT_PHOTO =
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80';

module.exports = class Home {
  constructor(houseName, price, location, rating, photoUrl, description, id) {
    this.houseName = houseName;
    this.price = price;
    this.location = location;
    this.rating = rating;
    this.photoUrl = photoUrl && photoUrl.trim() ? photoUrl.trim() : DEFAULT_PHOTO;
    this.description =
      description && description.trim()
        ? description.trim()
        : 'A comfortable, well-equipped stay ready for your next trip.';
    if (id) {
      this.id = id;
    }
  }

  save(callback) {
    Home.fetchAll((registeredHomes) => {
      if (this.id) {
        registeredHomes = registeredHomes.map((home) =>
          home.id === this.id ? this : home
        );
      } else {
        this.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
        registeredHomes.push(this);
      }
      fs.mkdirSync(path.dirname(homeDataPath), { recursive: true });
      fs.writeFile(
        homeDataPath,
        JSON.stringify(registeredHomes, null, 2),
        (error) => {
          if (error) {
            console.log('File Writing Error:', error);
          }
          if (callback) callback(error);
        }
      );
    });
  }

  static fetchAll(callback) {
    fs.readFile(homeDataPath, 'utf8', (err, data) => {
      if (err || !data || !data.trim()) {
        return callback([]);
      }
      try {
        callback(JSON.parse(data));
      } catch (parseErr) {
        console.log('Error parsing homes.json:', parseErr);
        callback([]);
      }
    });
  }

  static findById(homeId, callback) {
    Home.fetchAll((homes) => {
      const homeFound = homes.find((home) => home.id === homeId);
      callback(homeFound);
    });
  }

  static deleteById(homeId, callback) {
    Home.fetchAll((homes) => {
      const updatedHomes = homes.filter((home) => home.id !== homeId);
      fs.mkdirSync(path.dirname(homeDataPath), { recursive: true });
      fs.writeFile(
        homeDataPath,
        JSON.stringify(updatedHomes, null, 2),
        (error) => {
          if (callback) callback(error);
        }
      );
    });
  }
};
