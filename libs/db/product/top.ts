import { cacheTag } from "next/cache";
import { genCacheTag } from ".";
import { db } from "../db";
import { models } from "./type";

export const model = {
    get(): Promise<models["model"][]> {
        return db.topProduct.findMany({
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
        }).then(t => t.map(v => v.product))
    },
    async getCache() {
        "use cache"
        cacheTag(...genCacheTag())
        
        return model.get();
    }
}