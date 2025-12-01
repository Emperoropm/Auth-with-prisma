import { Product } from "../model/product.model";
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();


export class ProductService{

    async insertProduct(product:Omit<Product,"id">):Promise<Product>{
        const result = await prisma.product.create({
            data:{
                name:product.name!,
                description:product.description!,
                price:product.price!
            }

        });
        return result;
    }

    async getProduct(product:Product):Promise<Product[]>{
        const result = await prisma.product.findMany();
        return result;
    }

    async getProductById(id:number):Promise<Product>{
        const result = await prisma.product.findUnique({
            where:{id}
        });
        return result!;
    }

    async deleteProduct(id:number):Promise<void>{
        const result = await prisma.product.delete({
            where:{id}
        });
    }

    async updateProduct(product:Product):Promise<Product>{
        const result = await prisma.product.update({
            where:{
                id:product.id!
            },
            data:{

                name:product.name!,
                description:product.description!,
                price:product.price!
            }
        });

        return result;
    }
    
   
}