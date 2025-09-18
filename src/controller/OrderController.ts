
import type { Response, Request } from "express"
import { prisma } from "../index.ts"

export const createOrder = async(req:Request, resp:Response)=>{

    return await prisma.$transaction( async (tx)=>{
        const  cartItem = await tx.cartItem.findMany({
            where:{
                userId:req.user.id
            }
        })
        if(cartItem.length == 0){
            return resp.status(200).json({msg:'cart is empty'})
        }else{
            const price =cartItem.reduce((prev, current)=>{
                return prev+(current.quantity *current.productId.price)
            },0)
            const address = await tx.address.findFirst({
                where:{
                     id:req.user.city
                }
            })

            const order = await tx.orders.create({
                data:{
                    userId:req.user.id,
                    totalAmount:price,
                    adderss:address.formattedAdress,
                    orderProducts:{
                        create:cartItem.map((cat)=>{
                            return {
                                productId:cat.productId,
                                quantity:cat.quantity
                            }
                        })
                    }
                }
            })
            const orderevent = await tx.orderEvent.create({
                data:{
                    orderId:order.id
                }
            })
            await tx.cartItem.deleteMany({
                where:{
                    userId:req.user.id
                }
            })
            return  resp.status(200).json({msg:"success"})
        }
    })

}


export const listOrder = async(req:Request, resp:Response)=>{

}
export const cancelOrder = async(req:Request, resp:Response)=>{

}
export const getOrder = async(req:Request, resp:Response)=>{

}