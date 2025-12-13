import { Router } from "express";
import { container } from "../../shared/providers/container";
import { AssetController } from "./asset.controller";
import { requireApiKey } from "../../shared/middlewares/requireAuth";

const router = Router();
const controller = container.resolve(AssetController);

router.get("/characters/:id/:type", requireApiKey, controller.getCharacterAsset.bind(controller));
router.get("/artifacts/:id/:type", requireApiKey, controller.getArtifactAsset.bind(controller));

export default router;
