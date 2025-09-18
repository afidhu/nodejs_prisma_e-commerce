import { Router } from "express";
import { loginuser, registeruser, varifiedUser } from "../controller/authController.ts";
import { validateMiddleware } from "../middleware/validate.ts";
const router =Router();



router.post('/login',loginuser )
router.post('/register',registeruser )
router.get('/varify',[validateMiddleware],varifiedUser )


export default router