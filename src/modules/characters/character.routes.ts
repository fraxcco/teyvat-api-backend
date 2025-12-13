import { Router } from "express";
import { container } from "../../shared/providers/container";
import { validateQuery } from "../../shared/middlewares/validate";
import { requireApiKey } from "../../shared/middlewares/requireAuth";
import { cacheMiddleware } from "../../shared/middlewares/cacheMiddleware";
import { CharacterController } from "./character.controller";
import { CharacterQuerySchema } from "./character.dto";
import config from "../../config";

const router = Router();
const controller = container.resolve(CharacterController);

router.get("/", requireApiKey, validateQuery(CharacterQuerySchema), cacheMiddleware({ ttl: config.cacheTTLCharacter, isAuthenticated: true }), controller.getAll.bind(controller));
router.get("/:id", requireApiKey, cacheMiddleware({ ttl: config.cacheTTLCharacter, isAuthenticated: true }), controller.getOne.bind(controller));

export default router;
