const mysql = require('mysql2');
const options = require('./connection');
module.exports = mysql.createPool({ ...options, connectionLimit: 50 }).promise();
