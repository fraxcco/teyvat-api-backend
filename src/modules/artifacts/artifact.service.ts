import { injectable } from "tsyringe";
import { ArtifactQueryDto } from "./artifact.dto";
import { Artifact, IArtifact } from "./artifact.model";
import { orderArtifactFields } from "../../shared/utils/orderFields";
import { PaginationMeta } from "../../shared/types/pagination.types";
import config from "../../config";

interface ArtifactListResponse {
    data: IArtifact[] | string[];
    meta: PaginationMeta;
}

@injectable()
export class ArtifactService {
    public async findAll(query: ArtifactQueryDto): Promise<ArtifactListResponse> {
        const filter: Record<string, unknown> = {};

        if (query.rarity) filter.rarity = query.rarity;
        if (query.domain) filter.domain = { $regex: query.domain, $options: "i" };

        const dbQuery = Artifact.find(filter);

        if (query.details !== "true") {
            dbQuery.select("id");
        }

        const sortBy = query.sortBy || "name";
        const sortOrder = query.sortOrder === "desc" ? -1 : 1;
        dbQuery.sort({ [sortBy]: sortOrder });

        const page = query.page || config.defaultPage;
        const limit = query.limit || config.defaultLimit;
        const skip = (page - 1) * limit;

        dbQuery.skip(skip).limit(limit);

        const [data, total] = await Promise.all([dbQuery.exec(), Artifact.countDocuments(filter)]);

        const totalPages = Math.ceil(total / limit);

        const meta: PaginationMeta = {
            total,
            page,
            limit,
            totalPages,
        };

        if (query.details === "true") {
            const orderedData = data.map((artifact) => orderArtifactFields(artifact));
            return { data: orderedData as IArtifact[], meta };
        }

        const ids = data.map((artifact) => artifact.id);
        return { data: ids, meta };
    }

    public async findOne(id: string): Promise<IArtifact | null> {
        const artifact = await Artifact.findOne({ id }).select("-_id");
        if (!artifact) return null;

        return orderArtifactFields(artifact) as IArtifact;
    }
}
