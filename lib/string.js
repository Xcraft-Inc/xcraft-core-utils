'use strict';

exports.camelcasify = function (str) {
  return str.replace(/(\.[a-z])/g, function (match) {
    return match.replace('.', '').toUpperCase();
  });
};

exports.capitalize = function (str) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

exports.jsify = (str) => {
  return str.replace(/-([a-z])/g, (m, g1) => g1.toUpperCase());
};

exports.clearName = (db, isClass = false) => {
  const {jsify} = require('xcraft-core-utils/lib/string.js');
  return (
    (isClass ? db.charAt(0).toUpperCase() : db.charAt(0)) +
    jsify(db.slice(1)).replace(/[^a-zA-Z]/g, '')
  );
};
