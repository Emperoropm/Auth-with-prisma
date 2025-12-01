"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductController = void 0;
const product_model_1 = require("../model/product.model");
const product_service_1 = require("../service/product.service");
class ProductController {
    productService;
    constructor() {
        this.productService = new product_service_1.ProductService();
    }
    async createProduct(request, response) {
        let product = new product_model_1.Product(request.body.id, request.body.name, request.body.description, request.body.price);
        const result = await this.productService.insertProduct(product);
        response.status(201).json({
            message: "Product successfully inserted",
            data: result
        });
    }
    async getAllProduct(request, response) {
        const result = await this.productService.getProduct(request.body);
        response.status(200).json({
            message: "Successfully fetched",
            data: result
        });
    }
    async updateProduct(request, response) {
        const result = await this.productService.updateProduct(request.body);
        response.status(200).json({
            message: "Updated successfully",
            data: result
        });
    }
    async getProductByID(request, response) {
        const id = Number(request.params.id);
        const result = await this.productService.getProductById(id);
        response.status(200).json({
            message: "This is the one ",
            data: result
        });
    }
    async deleteProduct(request, response) {
        const id = Number(request.params.id);
        const result = await this.productService.deleteProduct(id);
        response.status(200).json({
            message: "Successfully Deleted"
        });
    }
}
exports.ProductController = ProductController;
//# sourceMappingURL=product.controller.js.map