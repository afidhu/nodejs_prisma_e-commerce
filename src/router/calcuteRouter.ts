import { Router } from "express";
import { allcalculation } from "../controller/usercalculation.ts";


const router =Router();

router.get('/',allcalculation )



export default router