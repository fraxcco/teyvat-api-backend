export const ERROR_MESSAGES = {
    // Authentication
    AUTH_INVALID_TOKEN: "Invalid token",
    AUTH_TOKEN_EXPIRED: "Token expired",
    AUTH_INVALID_CREDENTIALS: "Invalid credentials",
    AUTH_REQUIRED: "Authentication required. Provide a valid Bearer token or X-API-Key header.",

    // API Key
    API_KEY_REGEX: "Invalid API key format",
    API_KEY_REQUIRED: "API key is required",

    // Validation
    VALIDATION_ERROR: "Validation error",
    INVALID_ID_FORMAT: "Invalid ID format",
    MISSING_REQUIRED_PARAMS: "Missing required parameters",
    INVALID_ASSET_TYPE: "Invalid asset type",

    // Resources
    NOT_FOUND: "Resource not found",
    USER_NOT_FOUND: "User not found",
    ASSET_NOT_FOUND: "Asset not found",
    CHARACTER_NOT_FOUND: "Character not found",
    ARTIFACT_NOT_FOUND: "Artifact not found",

    // Conflicts
    DUPLICATE_FIELD: "Duplicate field value",
    EMAIL_OR_USERNAME_IN_USE: "Email or username already in use",
    REFRESH_TOKEN_INVALID: "Invalid or expired refresh token",

    // Rate Limiting
    TOO_MANY_REQUESTS: "Too many requests from this IP, please try again later",
    TOO_MANY_AUTH_ATTEMPTS: "Too many authentication attempts, please try again later",

    // Server
    INTERNAL_ERROR: "Internal server error",
} as const;

export type ErrorMessage = (typeof ERROR_MESSAGES)[keyof typeof ERROR_MESSAGES];
