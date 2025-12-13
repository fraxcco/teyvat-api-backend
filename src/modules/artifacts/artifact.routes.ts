import { Router } from "express";
import { container } from "../../shared/providers/container";
import { validateQuery } from "../../shared/middlewares/validate";
import { requireApiKey } from "../../shared/middlewares/requireAuth";
import { cacheMiddleware } from "../../shared/middlewares/cacheMiddleware";
import { ArtifactController } from "./artifact.controller";
import { ArtifactQuerySchema } from "./artifact.dto";
import config from "../../config";

const router = Router();
const controller = container.resolve(ArtifactController);

router.get("/", requireApiKey, validateQuery(ArtifactQuerySchema), cacheMiddleware({ ttl: config.cacheTTLArtifact, isAuthenticated: true }), controller.getAll.bind(controller));
router.get("/:id", requireApiKey, cacheMiddleware({ ttl: config.cacheTTLArtifact, isAuthenticated: true }), controller.getOne.bind(controller));

export default router;
