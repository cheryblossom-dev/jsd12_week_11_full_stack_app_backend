import { Router } from "express";

export const router = Router();

router.use("/v1", v1Routes);
router.use("/v2", v2Routes);
