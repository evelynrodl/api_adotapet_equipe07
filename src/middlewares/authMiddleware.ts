import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";

//ENTENDER A TIPAGEM GLOBAL DO REQUEST DO EXPRESS PARA INCLUIR "userID"
declare global{
    namespace Express {
        interface Request {
            userID?: string;
        }
    }
}

export function authMiddleware(req: Request, res: Response, next: NextFunction): void {
    //CAPTURA DO CABEÇALHO AUTHORIZATION
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        res.status(401).json({ message: "Token de autenticação não fornecido." });
        return;
    }
}