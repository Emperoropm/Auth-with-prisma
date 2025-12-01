import { Product } from "../model/product.model";
export declare class ProductService {
    insertProduct(product: Omit<Product, "id">): Promise<Product>;
    getProduct(product: Product): Promise<Product[]>;
    getProductById(id: number): Promise<Product>;
    deleteProduct(id: number): Promise<void>;
    updateProduct(product: Product): Promise<Product>;
}
//# sourceMappingURL=product.service.d.ts.map