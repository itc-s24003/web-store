import { db } from "../db";
import { models } from "./type";

export function add(storeId: string, productGroupId: string, productId: string): Promise<models["model"]> {
    return db.productGroupItem.create({
        data: {
            productGroup: {
                connect: {
                    id: productGroupId,
                    storeId
                }
            },
            product: {
                connect: {
                    id: productId
                }
            }
        },
        select: {
            id: true,
            product: {
                select: {
                    id: true,
                    name: true,

                    img: {
                        select: {
                            url: true
                        }
                    }
                }
            }
        }
    })
}




export function remove(storeId: string, productGroupId: string, productGroupItemId: string) {
    return db.productGroupItem.delete({
        where: {
            id: productGroupItemId,
            productGroup: {
                id: productGroupId,
                storeId
            }
        },
        select: {
            id: true
        }
    })
}