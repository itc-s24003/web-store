import { cacheTag } from "next/cache";
import { db } from "../db";
import { models } from "./type";

export const model = {
    get(storeId: string): Promise<models["model"][]> {
        return db.storeTopProduct.findMany({
            where: {
                storeId
            },
            select: {
                product: {
                    select: {
                        id: true,
                        name: true,
                        description: true,
                        price: true,
                        stock: true,
                        isStockAccurate: true,
                        img: {
                            select: {
                                url: true
                            }
                        },
                        langMaps: {
                            select: {
                                name: true,
                                description: true,
                                langId: true
                            }
                        }
                    }
                }
            }
        }).then(stps => stps.map(stp => stp.product))
    },
    async getCache(storeId: string) {
        "use cache"
        cacheTag(...genCacheTag(storeId))
        
        return model.get(storeId);
    }
}



function genCacheTag(storeId?: string) {
    return storeId ? ["db-storeTopProduct", `db-storeTopProduct-${storeId}`] : ["db-storeTopProduct"];
}