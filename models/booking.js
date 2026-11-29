const fs = require('fs');
const path = require('path');
const rootDir = require('../utils/pathUtil');

const bookingDataPath = path.join(rootDir, 'data', 'bookings.json');

module.exports = class Booking {
  constructor(homeId, guestName, checkIn, checkOut, guests, totalPrice, id) {
    this.homeId = homeId;
    this.guestName = guestName;
    this.checkIn = checkIn;
    this.checkOut = checkOut;
    this.guests = guests;
    this.totalPrice = totalPrice;
    this.createdAt = new Date().toISOString();
    if (id) {
      this.id = id;
    }
  }

  save(callback) {
    Booking.fetchAll((bookings) => {
      this.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
      bookings.push(this);
      fs.mkdirSync(path.dirname(bookingDataPath), { recursive: true });
      fs.writeFile(
        bookingDataPath,
        JSON.stringify(bookings, null, 2),
        (err) => {
          if (callback) callback(err);
        }
      );
    });
  }

  static fetchAll(callback) {
    fs.readFile(bookingDataPath, 'utf8', (err, data) => {
      if (err || !data || !data.trim()) {
        return callback([]);
      }
      try {
        callback(JSON.parse(data));
      } catch (parseErr) {
        console.log('Error parsing bookings.json:', parseErr);
        callback([]);
      }
    });
  }

  static deleteById(bookingId, callback) {
    Booking.fetchAll((bookings) => {
      const updatedBookings = bookings.filter((b) => b.id !== bookingId);
      fs.mkdirSync(path.dirname(bookingDataPath), { recursive: true });
      fs.writeFile(
        bookingDataPath,
        JSON.stringify(updatedBookings, null, 2),
        (err) => {
          if (callback) callback(err);
        }
      );
    });
  }

  static deleteByHomeId(homeId, callback) {
    Booking.fetchAll((bookings) => {
      const updatedBookings = bookings.filter((b) => b.homeId !== homeId);
      fs.mkdirSync(path.dirname(bookingDataPath), { recursive: true });
      fs.writeFile(
        bookingDataPath,
        JSON.stringify(updatedBookings, null, 2),
        (err) => {
          if (callback) callback(err);
        }
      );
    });
  }
};
