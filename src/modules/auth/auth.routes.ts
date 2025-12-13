import { Router } from "express";
import { container } from "../../shared/providers/container";
import { authLimiter } from "../../shared/middlewares/rateLimiter";
import { validateRequest } from "../../shared/middlewares/validate";
import { requireUserAuth } from "../../shared/middlewares/requireAuth";
import { LoginSchema, RegisterSchema, RefreshTokenSchema } from "./auth.dto";
import { AuthController } from "./auth.controller";

const router = Router();
const controller = container.resolve(AuthController);

router.post("/register", authLimiter, validateRequest(RegisterSchema), controller.register.bind(controller));
router.post("/login", authLimiter, validateRequest(LoginSchema), controller.login.bind(controller));
router.post("/refresh", validateRequest(RefreshTokenSchema), controller.refresh.bind(controller));
router.post("/logout", validateRequest(RefreshTokenSchema), controller.logout.bind(controller));
router.post("/keys", requireUserAuth, controller.generateApiKey.bind(controller));
router.get("/keys", requireUserAuth, controller.getApiKey.bind(controller));
router.delete("/keys", requireUserAuth, controller.revokeApiKey.bind(controller));

export default router;