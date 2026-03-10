import { Router } from "express";
import { getBalance } from "../controllers/tap.controller.js";

const router = Router();

router.get("/balance/:rfidId", getBalance);

export default router;