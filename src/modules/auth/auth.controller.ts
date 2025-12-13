import { injectable, inject } from "tsyringe";
import { Request, Response } from "express";
import { ResponseManager } from "../../shared/providers/presentation/ResponseManager";
import { AuthService } from "./auth.service";

@injectable()
export class AuthController {
    constructor(@inject("AuthService") private authService: AuthService) {}

    public async register(req: Request, res: Response) {
        const result = await this.authService.register(req.body);
        return ResponseManager.send(res, result, 201);
    }

    public async login(req: Request, res: Response) {
        const result = await this.authService.login(req.body);
        return ResponseManager.send(res, result, 200);
    }

    public async refresh(req: Request, res: Response) {
        const result = await this.authService.refreshAccessToken(req.body);
        return ResponseManager.send(res, result, 200);
    }

    public async logout(req: Request, res: Response) {
        await this.authService.logout(req.body);
        return ResponseManager.send(res, { message: "Logged out successfully" }, 200);
    }

    public generateApiKey = async (req: Request, res: Response): Promise<void> => {
        const apiKey = await this.authService.generateApiKey(req.userId!);

        ResponseManager.send(res, { apiKey }, 201);
    };

    public getApiKey = async (req: Request, res: Response): Promise<void> => {
        const apiKey = await this.authService.getApiKey(req.userId!);

        ResponseManager.send(res, { apiKey }, 200);
    };

    public revokeApiKey = async (req: Request, res: Response): Promise<void> => {
        await this.authService.revokeApiKey(req.userId!);

        ResponseManager.send(res, { message: "API key revoked successfully" }, 200);
    };
}
