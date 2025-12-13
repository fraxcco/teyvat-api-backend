import { CHARACTER_FIELD_ORDER, ARTIFACT_FIELD_ORDER } from "../constants/fieldOrders";

type MongooseDoc<T> = T | { toObject: () => T };

function isMongooseDoc<T>(obj: MongooseDoc<T> | unknown): obj is { toObject: () => T } {
    return typeof obj === "object" && obj !== null && (obj as { toObject: () => T }).toObject !== undefined;
}

export const orderFields = <T extends Record<string, unknown>>(obj: MongooseDoc<T> | unknown, order: string[]): T | unknown => {
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
        return obj;
    }

    let doc: Record<string, unknown>;
    
    if (isMongooseDoc(obj)) {
        doc = obj.toObject() as Record<string, unknown>;
    } else {
        doc = obj as Record<string, unknown>;
    }

    const orderedObj: Partial<T> = {};

    order.forEach((key) => {
        if (Object.hasOwn(doc, key)) {
            orderedObj[key as keyof T] = doc[key] as T[keyof T];
        }
    });

    Object.keys(doc).forEach((key) => {
        if (!Object.hasOwn(orderedObj, key)) {
            orderedObj[key as keyof T] = doc[key] as T[keyof T];
        }
    });

    return orderedObj as T; 
};

export function orderCharacterFields<T extends Record<string, unknown>>(character: MongooseDoc<T> | unknown): T | unknown {
    return orderFields(character, CHARACTER_FIELD_ORDER);
}

export function orderArtifactFields<T extends Record<string, unknown>>(artifact: MongooseDoc<T> | unknown): T | unknown {
    return orderFields(artifact, ARTIFACT_FIELD_ORDER);
}