import { injectable } from "tsyringe";
import { CharacterQueryDto } from "./character.dto";
import { Character, ICharacter } from "./character.model";
import { orderCharacterFields } from "../../shared/utils/orderFields";
import { PaginationMeta } from "../../shared/types/pagination.types";
import config from "../../config";

interface CharacterListResponse {
    data: ICharacter[] | string[];
    meta: PaginationMeta;
}

@injectable()
export class CharacterService {
    public async findAll(query: CharacterQueryDto): Promise<CharacterListResponse> {
        const filter: Record<string, unknown> = {};

        if (query.element) filter.element = { $regex: new RegExp(`^${query.element}$`, "i") };
        if (query.weapon) filter.weapon = { $regex: new RegExp(`^${query.weapon}$`, "i") };
        if (query.region) filter.region = { $regex: new RegExp(`^${query.region}$`, "i") };
        if (query.rarity) filter.rarity = query.rarity;

        const dbQuery = Character.find(filter);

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

        const [data, total] = await Promise.all([dbQuery.exec(), Character.countDocuments(filter)]);

        const totalPages = Math.ceil(total / limit);

        const meta: PaginationMeta = {
            total,
            page,
            limit,
            totalPages,
        };

        if (query.details === "true") {
            const orderedData = data.map((char) => orderCharacterFields(char));
            return { data: orderedData as ICharacter[], meta };
        }

        const ids = data.map((char) => char.id);
        return { data: ids, meta };
    }

    public async findOne(id: string): Promise<ICharacter | null> {
        const char = await Character.findOne({ id }).select("-_id");
        if (!char) return null;

        return orderCharacterFields(char) as ICharacter;
    }
}
