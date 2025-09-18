import { Router } from "express";
import { addProduct, deleteProduct, getProduct, listProduct, searchProduct, updateProduct } from "../controller/procuctController.ts";
import { validateMiddleware } from "../middleware/validate.ts";
import { adminMiddleware } from "../middleware/adminMiddleware.ts";


const router = Router()

router.post('/',[validateMiddleware,adminMiddleware],addProduct)

router.put('/:id',[validateMiddleware,adminMiddleware],updateProduct)
router.delete('/:id',[validateMiddleware,adminMiddleware],deleteProduct)
// router.get('/:id',[validateMiddleware,adminMiddleware],getProduct)
router.get('/',[validateMiddleware,adminMiddleware],listProduct)
router.get('/search/',searchProduct)

export default router