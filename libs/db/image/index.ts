import { cacheTag } from "next/cache";
import { db } from "../db";
import { models } from "./type";

export async function add(url: string): Promise<models["model"]> {
    return await db.image.create({
        data: {
            url
        }
    })
}

export async function remove(id: string): Promise<models["model"]> {
    return await db.image.delete({
        where: {
            id
        },
        select: {
            id: true,
            url: true
        }
    })
}

export async function getAll(): Promise<models["model"][]> {
    return db.image.findMany({
        select: {
            id: true,
            url: true
        }
    })
}


export const model = {
    getAll(): Promise<models["model"][]> {
        return db.image.findMany({
            select: {
                id: true,
                url: true
            }
        })
    },
    async getAllCache() {
        "use cache"
        cacheTag(...genCacheTag())

        return model.getAll();
    }
}


export function genCacheTag(storeId?: string) {
    return storeId ? ["db-image", `db-image-${storeId}`] : ["db-image"]
}



export * as store from "./store"


export type { models } from "./type"