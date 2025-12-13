import "reflect-metadata";
import mongoose from "mongoose";
import config from "../src/config";

beforeAll(async () => {
    console.log("Setting up Mongoose...");
    const mongoUri = config.mongoURL;
    console.log("Connecting to Mongoose...", mongoUri);
    await mongoose.connect(mongoUri);
    console.log("Connected to Mongoose");
});

const COLLECTIONS_TO_CLEAN = ["users"];

afterEach(async () => {
    const db = mongoose.connection.db;

    if (!db) {
        throw new Error("Database connection not found");
    }

    for (const collectionName of COLLECTIONS_TO_CLEAN) {
        try {
            await db.collection(collectionName).deleteMany({}); 
        } catch (error) {
            console.warn(`Could not clean collection ${collectionName}: ${error}`);
        }
    }
});

afterAll(async () => {
    await mongoose.disconnect();
});