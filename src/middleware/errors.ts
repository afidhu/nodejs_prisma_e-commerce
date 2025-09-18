import type { NextFunction, Request, Response } from "express";
import type { HttpException } from "../exceptions/root.ts";


export const errorMiddleware = (error: HttpException, req: Request, resp: Response, next: NextFunction) => {
    resp.status(Number(error.statusCode)).json({
        message: error.message,
        error: error.errorCode,
    });
};