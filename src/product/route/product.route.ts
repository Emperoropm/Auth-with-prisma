import { ProductController } from "../controller/product.controller";
import { Request,Response } from "express";
import { Router } from "express";

const router=Router();

let productController = new ProductController();

router.post("/insert",(request:Request,response:Response)=>{
productController.createProduct(request,response);
});

router.get("/get",(request:Request,response:Response)=>{

    productController.getAllProduct(request,response);
});

router.patch("/update",(request:Request,response:Response)=>{

    productController.updateProduct(request,response);
});

router.delete("/delete/:id",(request:Request,response:Response)=>{

    productController.deleteProduct(request,response);
});

router.get("/getById/:id",(request:Request,response:Response)=>{

    productController.getProductByID(request,response);
});


export default router;