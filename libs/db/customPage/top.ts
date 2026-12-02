import { cacheTag } from "next/cache";
import { db } from "../db";
import { models } from "./type";
import { genCacheTag } from ".";

export const model = {
    get(): Promise<models["model"][]> {
        return db.topCustomPage.findMany({
            select: {
                customPage: {
                    select: {
                        id: true,
                        title: true,
                        description: true,
                        img: {
                            select: {
                                url: true
                            }
                        }
                    }
                }
            }
        }).then(t => t.map(v => v.customPage))
    },
    async getCache() {
        "use cache"
        cacheTag(...genCacheTag())
        
        return model.get();
    }
}
