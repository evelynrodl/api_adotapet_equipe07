import "dotenv/config";
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";
import { rlsStorage } from "../config/dbConnectPostgres.js";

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

    const parts = authHeader.split(" ");
    const [scheme, token] = parts;

    if(parts.length !== 2 || scheme !== "Bearer" || !token){
        res.status(401).json({
            message: "Token mal formato. Use o padão: Bearer <token>."
        });

        return;
    }

//ASSOCIAÇÃO COM O JWT AUTHENTICATION
    const jwtSecret = process.env.JWR_SECRET;

    if(!jwtSecret){
        console.error("JWT_SECRET não configurado.");

        res.status(500).json({
            message:"Erro de configuração interna do servidor."
        })

        return;
    }

    try{
        const decoded = jwt.verify(token, jwtSecret) as JwtPayload | string;

        if(typeof decoded === "string" || !decoded.sub){
            res.status(401).json({
                message: "Token inválido."
            });

            return;
        }

//Injetar o ID do usuário (decoded.sub) na requisição para ser utilizado nos controllers seguintes
        req.userID = decoded.sub;

//Propagar useId para todas as chamadas da requisição
rlsStorage.run(decoded.sub, () => {
        next();
    
    })

    }catch (error){
        res.status(401).json({
            message: "Token inválido ou expirado."
        })
    }
}