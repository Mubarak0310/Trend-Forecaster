import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import trendsRouter from "./trends.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/trends", trendsRouter);

export default router;
