require('dotenv').config();
const express = require("express");
const customersRoute = require('../routes/customer');
const productsRoute = require('../routes/products');

module.exports = function(app) { 
    app.use(express.json());
    app.use('/api/customers', customersRoute);
    app.use('/api/products', productsRoute);
};
