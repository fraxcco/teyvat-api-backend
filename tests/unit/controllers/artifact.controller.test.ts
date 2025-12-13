import { ArtifactService } from "../../../src/modules/artifacts/artifact.service";
import { ArtifactController } from "../../../src/modules/artifacts/artifact.controller";
import { ResponseManager } from "../../../src/shared/providers/presentation/ResponseManager";

const mockRes = () => {
    const res: any = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
};

describe("ArtifactController", () => {
    let controller: ArtifactController;
    let artifactService: jest.Mocked<ArtifactService>;

    beforeEach(() => {
        artifactService = {
            findAll: jest.fn(),
            findOne: jest.fn(),
        } as any;
        controller = new ArtifactController(artifactService);
    });

    describe("getAll", () => {
        it("should send found artifacts with meta", async () => {
            const req = { query: { foo: "bar" } } as any;
            const res = mockRes();
            const fakeData = { data: ["artifact1"], meta: { total: 1, page: 1, limit: 10, totalPages: 1 } };
            artifactService.findAll.mockResolvedValue(fakeData);
            jest.spyOn(ResponseManager, "send").mockReturnValue(res);

            await controller.getAll(req, res);
            expect(artifactService.findAll).toHaveBeenCalledWith(req.query);
            expect(ResponseManager.send).toHaveBeenCalledWith(res, fakeData.data, 200, fakeData.meta);
        });
    });

    describe("getOne", () => {
        it("should send artifact if found", async () => {
            const req = { params: { id: "artifact1" } } as any;
            const res = mockRes();
            const artifact = { id: "artifact1" } as any;
            artifactService.findOne.mockResolvedValue(artifact);
            jest.spyOn(ResponseManager, "send").mockReturnValue(res);

            await controller.getOne(req, res);
            expect(artifactService.findOne).toHaveBeenCalledWith("artifact1");
            expect(ResponseManager.send).toHaveBeenCalledWith(res, artifact, 200);
        });
    });
});
