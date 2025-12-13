import { z } from "zod";
import { ZodCaseInsensitive } from "../../shared/utils/ZodCaseInsensitive";
import { VALID_SORT_FIELDS } from "../../shared/constants/artifacts";

export const ArtifactQuerySchema = z.object({
    page: z.coerce.number().int().min(1).max(100).default(1),
    limit: z.coerce.number().int().min(1).max(1000).default(100),
    rarity: z.coerce.number().int().min(1).max(5).optional(),
    domain: z.string().optional(),
    sortBy: ZodCaseInsensitive(VALID_SORT_FIELDS).default("name"),
    sortOrder: ZodCaseInsensitive(["asc", "desc"]).default("asc"),
    details: ZodCaseInsensitive(["true", "false"]).default("false"),
});

export type ArtifactQueryDto = z.infer<typeof ArtifactQuerySchema>;
