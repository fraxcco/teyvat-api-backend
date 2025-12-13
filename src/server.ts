import "reflect-metadata";
import app from "./shared/providers/app";
import config from "./config";
import logger from "./shared/providers/logger";
import { connectDB, disconnectDB } from "./shared/providers/database/mongoose";
import { closeRedis } from "./shared/providers/cache/redis";
import { Server } from "http";

const IS_VERCEL_ENV = config.node_env === "production" && process.env.VERCEL === "1";

if (!IS_VERCEL_ENV) {
    let server: Server;

    const hardShutdown = async (signal: string) => {
        logger.info({ signal }, "FATAL ERROR: Forcing shutdown.");

        try {
            logger.info("SERVER: Closing database and cache connections.");
            await Promise.all([closeRedis(), disconnectDB()]);

            if (server) {
                server.close(() => {
                    logger.info("SERVER: HTTP server closed");
                });
            }

            logger.info("SERVER: Resource cleanup complete. Exiting process.");
            process.exit(0);
        } catch (error) {
            logger.error({ error }, "Error during forced shutdown cleanup");
            process.exit(1);
        }
    };

    const startServer = async () => {
        await connectDB();

        server = app.listen(config.port, () => {
            logger.info(`SERVER: Server running on port ${config.port} in ${config.node_env} mode`);
        });
    };

    process.on("uncaughtException", (error) => {
        logger.fatal({ error }, "FATAL ERROR: Uncaught exception. Shutting down forcefully.");
        hardShutdown("uncaughtException");
    });

    process.on("unhandledRejection", (reason) => {
        logger.fatal({ reason }, "FATAL ERROR: Unhandled rejection. Shutting down forcefully.");
        hardShutdown("unhandledRejection");
    });

    process.on("SIGTERM", () => hardShutdown("SIGTERM"));
    process.on("SIGINT", () => hardShutdown("SIGINT"));

    startServer().catch((err) => {
        logger.fatal(err, "FATAL ERROR: Server failed to start");
        process.exit(1);
    });
}
