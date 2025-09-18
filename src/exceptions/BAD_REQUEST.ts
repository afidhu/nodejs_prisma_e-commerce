import { HttpException } from "./root.ts";

import type { ErrorCode } from "./root.ts";

export class BadRequestException extends HttpException{
    constructor(message:string, errorCode:ErrorCode){
        super(message, 400, errorCode, null);
    }
}