import { Router } from "express";
import { container } from "../../shared/providers/container";
import { CoreController } from "./core.controller";

const router = Router();
const controller = container.resolve(CoreController);

router.get("/health", controller.healthCheck.bind(controller));
router.get("/", controller.getRoot.bind(controller));
router.use(/(.+)/, controller.handleNotFound.bind(controller));

export default router;
