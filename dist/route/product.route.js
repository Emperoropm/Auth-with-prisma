"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const product_controller_1 = require("../controller/product.controller");
const express_1 = require("express");
const router = (0, express_1.Router)();
let productController = new product_controller_1.ProductController();
router.post("/insert", (request, response) => {
    productController.createProduct(request, response);
});
router.get("/get", (request, response) => {
    productController.getAllProduct(request, response);
});
router.patch("/update", (request, response) => {
    productController.updateProduct(request, response);
});
router.delete("/delete/:id", (request, response) => {
    productController.deleteProduct(request, response);
});
router.get("/getById/:id", (request, response) => {
    productController.getProductByID(request, response);
});
exports.default = router;
//# sourceMappingURL=product.route.js.map