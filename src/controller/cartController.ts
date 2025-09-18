import type {Request,Response} from "express";
import { prisma } from "../index.ts";

export const addItemToCart = async(req:Request, resp:Response)=>{
    const { productId,quantity } = req.body;

    const addtocart =await prisma.cartItem.create({
        data:{
            productId:productId,
            quantity:quantity,
            userId:req.user.id
        }
    })
    if(addtocart){
        return resp.status(201).json({msg:'item added to cart successfully', cart:addtocart})
    }
    else{
        return resp.status(500).json({msg:'something went wrong'})
    }

}


export const deleteItemFromCart = async(req:Request, resp:Response)=>{

}


export const changeItemQuantity = async(req:Request, resp:Response)=>{
        const {id}= req.params;
        const {quantity}= req.body;

    const updateQuantity = await prisma.cartItem.update({
        where:{
            id:Number(id)
        },
        data:{
            quantity:quantity
        }
    })
    if(updateQuantity){
        return resp.status(200).json({msg:'cart item quantity updated successfully', cart:updateQuantity})
    }
}


export const getCart = async(req:Request, resp:Response)=>{
    const cartView = await prisma.cartItem.findMany({
        where:{
             userId:req.user.id
        },
        include:{
            product:true,
           
        }
    })
    if(cartView){
        return resp.status(200).json({msg:'user cart items', cart:cartView})
    }

}

