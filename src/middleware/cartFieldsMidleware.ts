import type {Request, Response, NextFunction } from "express"
import { prisma } from "../index.ts";
import e from "express";


export const cartMiddleWare = async(req:Request, resp:Response, next:NextFunction)=>{
    const { productId,quantity } = req.body;
    if(!productId || !quantity){
        return resp.status(400).json({msg:'productId and quantity are required'});

    }else{
        const checkProductId =await prisma.product.findUnique({
            where:{
                id: productId
            }
        })
        if(!checkProductId){
            return resp.status(404).json({msg:'product not found'});
        }else{
           const checkIfUserLogedIn = await prisma.user.findUnique({
            where:{
                id:req.user.id
            }
           })
           if(!checkIfUserLogedIn){
            return resp.status(401).json({msg:'unauthorized user'});
           }
           else{
            next();
           }
        }
    }

    
}