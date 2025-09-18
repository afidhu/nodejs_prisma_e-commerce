///send message, then status code, then error codes


export  class HttpException extends Error{
    message:string;
    errorCode:any;
    statusCode:number;
    error:any;
    errors!: ErrorCode;

    constructor(message:string, statusCode:number, errorCode:ErrorCode,  error:any){
        super(message)
        this.message=message;
        this.statusCode=statusCode;
        this.errorCode=errorCode;
        this.error=error;
    }
}
export const ErrorCode = {
  BAD_REQUEST: 1004,
  NOT_FOUND: 1002,
  INCORRECT_CREDENTIALS: 1001,
  USER_ALREADY_EXISTS: 1003,
} as const;

export type ErrorCode = typeof ErrorCode[keyof typeof ErrorCode];
