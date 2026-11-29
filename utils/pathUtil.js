// Core Module
const path = require('path');

module.exports = require.main
  ? path.dirname(require.main.filename)
  : path.join(__dirname, '..');
