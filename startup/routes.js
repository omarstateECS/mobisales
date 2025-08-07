require('dotenv').config();
const express = require("express");
const customersModule = require('../routes/customer');

module.exports = function(app) { 
    app.use(express.json());
    app.use('/api/customers', customersModule);
};
