import { Router } from "express";
import { validateMiddleware } from "../middleware/validate.ts";


const router = Router()
router.post('/',[validateMiddleware])
router.get('/',[validateMiddleware])
router.put('/:cancel',[validateMiddleware])
router.get('/:id',[validateMiddleware])


export default router