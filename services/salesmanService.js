const { getPrismaClient } = require('../lib/prisma');

class SalesmanService {
    async getAllSalesmen() {
        const prisma = getPrismaClient();
        return await prisma.salesman.findMany();
    }

    async getSalesmanById(id) {
        const prisma = getPrismaClient();
        return await prisma.salesman.findUnique({
            where: { id: Number(id) }
        });
    }

    async createSalesman(data) {
        const prisma = getPrismaClient();
        return await prisma.salesman.create({ data });
    }

    async updateSalesman(id, data) {
        const prisma = getPrismaClient();
        return await prisma.salesman.update({
            where: { id: Number(id) },
            data
        });
    }

    async deleteSalesman(id) {
        const prisma = getPrismaClient();
        return await prisma.salesman.delete({
            where: { id: Number(id) }
        });
    }
}

module.exports = new SalesmanService(); 