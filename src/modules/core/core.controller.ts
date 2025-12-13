import { injectable } from "tsyringe";
import { Request, Response } from "express";
import { ResponseManager } from "../../shared/providers/presentation/ResponseManager";
import { checkHealth } from "../../shared/providers/presentation/healthCheck";

@injectable()
export class CoreController {
    constructor() {}

    public getRoot(_req: Request, res: Response) {
        return ResponseManager.send(res, { types: ["characters", "artifacts", "assets", "auth"] }, 200);
    }

    public async healthCheck(_req: Request, res: Response) {
        const health = await checkHealth();
        const statusCode = health.status === "healthy" ? 200 : 503;

        return ResponseManager.send(res, health, statusCode);
    }

    public async handleNotFound(_req: Request, res: Response) {
        return ResponseManager.send(res, { message: "Not Found" }, 404);
    }
}
