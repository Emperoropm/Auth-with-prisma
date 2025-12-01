"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductService = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
class ProductService {
    async insertProduct(product) {
        const result = await prisma.product.create({
            data: {
                name: product.name,
                description: product.description,
                price: product.price
            }
        });
        return result;
    }
    async getProduct(product) {
        const result = await prisma.product.findMany();
        return result;
    }
    async getProductById(id) {
        const result = await prisma.product.findUnique({
            where: { id }
        });
        return result;
    }
    async deleteProduct(id) {
        const result = await prisma.product.delete({
            where: { id }
        });
    }
    async updateProduct(product) {
        const result = await prisma.product.update({
            where: {
                id: product.id
            },
            data: {
                name: product.name,
                description: product.description,
                price: product.price
            }
        });
        return result;
    }
}
exports.ProductService = ProductService;
//# sourceMappingURL=product.service.js.map