import { injectable, inject } from "tsyringe";
import { ResponseManager } from "../../shared/providers/presentation/ResponseManager";
import { CharacterService } from "./character.service";
import { CharacterQueryDto } from "./character.dto";
import { Request, Response } from "express";

@injectable()
export class CharacterController {
    constructor(@inject("CharacterService") private characterService: CharacterService) {}

    public async getAll(req: Request, res: Response) {
        const result = await this.characterService.findAll(req.query as unknown as CharacterQueryDto);

        return ResponseManager.send(res, result.data, 200, result.meta);
    }

    public async getOne(req: Request, res: Response) {
        const character = await this.characterService.findOne(req.params.id ?? "");

        if (!character) {
            return ResponseManager.error(res, "Character not found", 404);
        }

        return ResponseManager.send(res, character, 200);
    }
}
