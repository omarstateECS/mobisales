// services/customerService.js
const { getPrismaClient } = require('../lib/prisma');

class CustomerService {
    // Get customers with pagination (default to first 50 for performance)
    async getAllCustomers(page = 1, limit = 50) {
        const prisma = getPrismaClient();
        const skip = (page - 1) * limit;
    
        const [customers, total] = await Promise.all([
            prisma.customer.findMany({
                select: {
                    id: true,
                    name: true,
                    industry: true,
                    address: true,
                    latitude: true,
                    longitude: true,
                    phone: true,
                    createdAt: true
                },
                orderBy: { createdAt: 'desc' },
                skip,
                take: limit
            }),
            prisma.customer.count() 
        ]);
    
        return {
            customers,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        };
    }

    // Get a single customer by ID
    async getCustomerById(id) {
        const prisma = getPrismaClient();
        return await prisma.customer.findUnique({
            where: { id: Number(id) }
        });
    }

    // Create a new customer
    async createCustomer(data) {
        const prisma = getPrismaClient();
        return await prisma.customer.create({
            data
        });
    }

    // Update a customer by ID
    async updateCustomer(id, data) {
        const prisma = getPrismaClient();
        return await prisma.customer.update({
            where: { id: Number(id) },
            data
        });
    }

    // Delete a customer by ID
    async deleteCustomer(id) {
        const prisma = getPrismaClient();
        return await prisma.customer.delete({
            where: { id: Number(id) }
        });
    }
}

module.exports = new CustomerService();
