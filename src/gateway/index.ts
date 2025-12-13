import "reflect-metadata";
import app from "../shared/providers/app";
import config from "../config";
import { Request, Response } from "express";
import { connectDB } from "../shared/providers/database/mongoose";

const gatewayHandler = async (req: Request, res: Response) => {
    if (config.node_env === "production") {
        await connectDB();
    }
    
    return app(req, res);
};

export default gatewayHandler;