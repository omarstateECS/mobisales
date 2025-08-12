const express = require('express');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const cors = require('cors');
const router = express.Router();
const app = express();
require('dotenv').config();
const { customerValidation } = require('../models/customer');

// GET all customers
router.get('/', async (req, res) => {
    const customers = await prisma.customer.findMany();
    res.status(200).json(customers);
})


// POST a new customer
router.post('/', async (req, res) => {
    const { error } = customerValidation(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    let customer = await prisma.customer.create({
        data: req.body,
    });
    res.status(201).json(customer);
})

// UPDATE a customer
router.put('/:id', async (req, res) => {
    try {
        const customerId = parseInt(req.params.id);
        
        if (isNaN(customerId)) {
            return res.status(400).json({ error: 'Invalid customer ID' });
        }

        const { error } = customerValidation(req.body);
        if (error) return res.status(400).json({ error: error.details[0].message });

        const customer = await prisma.customer.update({
            where: {
                id: customerId
            },
            data: req.body
        });
        res.status(200).json(customer);
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: 'Customer not found' });
        }
        console.error('Error updating customer:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
})


// DELETE a customer
router.delete('/:id', async (req, res) => {
    try {
        const customerId = parseInt(req.params.id);
        
        if (isNaN(customerId)) {
            return res.status(400).json({ error: 'Invalid customer ID' });
        }

        const customer = await prisma.customer.delete({
            where: {
                id: customerId
            }
        });
        res.status(200).json(customer);
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: 'Customer not found' });
        }
        console.error('Error deleting customer:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
})


module.exports = router;