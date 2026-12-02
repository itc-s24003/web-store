import { cacheTag } from "next/cache";
import { db } from "../db";
import { genCacheTag } from "../product";
import { models } from "./type";

export const model = {
    get(productId: string): Promise<models["model"][]> {
        return db.productGroup.findMany({
            where: {
                items: {
                    some: {
                        productId
                    }
                }
            },
            select: {
                id: true,
                name: true,

                img: {
                    select: {
                        url: true
                    }
                },
                langMaps: {
                    select: {
                        name: true,
                        langId: true
                    }
                }
            }
        })
    },
    async getCache(productId: string) {
        "use cache"
        cacheTag(...genCacheTag(productId))
        
        return model.get(productId);
    }
}


