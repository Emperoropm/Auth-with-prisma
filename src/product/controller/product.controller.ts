import { Product } from "../model/product.model";
import { ProductService } from "../service/product.service";
import {Request,Response} from "express";

export class ProductController{

    productService:ProductService;
    constructor(){
         this.productService= new ProductService();   
    }

    async createProduct(request:Request,response:Response):Promise<void>{

        let product= new Product(request.body.id,request.body.name,request.body.description,request.body.price);
        const result = await this.productService.insertProduct(product);
        response.status(201).json({

            message:"Product successfully inserted",
            data:result
        });
    }

    async getAllProduct(request:Request,response:Response):Promise<void>{
       
       const result = await this.productService.getProduct(request.body);
       response.status(200).json({

        message:"Successfully fetched",
        data:result
       });
    }

    async updateProduct(request:Request,response:Response):Promise<void>{
        const result = await this.productService.updateProduct(request.body);
        response.status(200).json({

            message:"Updated successfully",
            data:result
        });
    }

    async getProductByID(request:Request,response:Response):Promise<void>{
        const id = Number(request.params.id);
        const result = await this.productService.getProductById(id);
        response.status(200).json({

            message:"This is the one ",
            data:result
        });
    }

    async deleteProduct(request:Request,response:Response):Promise<void>{
        const id = Number(request.params.id);
        const result =await this.productService.deleteProduct(id);
        response.status(200).json({

            message:"Successfully Deleted"
        });
    }
}