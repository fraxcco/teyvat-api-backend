import config from "../../../config";
import logger from "../logger";
import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
    try {
        await mongoose.connect(config.mongoURL, {
            maxPoolSize: config.mongoPoolMax,
            minPoolSize: config.mongoPoolMin,
            serverSelectionTimeoutMS: config.mongoTimeoutServerSelection,
            socketTimeoutMS: config.mongoTimeoutSocket,
        });

        logger.info("MongoDB Connected Successfully");

        mongoose.connection.on("connected", () => {
            logger.info("MongoDB connection established");
        });

        mongoose.connection.on("error", (err) => {
            logger.error(err, "MongoDB connection error");
        });

        mongoose.connection.on("disconnected", () => {
            logger.warn("MongoDB disconnected");
        });
    } catch (error) {
        logger.error(error, "MongoDB Connection Failed");
        process.exit(1);
    }
};

export const disconnectDB = async (): Promise<void> => {
    try {
        await mongoose.connection.close();
        logger.info("MongoDB connection closed");
    } catch (error) {
        logger.error(error, "Error closing MongoDB connection");
    }
};
