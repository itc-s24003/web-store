import { cacheTag } from "next/cache";
import { db } from "../db";
import { models } from "./type";

export const model = {
    get(storeId: string): Promise<models["model"][]> {
        return db.image.findMany({
            where: {
                OR: [
                    {
                        storeId
                    },
                    {
                        storeId: null
                    }
                ]
            },
            select: {
                id: true,
                url: true
            }
        })
    },
    async getCache(storeId: string) {
        "use cache"
        cacheTag(...genCacheTag(storeId))

        return model.get(storeId);
    }
}




export function add(url: string, storeId: string): Promise<models["model"]> {
    return db.image.create({
        data: {
            url,
            storeId
        }
    });
}



export function remove(imageId: string, storeId: string) {
    return db.image.delete({
        where: {
            id: imageId,
            storeId
        },
        select: {
            id: true
        }
    })
}






export function genCacheTag(storeId?: string) {
    return storeId ? ["db-image", `db-image-${storeId}`] : ["db-image"]
}