import type { Request, Response, NextFunction } from "express";
import { Jwt_SECRET } from "../secrete.ts";
import jwt from 'jsonwebtoken';
import { prisma } from "../index.ts";

declare global {
    namespace Express {
        interface Request {
            user?: any;
        }
    }
}

export const validateMiddleware = async (req: Request, resp: Response, next: NextFunction) => {


    const token = req.header("authorization");
    if (token) {
        // verify token here
        try {
            const payload = jwt.verify(token, Jwt_SECRET as string);
            const userFound = await prisma.user.findFirst({
                where: {
                    id: (payload as any).userId
                }
            });
            if (userFound) {
                req.user = userFound;
                return next();
            }
        } catch (err) {
            // Invalid token
        }
    }
    resp.status(401).json({ msg: 'unauthorized user' });
}