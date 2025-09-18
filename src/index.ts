import express from 'express';
import { PORT } from './secrete.ts';

import authRouter from './router/authRouter.ts';
import cartRouter from './router/cartRouter.ts';
import productRouter from './router/productRouter.ts';
import calcuteRouter from './router/calcuteRouter.ts';
import { PrismaClient } from './generated/prisma/index.js';
import { errorMiddleware } from './middleware/errors.ts';


// import type {Express, Request, Response } from 'express';

export const prisma = new PrismaClient().$extends({
  result:{
     address:{
      formattedAdress:{
        needs:{
          city:true,
          country:true,
          lineOne:true,
          lineTwo:true,

        },
        compute:(adr)=>{
          return `${adr.city},${adr.country},${adr.lineOne}`
        }
      }
     }
  }
});

///middleware
const app = express();
app.use(express.json());
app.use(errorMiddleware)



app.use('/auth',authRouter)
app.use('/calculation', calcuteRouter)
app.use('/product', productRouter)
app.use('/cart', cartRouter)


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});