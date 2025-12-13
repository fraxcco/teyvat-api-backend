import "reflect-metadata";
import { Request, Response } from "express";
import { CharacterService } from "../../../src/modules/characters/character.service";
import { CharacterController } from "../../../src/modules/characters/character.controller";
import { ResponseManager } from "../../../src/shared/providers/presentation/ResponseManager";

const mockCharacterService = {
    findAll: jest.fn(),
    findOne: jest.fn(),
} as unknown as CharacterService;

jest.mock("../../../src/shared/providers/presentation/ResponseManager", () => ({
    ResponseManager: {
        send: jest.fn(),
        error: jest.fn(),
    },
}));

describe("CharacterController", () => {
    let characterController: CharacterController;
    let req: Partial<Request>;
    let res: Partial<Response>;

    beforeEach(() => {
        characterController = new CharacterController(mockCharacterService);
        req = {
            query: {},
            params: {},
        };
        res = {};
        jest.clearAllMocks();
    });

    describe("getAll", () => {
        it("should call service and return 200 with data", async () => {
            const mockResult = { data: ["char1"], meta: { total: 1 } };
            (mockCharacterService.findAll as jest.Mock).mockResolvedValue(mockResult);

            await characterController.getAll(req as Request, res as Response);

            expect(mockCharacterService.findAll).toHaveBeenCalledWith(req.query);
            expect(ResponseManager.send).toHaveBeenCalledWith(res, mockResult.data, 200, mockResult.meta);
        });
    });

    describe("getOne", () => {
        it("should call service and return 200 if found", async () => {
            req.params = { id: "char1" };
            const mockChar = { id: "char1", name: "Diluc" };
            (mockCharacterService.findOne as jest.Mock).mockResolvedValue(mockChar);

            await characterController.getOne(req as Request, res as Response);

            expect(mockCharacterService.findOne).toHaveBeenCalledWith("char1");
            expect(ResponseManager.send).toHaveBeenCalledWith(res, mockChar, 200);
        });

        it("should return 404 if not found", async () => {
            req.params = { id: "unknown" };
            (mockCharacterService.findOne as jest.Mock).mockResolvedValue(null);

            await characterController.getOne(req as Request, res as Response);

            expect(mockCharacterService.findOne).toHaveBeenCalledWith("unknown");
            expect(ResponseManager.error).toHaveBeenCalledWith(res, "Character not found", 404);
        });

        it("should handle missing id param by defaulting to empty string", async () => {
            req.params = {};
            (mockCharacterService.findOne as jest.Mock).mockResolvedValue(null);

            await characterController.getOne(req as Request, res as Response);

            expect(mockCharacterService.findOne).toHaveBeenCalledWith("");
            expect(ResponseManager.error).toHaveBeenCalledWith(res, "Character not found", 404);
        });
    });
});
