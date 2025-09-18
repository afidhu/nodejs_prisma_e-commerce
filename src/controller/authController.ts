

import type { NextFunction, Request, Response } from "express"
import { prisma } from "../index.ts"
import { compareSync, hashSync } from "bcrypt";
import jwt from 'jsonwebtoken';
import { Jwt_SECRET } from "../secrete.ts";
import { BadRequestException } from "../exceptions/BAD_REQUEST.ts";
import { ErrorCode } from "../exceptions/root.ts";

export const registeruser =async(req:Request, resp:Response, next:NextFunction)=>{
    const {name,email,password}= req.body;

    const checkUserExist = await prisma.user.findUnique({
        where:{
            email:email
        },
        select:{
            email:true
        }
    }) 
    if(!checkUserExist){
        const newUser = await prisma.user.create({
            data:{
                email:email,
                name:name,
                password:hashSync(password,10)    
            }
        })
        if(newUser){
            return resp.status(201).json({msg:'user register successfully', user:newUser})
        }else{
            return resp.status(400).json({msg:'failed to register user'})
        }

    }else{
        next( new BadRequestException('user already exist',ErrorCode.USER_ALREADY_EXISTS))
        // return resp.status(400).json({smg:'user already exist',user:checkUserExist})
    }

}


export const loginuser= async(req:Request, resp:Response)=>{
    const{email,password}= req.body;
    const userlogin = await prisma.user.findFirst({
        where:{
            email:email,
        }
    })
    if(userlogin){
        if(compareSync(password,userlogin.password)){
            const token=jwt.sign({
                userId:userlogin.id,
                email:userlogin.email,
            },Jwt_SECRET as string,{expiresIn:'1h'})
            return resp.status(200).json({msg:'user login successfully', user:userlogin, token:token})

        }else{
            return resp.status(403).json({smg:'user not found'})
        }

    }else{
        return resp.status(403).json({smg:'user not found'})
    }

}


export const varifiedUser = async(req:Request, resp:Response)=>{
    return resp.status(200).json({msg:'user is varified', user: req.user})

}


