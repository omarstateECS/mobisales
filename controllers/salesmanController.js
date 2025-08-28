const salesmanService = require('../services/salesmanService');
const { SalesmanValidation } = require('../models/salesman');


class SalesmanController {
    async getAll(req, res) {
        try {
            const data = await salesmanService.getAllSalesmen();
            res.json(data);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async getById(req, res) {
        try { 
            const salesman = await salesmanService.getSalesmanById(req.params.id);
            if (!salesman) return res.status(404).json({ error: 'Salesman not found' });
            res.status(200).json(salesman);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async create(req, res) {
        const { error } = SalesmanValidation(req.body);
        if (error) return res.status(400).json({ error: error.details[0].message });
        try { 
            const salesman = await salesmanService.createSalesman(req.body);
            res.status(201).json(salesman);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async update(req, res) {
        const { error } = SalesmanValidation(req.body);
        if (error) return res.status(400).json({ error: error.details[0].message });
        try { 
            const salesman = await salesmanService.updateSalesman(req.params.id, req.body);
            res.status(200).json(salesman);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async delete(req, res) {
        try {
            await salesmanService.deleteSalesman(req.params.id);
            res.status(200).json({ message: 'Salesman deleted successfully' });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = new SalesmanController();