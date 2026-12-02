import { NextFunction, Request, Response } from "express";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";

dotenv.config();

const authToken = (req: Request, res: Response, next: NextFunction) => {
    try{
        const authHeader = req.header("Authorization");

        if(!authHeader){
            return res.status(401).send({msg: "Access Denied"});
        }

        const token:any = authHeader?.split(" ")[1];

        if(!token){
            return res.status(401).send({msg: "Access Denied"});
        }

        const SecretKey = process.env.JWT_SECRET || "secretJWTKey";

        const authRequest = jwt.verify(token, SecretKey);
        (req as any).user = authRequest;
        next();
    }catch(err){
        return res.status(403).send({msg: "Invalid or Expired Token"});
    }
}

export { authToken };