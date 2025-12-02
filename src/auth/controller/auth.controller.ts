import { Request,Response,NextFunction } from "express";
import { AuthService } from "../service/auth.service";
import { AuthModel } from "../model/auth.model";
import { validate } from "class-validator";
import { AppError } from "../../error/app.error";


export class AuthController{

    authService:AuthService;
    constructor(){
         this.authService= new AuthService();
    }

    async insertQuery(request:Request,response:Response,next:NextFunction):Promise<void>{
        try{
        let auth =new AuthModel(request.body.id,request.body.name,request.body.email,request.body.password,request.body.role);
       console.log("email is " + request.body.email);
            const errors = await validate(auth);
            if (errors.length > 0) {
                const validationError: Record<string, string> = {};
                for (const err of errors) {
                    if (err.constraints) {
                        const message = Object.values(err.constraints);
                        if (message.length > 0 && typeof message[0] === "string") {
                            validationError[err.property] = message[0];
                        }
                    }
                }
                throw new AppError("validation failed", 400, validationError);
            }
            const result = await this.authService.insertQuery(auth);
            const { password: _, ...safeUser } = result;
        
             response.status(201).json({
                message: "Successfully inserted",
                data: safeUser
            });
        }catch(error){
            next(error);
        }
    }

    async loginQuery(request:Request,response:Response,next:NextFunction):Promise<void>{
        try{
            const result= await this.authService.loginQuery(request.body.email,request.body.password);
            console.log("LOgin");
            response.status(200).json({
                message:"Successfully logged in",
                token:result
            });
        }
    catch(error){
        next(error);
    }
}
}