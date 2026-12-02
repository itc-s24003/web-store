import { db } from "../db"
import { models } from "./type"

export const model = {
    get(): Promise<models["model"][]> {
        return db.customPage.findMany({
            where: {
                isPublished: true
            },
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
        })
    }
}


export function genCacheTag() {
    return ["db-topCustomPage"];
}

export * as product from "./product"
export * as top from "./top"


export type { models } from "./type"