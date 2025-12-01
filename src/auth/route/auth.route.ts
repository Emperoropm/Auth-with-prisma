import { AuthController } from "../controller/auth.controller";
import {Request,Response, NextFunction, Router } from "express";

const router=Router();

let authController = new AuthController();

router.post("/register",(request:Request,response:Response,next:NextFunction)=>{

    authController.insertQuery(request,response,next);

});

router.post("/login",(request:Request,response:Response,next:NextFunction)=>{

    authController.loginQuery(request,response,next);
});
export default router;