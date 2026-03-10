import { Router } from "express";
import tapRoutes from "./tap.routes.js";
import userRoutes from "./user.routes.js";

const router = Router();

router.use("/tap", tapRoutes);
router.use("/user", userRoutes);

export default router;