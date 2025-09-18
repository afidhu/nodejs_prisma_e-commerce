import type {Request,Response, NextFunction } from "express";

export const adminMiddleware = (req:Request, res:Response, next:NextFunction) => {
    const  user = req.user;
    if(user.role === 'ADMIN'){
        next();
    }else{
        return res.status(403).json({msg:'access forbidden'});
    }
}
