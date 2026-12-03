import { cacheTag } from "next/cache";
import { db } from "../db";
import { models } from "./type";

export const model = {
    get(storeId: string): Promise<models["model"][]> {
        return db.storeTopProductGroup.findMany({
            where: {
                storeId
            },
            select: {
                productGroup: {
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
                }
            }
        }).then(sts => sts.map(st => st.productGroup))
    },
    async getCache(storeId: string) {
        "use cache"
        cacheTag(...genCacheTag(storeId))
        
        return model.get(storeId);
    }
}



function genCacheTag(storeId?: string) {
    return storeId ? ["db-storeTopProductGroup", `db-storeTopProductGroup-${storeId}`] : ["db-storeTopProductGroup"];
}