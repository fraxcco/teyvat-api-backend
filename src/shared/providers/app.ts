import "../types/express.types";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import config from "../../config";
import compression from "compression";
import authRoutes from "../../modules/auth/auth.routes";
import characterRoutes from "../../modules/characters/character.routes";
import artifactRoutes from "../../modules/artifacts/artifact.routes";
import coreRoutes from "../../modules/core/core.routes";
import assetRoutes from "../../modules/assets/asset.routes";
import { errorHandler } from "../middlewares/errorHandler";
import { sanitizeInput } from "../middlewares/sanitizeInput";
import { generalLimiter } from "../middlewares/rateLimiter";
import { requestLogger } from "../middlewares/requestLogger";
import { requestId } from "../middlewares/requestId";

const app = express();

app.use(requestId);
app.use(requestLogger);
app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
app.use(cors({ origin: config.corsOrigin, methods: config.corsMethods, allowedHeaders: config.corsAllowedHeaders, credentials: config.corsCredentials, exposedHeaders: config.corsExposedHeaders, maxAge: config.corsMaxAge }));
app.use(compression({ level: config.compressionLevel, threshold: config.compressionThreshold }));
app.use(express.json({ limit: config.bodySizeLimit }));
app.use(sanitizeInput);
app.use(generalLimiter);
app.use("/v1/auth", authRoutes);
app.use("/v1/characters", characterRoutes);
app.use("/v1/artifacts", artifactRoutes);
app.use("/v1/assets", assetRoutes);
app.use(errorHandler);
app.use("/", coreRoutes);

export default app;
