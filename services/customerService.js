// services/customerService.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class CustomerService {
    // Get all customers
    async getAllCustomers() {
        return await prisma.customer.findMany();
    }

    // Get a single customer by ID
    async getCustomerById(id) {
        return await prisma.customer.findUnique({
            where: { id: Number(id) }
        });
    }

    // Create a new customer
    async createCustomer(data) {
        return await prisma.customer.create({
            data
        });
    }

    // Update a customer by ID
    async updateCustomer(id, data) {
        return await prisma.customer.update({
            where: { id: Number(id) },
            data
        });
    }

    // Delete a customer by ID
    async deleteCustomer(id) {
        return await prisma.customer.delete({
            where: { id: Number(id) }
        });
    }
}

module.exports = new CustomerService();
