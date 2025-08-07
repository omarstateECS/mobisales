require('dotenv').config();
const express = require("express");
const app = express();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const cors = require('cors');
app.use(cors());




app.use(express.json());

require('./startup/routes')(app);

const port = process.env.PORT || 3000;
const server = app.listen(port, () => console.log(`listening on port ${port}...`));

module.exports = server;