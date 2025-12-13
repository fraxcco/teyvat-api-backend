import { Request, Response } from "express";
import { injectable, inject } from "tsyringe";
import { ResponseManager } from "../../shared/providers/presentation/ResponseManager";
import { ArtifactService } from "./artifact.service";
import { ArtifactQueryDto } from "./artifact.dto";

@injectable()
export class ArtifactController {
    constructor(@inject("ArtifactService") private artifactService: ArtifactService) {}

    public async getAll(req: Request, res: Response) {
        const result = await this.artifactService.findAll(req.query as unknown as ArtifactQueryDto);

        return ResponseManager.send(res, result.data, 200, result.meta);
    }

    public async getOne(req: Request, res: Response) {
        const artifact = await this.artifactService.findOne(req.params.id ?? "");

        if (!artifact) {
            return ResponseManager.error(res, "Artifact not found", 404);
        }

        return ResponseManager.send(res, artifact, 200);
    }
}
