import { Request, Response, NextFunction } from "express";
import { AuthService } from "../service/auth.service";
export declare class AuthController {
    authService: AuthService;
    constructor();
    insertQuery(request: Request, response: Response, next: NextFunction): Promise<void>;
    loginQuery(request: Request, response: Response, next: NextFunction): Promise<void>;
}
//# sourceMappingURL=auth.controller.d.ts.map