import { AppError } from "../../error/app.error";
import { generateToken } from "../../utils/jwt";
import { AuthModel } from "../model/auth.model";
import { Auth, PrismaClient, Role } from '@prisma/client';
import bcrypt from "bcrypt";

const prisma = new PrismaClient();
export class AuthService{

     async findUserByEmail(email: string): Promise<AuthModel> {
        const result = await prisma.auth.findUnique({
            where:{email}
        });
        return result!;
    }
    
    async insertQuery(auth:Omit<AuthModel,"id">):Promise<AuthModel>{

           const user: AuthModel = await this.findUserByEmail(auth.email!);
     if (user) throw new AppError("Email already registered", 409, { email: "The email is already used" });

     const hashpassword = await bcrypt.hash(auth.password!,10);
        const result= await prisma.auth.create({

            data:{
                name:auth.name!,
                email:auth.email!,
                password:hashpassword!,
                role:auth.role as Role
            }
        });

        return result;
    }
    
    async loginQuery(email:string,password:string):Promise<string>{
        const user: AuthModel = await this.findUserByEmail(email);
         if (!user) throw new AppError("Email not exist", 401, { email: "Email not exist" });

         console.log(password);
        const match = await bcrypt.compare(password, user.password!);

        if (!match) throw new AppError("Invalid credentials", 401, { message: "Invalid password" });


        let token: string = generateToken({ id: user.id, email: user.email, role: user.role });
        return token;
       
    }
}