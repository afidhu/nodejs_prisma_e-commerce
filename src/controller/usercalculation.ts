import { prisma } from "../index.ts"

import type { Request, Response } from "express";


export const allcalculation = async(req:Request, resp:Response)=>{
    // const result = await prisma.user.count()

    // const result = await prisma.user.aggregate({
    //  _sum:{
    //     id:true
    //  }
    // })
const result = await prisma.user.count({
    where:{
        name:{
            endsWith:'a',
            startsWith:'a'
        }
    }
})

    return resp.status(200).json({msg:'all user calculation', user: result})
}