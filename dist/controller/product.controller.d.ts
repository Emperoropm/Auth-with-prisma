import { ProductService } from "../service/product.service";
import { Request, Response } from "express";
export declare class ProductController {
    productService: ProductService;
    constructor();
    createProduct(request: Request, response: Response): Promise<void>;
    getAllProduct(request: Request, response: Response): Promise<void>;
    updateProduct(request: Request, response: Response): Promise<void>;
    getProductByID(request: Request, response: Response): Promise<void>;
    deleteProduct(request: Request, response: Response): Promise<void>;
}
//# sourceMappingURL=product.controller.d.ts.map