const express = require('express');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const cors = require('cors');
const router = express.Router();
const app = express();
require('dotenv').config();
const { customerValidation } = require('../models/customer');


router.get('/', async (req, res) => {
    const customers = await prisma.customer.findMany();
    res.status(200).json(customers);
})

router.post('/', async (req, res) => {
    const { error } = customerValidation(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    let customer = await prisma.customer.create({
        data: req.body,
    });
    res.status(201).json(customer);
})


module.exports = router;