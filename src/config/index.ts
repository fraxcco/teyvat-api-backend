import path from "path";
import dotenv from "dotenv";
import { z } from "zod";

dotenv.config({ path: path.join(__dirname, "../../.env"), quiet: true });

const env = process.env.NODE_ENV;
const envFile = `.env.${env}`;

dotenv.config({ path: path.join(__dirname, `../../${envFile}`), override: true, quiet: true });

const configSchema = z.object({
    PORT: z.string(),
    NODE_ENV: z.enum(["test", "development", "production"]),
    MONGO_URL: z.string().min(1),
    MONGO_POOL_MIN: z.string(),
    MONGO_POOL_MAX: z.string(),
    MONGO_TIMEOUT_SOCKET: z.string(),
    MONGO_TIMEOUT_SERVER_SELECTION: z.string(),
    REDIS_URL: z.string().optional(),
    JWT_SECRET: z.string().min(32),
    REFRESH_TOKEN_SECRET: z.string().min(32).optional(),
    ACCESS_TOKEN_EXPIRY: z.string(),
    REFRESH_TOKEN_EXPIRY: z.string(),
    BCRYPT_ROUNDS: z.string(),
    DEFAULT_PAGE: z.string(),
    DEFAULT_LIMIT: z.string(),
    CACHE_TTL_CHARACTER: z.string(),
    CACHE_TTL_ARTIFACT: z.string(),
    CACHE_TTL_ASSET: z.string(),
    RATE_LIMIT_GENERAL_WINDOW_MS: z.string(),
    RATE_LIMIT_GENERAL_MAX_REQUESTS: z.string(),
    RATE_LIMIT_AUTH_WINDOW_MS: z.string(),
    RATE_LIMIT_AUTH_MAX_REQUESTS: z.string(),
    HTTP_BODY_SIZE_LIMIT: z.string(),
    HTTP_COMPRESSION_LEVEL: z.string(),
    HTTP_COMPRESSION_THRESHOLD: z.string(),
    CORS_ORIGIN: z.string(),
    CORS_METHODS: z.string(),
    CORS_EXPOSED_HEADERS: z.string(),
    CORS_ALLOWED_HEADERS: z.string(),
    CORS_CREDENTIALS: z.string(),
    CORS_MAX_AGE: z.string(),
    API_KEY: z.string(),
});

const validatedEnv = configSchema.parse(process.env);

const config = {
    // Server
    port: Number(validatedEnv.PORT),
    node_env: validatedEnv.NODE_ENV,

    // Database
    mongoURL: validatedEnv.MONGO_URL,
    redisURL: validatedEnv.REDIS_URL,

    // MongoDB Settings
    mongoPoolMin: Number(validatedEnv.MONGO_POOL_MIN),
    mongoPoolMax: Number(validatedEnv.MONGO_POOL_MAX),
    mongoTimeoutSocket: Number(validatedEnv.MONGO_TIMEOUT_SOCKET),
    mongoTimeoutServerSelection: Number(validatedEnv.MONGO_TIMEOUT_SERVER_SELECTION),

    // Authentication
    jwtSecret: validatedEnv.JWT_SECRET,
    refreshTokenSecret: validatedEnv.REFRESH_TOKEN_SECRET || validatedEnv.JWT_SECRET,

    // Authentication Tokens Expiry
    accessTokenExpiry: validatedEnv.ACCESS_TOKEN_EXPIRY,
    refreshTokenExpiry: validatedEnv.REFRESH_TOKEN_EXPIRY,

    // Bcrypt Rounds
    bcryptRounds: Number(validatedEnv.BCRYPT_ROUNDS),

    // Pagination
    defaultPage: Number(validatedEnv.DEFAULT_PAGE),
    defaultLimit: Number(validatedEnv.DEFAULT_LIMIT),

    // Cache TTL
    cacheTTLCharacter: Number(validatedEnv.CACHE_TTL_CHARACTER),
    cacheTTLArtifact: Number(validatedEnv.CACHE_TTL_ARTIFACT),
    cacheTTLAsset: Number(validatedEnv.CACHE_TTL_ASSET),

    // Rate Limiting
    rateLimitGeneralWindowMs: Number(validatedEnv.RATE_LIMIT_GENERAL_WINDOW_MS),
    rateLimitGeneralMaxRequests: Number(validatedEnv.RATE_LIMIT_GENERAL_MAX_REQUESTS),
    rateLimitAuthWindowMs: Number(validatedEnv.RATE_LIMIT_AUTH_WINDOW_MS),
    rateLimitAuthMaxRequests: Number(validatedEnv.RATE_LIMIT_AUTH_MAX_REQUESTS),

    // HTTP
    bodySizeLimit: validatedEnv.HTTP_BODY_SIZE_LIMIT,
    compressionLevel: Number(validatedEnv.HTTP_COMPRESSION_LEVEL),
    compressionThreshold: Number(validatedEnv.HTTP_COMPRESSION_THRESHOLD),

    // CORS
    corsOrigin: validatedEnv.CORS_ORIGIN,
    corsMethods: validatedEnv.CORS_METHODS,
    corsExposedHeaders: validatedEnv.CORS_EXPOSED_HEADERS,
    corsAllowedHeaders: validatedEnv.CORS_ALLOWED_HEADERS,
    corsCredentials: Boolean(validatedEnv.CORS_CREDENTIALS),
    corsMaxAge: Number(validatedEnv.CORS_MAX_AGE),

    // API Key
    apiKey: validatedEnv.API_KEY,
};

export default config;
