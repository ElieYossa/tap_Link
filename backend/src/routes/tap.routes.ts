import { Router } from "express";
import { handleWaterPurchase } from "../controllers/tap.controller.js";

const router = Router();

router.post("/purchase", handleWaterPurchase);

export default router;