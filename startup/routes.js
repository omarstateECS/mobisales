require('dotenv').config();
const express = require("express");
const customersRoute = require('../routes/customer');

module.exports = function(app) { 
    app.use(express.json());
    app.use('/api/customers', customersRoute);
};
