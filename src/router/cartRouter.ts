import { Router } from "express";
import { cartMiddleWare } from "../middleware/cartFieldsMidleware.ts";
import { addItemToCart, changeItemQuantity, getCart } from "../controller/cartController.ts";
import { validateMiddleware } from "../middleware/validate.ts";

const router = Router()

router.post('/',[validateMiddleware,cartMiddleWare],addItemToCart)
router.put('/:id',[validateMiddleware,cartMiddleWare],changeItemQuantity)
router.get('/',[validateMiddleware,cartMiddleWare],getCart)

export default router